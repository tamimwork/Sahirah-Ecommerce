<?php
require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(false, 'Invalid request method.');
}

if (!empty($_POST['website'])) {
    json_response(false, 'Invalid submission.');
}

check_rate_limit('subscribe');

$email = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
if (!$email) {
    json_response(false, 'Please enter a valid email address.');
}

$subFile = __DIR__ . '/data/subscribers.json';
$fp = fopen($subFile, 'c+');
if ($fp && flock($fp, LOCK_EX)) {
    $content = stream_get_contents($fp);
    $subs = $content ? json_decode($content, true) : [];
    if (!is_array($subs)) $subs = [];
    if (!in_array($email, $subs, true)) {
        $subs[] = $email;
        ftruncate($fp, 0);
        rewind($fp);
        fwrite($fp, json_encode($subs, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
        fflush($fp);
    }
    flock($fp, LOCK_UN);
    fclose($fp);
}

$headers = "MIME-Version: 1.0\r\n";
$headers .= "Content-type: text/html; charset=UTF-8\r\n";
$headers .= "From: " . SITE_NAME . " <" . clean_header(FROM_EMAIL) . ">\r\n";
@mail($email, "Welcome to " . SITE_NAME, "<p>Thank you for joining the SAHIRAH VIP Circle. Live Your Dream Enough.</p>", $headers);

json_response(true, 'Thank you for subscribing to SAHIRAH!');
