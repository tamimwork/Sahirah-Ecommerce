<?php
require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(false, 'Invalid request method.');
}

if (!empty($_POST['website'])) {
    json_response(false, 'Invalid submission.');
}

check_rate_limit('contact');

$name = htmlspecialchars(trim($_POST['name'] ?? ''), ENT_QUOTES, 'UTF-8');
$email = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$phone = htmlspecialchars(trim($_POST['phone'] ?? ''), ENT_QUOTES, 'UTF-8');
$message = htmlspecialchars(trim($_POST['message'] ?? ''), ENT_QUOTES, 'UTF-8');

if (!$name || !$email || !$phone || !$message) {
    json_response(false, 'Please fill in all fields.');
}

$headers = "MIME-Version: 1.0\r\n";
$headers .= "Content-type: text/html; charset=UTF-8\r\n";
$headers .= "From: " . SITE_NAME . " <" . clean_header(FROM_EMAIL) . ">\r\n";
$headers .= "Reply-To: " . clean_header($email) . "\r\n";

$body = "<h3>New Contact Message</h3><p><strong>Name:</strong> {$name}</p><p><strong>Email:</strong> {$email}</p><p><strong>Phone:</strong> {$phone}</p><p><strong>Message:</strong><br>{$message}</p>";

@mail(OWNER_EMAIL, "Contact Form: {$name} - " . SITE_NAME, $body, $headers);

json_response(true, 'Thank you! Your message has been sent.');
