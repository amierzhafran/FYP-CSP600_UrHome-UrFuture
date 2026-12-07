<?php
/**
 * UrHome UrFuture - one-time database setup for XAMPP.
 * Open http://localhost/urhome/install.php, then press the button.
 * It creates the "urhome_urfuture" database from database/urhome_urfuture.sql,
 * adds the APP_STATE table and stores every password with password_hash().
 * Only works from this computer (localhost).
 */
require_once __DIR__ . '/includes/db.php';

$local = in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true);
$msg = [];
$err = null;
$installed = false;


try {
    $pdo = urh_pdo();
    $installed = (bool)$pdo->query("SELECT COUNT(*) FROM `APP_STATE`")->fetchColumn();
} catch (Throwable $e) { $installed = false; }

if ($local && $_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        if ($installed && ($_POST['confirm'] ?? '') !== 'RESET') throw new Exception('Type RESET to confirm. This replaces all saved data.');
        $sql = file_get_contents(__DIR__ . '/database/urhome_urfuture.sql');
        if ($sql === false) throw new Exception('database/urhome_urfuture.sql was not found.');

        mysqli_report(MYSQLI_REPORT_OFF);
        $my = new mysqli(URH_DB_HOST, URH_DB_USER, URH_DB_PASS, '', URH_DB_PORT);
        if ($my->connect_errno) throw new Exception('Cannot connect to MySQL on port ' . URH_DB_PORT . ': ' . $my->connect_error . '. Start MySQL in the XAMPP Control Panel.');
        $my->set_charset('utf8mb4');
        $sql = str_replace('`urhome_urfuture`', '`' . URH_DB_NAME . '`', $sql);
        if (!$my->multi_query($sql)) throw new Exception('SQL error: ' . $my->error);
        $n = 0;
        do {
            $n++;
            if ($res = $my->store_result()) $res->free();
            if (!$my->more_results()) break;
            if (!$my->next_result()) throw new Exception('SQL error in statement ' . ($n + 1) . ': ' . $my->error);
        } while (true);
        $msg[] = "Created the database and tables from database/urhome_urfuture.sql ($n statements).";

        $pdo = urh_pdo();
        $pdo->exec("CREATE TABLE IF NOT EXISTS `APP_STATE` (
            `id` TINYINT UNSIGNED NOT NULL,
            `state` LONGTEXT NULL COMMENT 'Whole app data as JSON (no passwords)',
            `rev` INT UNSIGNED NOT NULL DEFAULT 0 COMMENT 'Goes up by 1 on every save',
            `snapshot` LONGTEXT NULL COMMENT 'Tables as last saved by the app (to spot phpMyAdmin edits)',
            `snapshot_md5` CHAR(32) NULL,
            `updated_at` DATETIME NULL,
            PRIMARY KEY (`id`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
        $pdo->exec("DELETE FROM `APP_STATE`");
        $pdo->exec("INSERT INTO `APP_STATE` (`id`, `rev`, `updated_at`) VALUES (1, 0, NOW())");
        $msg[] = 'Created APP_STATE (the app fills it with its starting data the first time a page opens).';

        $hashOf = [];
        foreach (urh_account_tables() as $t) {
            [$table, $idCol, , $pwCol] = $t;
            $up = $pdo->prepare("UPDATE `$table` SET `$pwCol` = ? WHERE `$idCol` = ?");
            foreach ($pdo->query("SELECT `$idCol` AS id, `$pwCol` AS pw FROM `$table`")->fetchAll() as $r) {
                $pw = (string)$r['pw'];
                if ($pw === '') $pw = urh_default_password($table, $r['id']);
                if ($pw !== '' && !urh_is_hash($pw)) {
                    if (!isset($hashOf[$pw])) $hashOf[$pw] = password_hash($pw, PASSWORD_DEFAULT);   // same password: hash once
                    $up->execute([$hashOf[$pw], $r['id']]);
                }
            }
        }
        $msg[] = 'Stored every password with password_hash().';
        $installed = true;
    } catch (Throwable $e) {
        $err = $e->getMessage();
    }
}
?><!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Set up the database | UrHome UrFuture</title>
<style>
  body { font-family: "Segoe UI", Arial, sans-serif; background: #f7f1ee; color: #2b1a1d; margin: 0; }
  .box { max-width: 640px; margin: 48px auto; background: #fff; border-radius: 14px; box-shadow: 0 8px 30px rgba(90, 0, 30, .12); overflow: hidden; }
  .head { background: #6b0f2a; color: #fff; padding: 22px 28px; }
  .head small { color: #f3c37a; font-weight: 700; letter-spacing: .08em; }
  .head h1 { margin: 6px 0 0; font-size: 24px; }
  .body { padding: 24px 28px 28px; line-height: 1.55; }
  .ok { background: #e9f7ee; border: 1px solid #b5e0c3; color: #1d6b39; padding: 12px 14px; border-radius: 10px; margin: 0 0 14px; }
  .bad { background: #fdecec; border: 1px solid #f2b8b8; color: #9b1c1c; padding: 12px 14px; border-radius: 10px; margin: 0 0 14px; }
  button, .btn { background: #6b0f2a; color: #fff; border: 0; border-radius: 999px; padding: 11px 22px; font-weight: 700; font-size: 15px; cursor: pointer; text-decoration: none; display: inline-block; }
  input { padding: 9px 12px; border: 1px solid #d9c7cb; border-radius: 8px; font-size: 15px; }
  code { background: #f3ebe8; padding: 1px 6px; border-radius: 5px; }
  li { margin: 4px 0; }
</style>
</head>
<body>
<div class="box">
  <div class="head"><small>URHOME URFUTURE</small><h1>Set up the database</h1></div>
  <div class="body">
<?php if (!$local): ?>
    <p class="bad">This page only works on the computer running XAMPP (open it with <code>localhost</code>).</p>
<?php else: ?>
  <?php if ($err): ?><p class="bad"><?= htmlspecialchars($err) ?></p><?php endif; ?>
  <?php if ($msg): ?><div class="ok"><?php foreach ($msg as $m) echo htmlspecialchars($m) . '<br>'; ?></div>
    <p>All done. Log in with the usual accounts (for example <code>amier@urhome.my</code> / <code>head1234</code>).</p>
    <p><a class="btn" href="index.php">Open the website</a> &nbsp; <a href="login.php">Log in</a> &nbsp; <a href="http://localhost/phpmyadmin/" target="_blank">phpMyAdmin</a></p>
  <?php elseif ($installed): ?>
    <p>The database <code><?= htmlspecialchars(URH_DB_NAME) ?></code> is already set up and the website is saving to it.</p>
    <p class="bad">Setting it up again <strong>deletes all saved data</strong> (bookings, buyers, changes) and starts from the sample data.</p>
    <form method="post"><p>Type <strong>RESET</strong> to confirm: <input name="confirm" autocomplete="off"> <button type="submit">Set up again</button></p></form>
    <p><a href="index.php">Back to the website</a></p>
  <?php else: ?>
    <p>This creates the <code><?= htmlspecialchars(URH_DB_NAME) ?></code> database in XAMPP's MySQL (port <?= (int)URH_DB_PORT ?>) with all tables and sample data, and stores the passwords safely.</p>
    <ul><li>Start <strong>Apache</strong> and <strong>MySQL</strong> in the XAMPP Control Panel first.</li><li>You only need to do this once.</li></ul>
    <form method="post"><button type="submit">Set up the database</button></form>
  <?php endif; ?>
<?php endif; ?>
  </div>
</div>
</body>
</html>
