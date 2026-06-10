<?php
$username = getenv('MUSIK_AUTH_USER');
$password = getenv('MUSIK_AUTH_PASSWORD');

if ($username === false || $password === false || $username === '' || $password === '') {
    header('HTTP/1.1 500 Internal Server Error');
    echo 'Server is not configured.';
    exit;
}

if (!isset($_SERVER['PHP_AUTH_USER']) || !isset($_SERVER['PHP_AUTH_PW']) ||
  $_SERVER['PHP_AUTH_USER'] !== $username || $_SERVER['PHP_AUTH_PW'] !== $password) {

    header('WWW-Authenticate: Basic realm="My Protected Area"');
    header('HTTP/1.0 401 Unauthorized');
    echo 'Unauthorized';
    exit;
}

header('Location: /');
exit;
?>
