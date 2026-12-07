<?php
/**
 * PHP login session. The browser keeps a copy (localStorage "urh_session_v1") for the page scripts,
 * but this session is the real one: protected pages check it before they are sent.
 */
if (session_status() !== PHP_SESSION_ACTIVE) {
    session_name('URHSESSID');
    session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax', 'path' => '/']);
    session_start();
}

/** Logged-in account: ['role' => 'admin'|'designer'|'buyer', 'id' => 'AD001'] or null. */
function urh_user()
{
    return isset($_SESSION['urh']['role'], $_SESSION['urh']['id']) ? $_SESSION['urh'] : null;
}

/**
 * Only let these roles open the page. Admins may also open buyer and designer pages
 * (the "View as Buyer / Designer" preview). Others go to the login page.
 */
function urh_require(array $roles, $root = '')
{
    $u = urh_user();
    if ($u && (in_array($u['role'], $roles, true) || $u['role'] === 'admin')) return $u;
    $here = basename(dirname($_SERVER['SCRIPT_NAME'])) . '/' . basename($_SERVER['SCRIPT_NAME']);
    if (!empty($_SERVER['QUERY_STRING'])) $here .= '?' . $_SERVER['QUERY_STRING'];
    if ($u) {   // logged in, but the wrong kind of account: go to their own dashboard
        $home = ['buyer' => 'user/dashboard.php', 'designer' => 'designer/dashboard.php'][$u['role']] ?? 'index.php';
        header('Location: ' . $root . $home);
    } else {
        header('Location: ' . $root . 'login.php?next=' . rawurlencode($here));
    }
    exit;
}

/** Print the server session for the page scripts (put inside <head>, before other scripts). */
function urh_session_script()
{
    $u = urh_user();
    echo '<script>window.URH_SERVER_SESSION=' . json_encode($u) . ';(function(){try{var ls=window.localStorage,s=window.URH_SERVER_SESSION,'
       . 'c=JSON.parse(ls.getItem("urh_session_v1")||"null");if(!s){ls.removeItem("urh_session_v1");ls.removeItem("urh_preview_v1");}'
       . 'else if(!c||c.role!==s.role||c.id!==s.id){ls.setItem("urh_session_v1",JSON.stringify({role:s.role,id:s.id,at:new Date().toISOString()}));ls.removeItem("urh_preview_v1");}}catch(e){}})();</script>' . "\n";
}

/** Asset path with its last-change time, e.g. assets/css/dashboard.css?v=1796458381.
    The browser then always loads a CSS / JS file again after it changes (no Ctrl + F5 needed). */
function urh_v($path)
{
    $file = dirname(__DIR__) . '/' . $path;
    return $path . (is_file($file) ? '?v=' . filemtime($file) : '');
}
