<?php
require_once __DIR__ . '/config.php';

$secret = $_GET['secret'] ?? '';
if (!hash_equals(NOTIFY_SECRET, $secret)) {
    json_response(false, 'Unauthorized.');
}

$productName = htmlspecialchars(trim($_GET['name'] ?? ''), ENT_QUOTES, 'UTF-8');
$productUrl = filter_var(trim($_GET['url'] ?? ''), FILTER_VALIDATE_URL);
$imageUrl = filter_var(trim($_GET['image'] ?? ''), FILTER_VALIDATE_URL);

if (!$productName || !$productUrl) {
    json_response(false, 'Missing product name or URL.');
}

$subFile = __DIR__ . '/data/subscribers.json';
$subs = file_exists($subFile) ? json_decode(file_get_contents($subFile), true) : [];
if (!is_array($subs) || empty($subs)) {
    json_response(true, 'No subscribers to notify.', ['sent' => 0]);
}

$headers = "MIME-Version: 1.0\r\n";
$headers .= "Content-type: text/html; charset=UTF-8\r\n";
$headers .= "From: " . SITE_NAME . " <" . clean_header(FROM_EMAIL) . ">\r\n";

$imgTag = $imageUrl ? "<p><img src='{$imageUrl}' alt='{$productName}' style='max-width:300px;'></p>" : '';
$body = "<h2>New Arrival at " . SITE_NAME . ": {$productName}</h2>{$imgTag}<p><a href='{$productUrl}'>Shop Now</a></p>";

$sent = 0;
foreach ($subs as $email) {
    if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
        if (@mail($email, "New Arrival: {$productName} - " . SITE_NAME, $body, $headers)) {
            $sent++;
        }
    }
}

json_response(true, "Notified {$sent} subscribers.", ['sent' => $sent]);
