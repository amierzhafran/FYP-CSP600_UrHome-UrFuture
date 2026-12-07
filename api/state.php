<?php
/**
 * UrHome UrFuture data API.
 *
 *   GET  api/state.php          -> { ok, rev, state, changes }   the whole app data (passwords removed)
 *   GET  api/state.php?rev=1    -> { ok, rev, dirty }            quick check used every few seconds
 *   POST api/state.php          <- { state, tables }             save the app data
 *
 * The app data is kept in APP_STATE as JSON, and every save also writes the normal tables
 * (ADMIN, BUYER, PROPERTIES, BOOKINGS, UNIT ...) so you can read them in phpMyAdmin.
 * If you edit ADMIN, BUYER, PROPERTIES, BOOKINGS, DESIGNER, CUSTOMIZATION or NOTIFICATION
 * in phpMyAdmin, the next page load picks the change up ("changes") and saves it into the app.
 * Passwords never leave the server: they are stored with password_hash().
 */
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/session.php';
session_write_close();   // do not hold the session lock during the request

/** Tables whose phpMyAdmin edits flow back into the app: table => key column. */
const URH_WATCH = [
    'ADMIN' => 'adminID', 'BUYER' => 'buyerID', 'PROPERTIES' => 'propertyID', 'BOOKINGS' => 'bookingID',
    'DESIGNER' => 'designerID', 'CUSTOMIZATION' => 'customizationID', 'NOTIFICATION' => 'notificationID',
];
const URH_PASSWORD_COLS = ['adminPassword', 'designerPassword', 'buyerPassword'];
/** Tables the app may write (everything in the schema). */
const URH_TABLES = ['ADMIN', 'BUYER', 'PROPERTIES', 'BOOKINGS', 'PROPERTY_PRICE', 'BOOKING_DOCUMENT', 'DESIGNER',
    'CUSTOMIZATION', 'REVIEW_MESSAGE', 'DESIGN_REVISION', 'UNIT', 'OWNERSHIP_DOCUMENT', 'NOTIFICATION'];

try {
    $pdo = urh_pdo();
    $pdo->query('SELECT 1 FROM `APP_STATE` LIMIT 1');
} catch (Throwable $e) {
    urh_json(['ok' => false, 'error' => 'not_installed', 'message' => 'The database is not set up yet. Open install.php first.'], 503);
}

/* The SETTINGS table was removed from the database design (it had no link to any other table).
   The building cost rates now live only in the app data (APP_STATE) and on the admin Settings page. */
try { $pdo->exec('DROP TABLE IF EXISTS `SETTINGS`'); } catch (Throwable $e) { }

/** Column info of a table: name => ['type' => 'decimal', 'null' => bool]. */
function urh_columns(PDO $pdo, $table)
{
    static $cache = [];
    if (isset($cache[$table])) return $cache[$table];
    $out = [];
    foreach ($pdo->query("SHOW COLUMNS FROM `$table`")->fetchAll() as $c) {
        $out[$c['Field']] = ['type' => strtolower(preg_replace('/[\s(].*$/', '', $c['Type'])), 'null' => $c['Null'] === 'YES'];
    }
    return $cache[$table] = $out;
}

/** Current rows of the watched tables (password columns left out), keyed by table then id. */
function urh_watch_rows(PDO $pdo)
{
    $out = [];
    foreach (URH_WATCH as $table => $key) {
        $rows = [];
        try {
            foreach ($pdo->query("SELECT * FROM `$table` ORDER BY `$key`")->fetchAll() as $r) {
                foreach (URH_PASSWORD_COLS as $pc) unset($r[$pc]);
                $rows[(string)$r[$key]] = $r;
            }
        } catch (Throwable $e) { /* table missing: nothing to watch */ }
        $out[$table] = $rows;
    }
    return $out;
}

/** A database value as the app expects it (numbers as numbers, empty dates as ""). */
function urh_app_value($v, $type)
{
    if ($v === null) return null;
    if (in_array($type, ['int', 'tinyint', 'smallint', 'mediumint', 'bigint', 'year'], true)) return (int)$v;
    if (in_array($type, ['decimal', 'float', 'double'], true)) return (float)$v;
    if ($v === '0000-00-00' || $v === '0000-00-00 00:00:00') return '';
    return $v;
}

/** What changed in the watched tables since the app last saved them (edits made in phpMyAdmin). */
function urh_changes(PDO $pdo, array $snapshot, array $now)
{
    $changes = [];
    foreach (URH_WATCH as $table => $key) {
        $old = $snapshot[$table] ?? [];
        $new = $now[$table] ?? [];
        $cols = urh_columns($pdo, $table);
        $c = ['key' => $key, 'updated' => [], 'inserted' => [], 'deleted' => []];
        foreach ($new as $id => $row) {
            $typed = [];
            foreach ($row as $col => $v) $typed[$col] = urh_app_value($v, $cols[$col]['type'] ?? 'varchar');
            if (!array_key_exists($id, $old)) { $c['inserted'][] = $typed; continue; }
            $diff = [];
            foreach ($row as $col => $v) {
                if (!array_key_exists($col, $old[$id]) || (string)$old[$id][$col] !== (string)$v || ($old[$id][$col] === null) !== ($v === null)) $diff[$col] = $typed[$col];
            }
            if ($diff) $c['updated'][] = ['id' => (string)$id, 'values' => $diff];
        }
        foreach ($old as $id => $row) if (!array_key_exists($id, $new)) $c['deleted'][] = (string)$id;
        if ($c['updated'] || $c['inserted'] || $c['deleted']) $changes[$table] = $c;
    }
    return $changes;
}

function urh_load(PDO $pdo)
{
    $row = $pdo->query('SELECT * FROM `APP_STATE` WHERE `id` = 1')->fetch();
    if (!$row) {
        $pdo->exec("INSERT INTO `APP_STATE` (`id`, `rev`) VALUES (1, 0)");
        $row = ['state' => null, 'rev' => 0, 'snapshot' => null, 'snapshot_md5' => null];
    }
    return $row;
}

/** Copy the app data into the normal tables, then remember what they look like. */
function urh_mirror(PDO $pdo, array $tables, array $newPasswords)
{
    // Keep each account's password hash (or hash the new one the app just set)
    $hashes = [];
    $defaultHash = [];
    foreach (urh_account_tables() as $t) {
        [$table, $idCol, , $pwCol] = $t;
        try {
            foreach ($pdo->query("SELECT `$idCol` AS id, `$pwCol` AS pw FROM `$table`")->fetchAll() as $r) $hashes[$table][(string)$r['id']] = $r['pw'];
        } catch (Throwable $e) { }
    }
    $pdo->exec("SET SESSION sql_mode = ''");   // lenient: a odd value is stored as close as possible instead of failing the save
    $pdo->beginTransaction();
    try {
        $pdo->exec('SET FOREIGN_KEY_CHECKS = 0');
        foreach (URH_TABLES as $table) {
            if (!isset($tables[$table]) || !is_array($tables[$table])) continue;
            $cols = urh_columns($pdo, $table);
            $pdo->exec("DELETE FROM `$table`");
            $names = array_keys($cols);
            if (!$tables[$table]) continue;
            $sql = "INSERT INTO `$table` (`" . implode('`, `', $names) . "`) VALUES (" . implode(', ', array_fill(0, count($names), '?')) . ")";
            $ins = $pdo->prepare($sql);
            foreach ($tables[$table] as $row) {
                $vals = [];
                foreach ($names as $col) {
                    $v = $row[$col] ?? null;
                    if (in_array($col, URH_PASSWORD_COLS, true)) {
                        $idCol = array_key_first($cols);
                        $id = (string)($row[$idCol] ?? '');
                        if (isset($newPasswords[$table][$id])) $v = password_hash($newPasswords[$table][$id], PASSWORD_DEFAULT);
                        elseif (($hashes[$table][$id] ?? '') !== '') $v = $hashes[$table][$id];
                        else {   // new sample account: starting password (hashed once, then reused, so a big import stays fast)
                            $d = urh_default_password($table, $id);
                            if (!isset($defaultHash[$d])) $defaultHash[$d] = $d === '' ? '' : password_hash($d, PASSWORD_DEFAULT);
                            $v = $defaultHash[$d];
                        }
                    } elseif (is_bool($v)) {
                        $v = $v ? 1 : 0;
                    } elseif (is_array($v)) {
                        $v = json_encode($v, JSON_UNESCAPED_UNICODE);
                    } elseif ($v === '' && $cols[$col]['null']) {
                        $v = null;
                    } elseif (is_string($v) && $cols[$col]['type'] === 'datetime' && strpos($v, 'T') !== false && ($ts = strtotime($v)) !== false) {
                        $v = date('Y-m-d H:i:s', $ts);
                    }
                    if ($v === null && !$cols[$col]['null']) {   // NOT NULL column with no value: use an empty value of its type
                        $v = in_array($cols[$col]['type'], ['int', 'tinyint', 'smallint', 'mediumint', 'bigint', 'decimal', 'float', 'double', 'year'], true) ? 0 : '';
                    }
                    $vals[] = $v;
                }
                $ins->execute($vals);
            }
        }
        $pdo->exec('SET FOREIGN_KEY_CHECKS = 1');
        $pdo->commit();
    } catch (Throwable $e) {
        $pdo->rollBack();
        $pdo->exec('SET FOREIGN_KEY_CHECKS = 1');
        throw $e;
    }
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    urh_hash_plain_passwords($pdo);
    $st = urh_load($pdo);
    $now = urh_watch_rows($pdo);
    $md5 = md5(json_encode($now));
    $dirty = $st['snapshot_md5'] !== null && $st['state'] !== null && $md5 !== $st['snapshot_md5'];
    if (isset($_GET['rev'])) urh_json(['ok' => true, 'rev' => (int)$st['rev'], 'dirty' => $dirty]);
    $changes = $dirty ? urh_changes($pdo, json_decode($st['snapshot'], true) ?: [], $now) : null;
    urh_json(['ok' => true, 'rev' => (int)$st['rev'], 'state' => $st['state'] === null ? null : json_decode($st['state'], true), 'changes' => $changes ?: null]);
}

if ($method === 'POST') {
    $in = json_decode(file_get_contents('php://input'), true);
    if (!is_array($in) || !isset($in['state']) || !is_array($in['state'])) urh_json(['ok' => false, 'error' => 'bad_request'], 400);
    $state = $in['state'];

    // Take new passwords out of the app data: they are only kept (hashed) in the account tables
    $newPasswords = [];
    foreach (urh_account_tables() as $t) {
        [$table, $idCol, , $pwCol] = $t;
        if (empty($state[$table]) || !is_array($state[$table])) continue;
        foreach ($state[$table] as $i => $acc) {
            if (isset($acc[$pwCol]) && $acc[$pwCol] !== '') $newPasswords[$table][(string)($acc[$idCol] ?? '')] = (string)$acc[$pwCol];
            $state[$table][$i][$pwCol] = '';
        }
    }
    // A new password must reach the account table even if the table copy below is skipped
    $json = json_encode($state, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    $pdo->prepare('UPDATE `APP_STATE` SET `state` = ?, `rev` = `rev` + 1, `updated_at` = NOW() WHERE `id` = 1')->execute([$json]);
    if ($pdo->query('SELECT ROW_COUNT()')->fetchColumn() == 0 && !$pdo->query('SELECT 1 FROM `APP_STATE` WHERE `id` = 1')->fetch()) {
        $pdo->prepare('INSERT INTO `APP_STATE` (`id`, `state`, `rev`, `updated_at`) VALUES (1, ?, 1, NOW())')->execute([$json]);
    }

    $mirrorError = null;
    if (isset($in['tables']) && is_array($in['tables'])) {
        try {
            urh_mirror($pdo, $in['tables'], $newPasswords);
            $now = urh_watch_rows($pdo);
            $pdo->prepare('UPDATE `APP_STATE` SET `snapshot` = ?, `snapshot_md5` = ? WHERE `id` = 1')->execute([json_encode($now), md5(json_encode($now))]);
        } catch (Throwable $e) {
            $mirrorError = $e->getMessage();
        }
    } else {
        $mirrorError = 'no tables sent';
    }
    if ($mirrorError !== null) {
        // Tables are out of date: stop treating their differences as phpMyAdmin edits, but keep new passwords
        $pdo->exec('UPDATE `APP_STATE` SET `snapshot` = NULL, `snapshot_md5` = NULL WHERE `id` = 1');
        foreach (urh_account_tables() as $t) {
            [$table, $idCol, , $pwCol] = $t;
            foreach ($newPasswords[$table] ?? [] as $id => $pw) {
                try { $pdo->prepare("UPDATE `$table` SET `$pwCol` = ? WHERE `$idCol` = ?")->execute([password_hash($pw, PASSWORD_DEFAULT), $id]); } catch (Throwable $e) { }
            }
        }
    }
    $rev = (int)$pdo->query('SELECT `rev` FROM `APP_STATE` WHERE `id` = 1')->fetchColumn();
    urh_json(['ok' => true, 'rev' => $rev, 'state' => $state, 'tablesSaved' => $mirrorError === null, 'tablesError' => $mirrorError]);
}

urh_json(['ok' => false, 'error' => 'method'], 405);
