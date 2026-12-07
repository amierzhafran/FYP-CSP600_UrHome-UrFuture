<?php
/**
 * Login with PHP (passwords checked with password_verify()).
 *
 *   POST api/auth.php  { action: "login",  role, id, password }  -> starts the PHP session
 *   POST api/auth.php  { action: "verify", role, id, password }  -> checks a password only (Change Password)
 *   POST api/auth.php  { action: "logout" }
 *   POST api/auth.php  { action: "reset_check" | "reset_password", email, password }  -> Forgot password
 *   GET  api/auth.php                                            -> the current session
 */
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/session.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') urh_json(['ok' => true, 'user' => urh_user()]);

$in = json_decode(file_get_contents('php://input'), true) ?: [];
$action = $in['action'] ?? '';

/* Is this email already used by any account (buyer, admin or designer)? Checked in MySQL, so it also
   catches someone who registered a moment ago in another browser. */
if ($action === 'email_taken') {
    $email = strtolower(trim((string)($in['email'] ?? '')));
    $taken = false;
    try {
        $pdo = urh_pdo();
        foreach (urh_account_tables() as $t) {
            [$table, $idCol, $emCol] = $t;
            $st = $pdo->prepare("SELECT COUNT(*) FROM `$table` WHERE LOWER(TRIM(`$emCol`)) = ?");
            $st->execute([$email]);
            if ($st->fetchColumn() > 0) { $taken = true; break; }
        }
    } catch (Throwable $e) { }
    urh_json(['ok' => true, 'taken' => $taken]);
}

/* Forgot password (FYP demo): the user types their account email and a new password, and it is saved.
   reset_check only checks that the email has an account. */
if ($action === 'reset_check' || $action === 'reset_password') {
    $email = strtolower(trim((string)($in['email'] ?? '')));
    $found = null;
    try {
        $pdo = urh_pdo();
        foreach (urh_account_tables() as $role => $t) {
            [$table, $idCol, $emCol, $pwCol] = $t;
            $st = $pdo->prepare("SELECT `$idCol` AS id FROM `$table` WHERE LOWER(TRIM(`$emCol`)) = ? LIMIT 1");
            $st->execute([$email]);
            $r = $st->fetch();
            if ($r) { $found = ['table' => $table, 'idCol' => $idCol, 'pwCol' => $pwCol, 'id' => $r['id']]; break; }
        }
    } catch (Throwable $e) {
        urh_json(['ok' => false, 'error' => 'not_installed'], 503);
    }
    if (!$found) urh_json(['ok' => false, 'error' => 'no_account']);
    if ($action === 'reset_check') urh_json(['ok' => true]);
    $pw = (string)($in['password'] ?? '');
    if (strlen($pw) < 6) urh_json(['ok' => false, 'error' => 'short']);
    $pdo->prepare("UPDATE `{$found['table']}` SET `{$found['pwCol']}` = ? WHERE `{$found['idCol']}` = ?")
        ->execute([password_hash($pw, PASSWORD_DEFAULT), $found['id']]);
    urh_json(['ok' => true]);
}

if ($action === 'logout') {
    $_SESSION = [];
    session_destroy();
    urh_json(['ok' => true]);
}

$tables = urh_account_tables();
$role = $in['role'] ?? '';
if (!isset($tables[$role])) urh_json(['ok' => false, 'error' => 'role'], 400);
[$table, $idCol, , $pwCol] = $tables[$role];
$id = (string)($in['id'] ?? '');
$password = (string)($in['password'] ?? '');

try {
    $pdo = urh_pdo();
    $st = $pdo->prepare("SELECT `$pwCol` AS pw FROM `$table` WHERE `$idCol` = ?");
    $st->execute([$id]);
    $row = $st->fetch();
} catch (Throwable $e) {
    urh_json(['ok' => false, 'error' => 'not_installed'], 503);
}

$ok = false;
if ($row && $password !== '' && $row['pw'] !== null && $row['pw'] !== '') {
    if (urh_is_hash($row['pw'])) {
        $ok = password_verify($password, $row['pw']);
    } else {   // plain text typed in phpMyAdmin: accept once, then store it hashed
        $ok = hash_equals((string)$row['pw'], $password);
        if ($ok) $pdo->prepare("UPDATE `$table` SET `$pwCol` = ? WHERE `$idCol` = ?")->execute([password_hash($password, PASSWORD_DEFAULT), $id]);
    }
}

if ($action === 'verify') urh_json(['ok' => $ok]);

if ($action === 'login') {
    if (!$ok) urh_json(['ok' => false, 'error' => 'password']);
    session_regenerate_id(true);
    $_SESSION['urh'] = ['role' => $role, 'id' => $id];
    urh_json(['ok' => true, 'user' => $_SESSION['urh']]);
}

urh_json(['ok' => false, 'error' => 'action'], 400);
