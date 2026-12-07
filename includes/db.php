<?php
/** PDO connection to the UrHome UrFuture database (MySQL / MariaDB in XAMPP). */
require_once __DIR__ . '/config.php';

/** Connect. $withDb = false connects to the server only (used by install.php to create the database). */
function urh_pdo($withDb = true)
{
    static $cache = [];
    $k = $withDb ? 'db' : 'server';
    if (isset($cache[$k])) return $cache[$k];
    $dsn = 'mysql:host=' . URH_DB_HOST . ';port=' . URH_DB_PORT . ';charset=utf8mb4' . ($withDb ? ';dbname=' . URH_DB_NAME : '');
    $pdo = new PDO($dsn, URH_DB_USER, URH_DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    return $cache[$k] = $pdo;
}

/** Send a JSON answer and stop. */
function urh_json($data, $status = 200)
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/** True when a stored password is already a password_hash() value. */
function urh_is_hash($value)
{
    $info = password_get_info((string)$value);
    return !empty($info['algo']);
}

/** Account tables: table => [id column, email column, password column, name column]. */
function urh_account_tables()
{
    return [
        'admin'    => ['ADMIN', 'adminID', 'adminEmail', 'adminPassword'],
        'designer' => ['DESIGNER', 'designerID', 'designerEmail', 'designerPassword'],
        'buyer'    => ['BUYER', 'buyerID', 'buyerEmail', 'buyerPassword'],
    ];
}

/**
 * Starting password of a sample account that has none yet (new demo owners, a fresh install).
 * Kept here on the server only, never in the page scripts.
 */
function urh_default_password($table, $id)
{
    $admins = ['AD001' => 'head1234', 'AD002' => 'admin1234', 'AD003' => 'admin1234', 'AD004' => 'admin1234', 'AD005' => 'admin1234', 'AD006' => 'custom1234', 'AD007' => 'custom1234'];
    if ($table === 'ADMIN') return $admins[$id] ?? '';
    if ($table === 'DESIGNER') return 'designer1234';
    if ($table === 'BUYER') return 'demo1234';
    return '';
}

/** Hash any password that is still plain text or empty (e.g. after importing the SQL file in phpMyAdmin). */
function urh_hash_plain_passwords(PDO $pdo)
{
    foreach (urh_account_tables() as $t) {
        [$table, $idCol, , $pwCol] = $t;
        $rows = $pdo->query("SELECT `$idCol` AS id, `$pwCol` AS pw FROM `$table`")->fetchAll();
        $up = $pdo->prepare("UPDATE `$table` SET `$pwCol` = ? WHERE `$idCol` = ?");
        $hashOf = [];
        foreach ($rows as $r) {
            $pw = (string)$r['pw'];
            if ($pw === '') $pw = urh_default_password($table, $r['id']);   // imported without a password: sample one
            if ($pw === '' || urh_is_hash($pw)) continue;
            if (!isset($hashOf[$pw])) $hashOf[$pw] = password_hash($pw, PASSWORD_DEFAULT);
            $up->execute([$hashOf[$pw], $r['id']]);
        }
    }
}
