<?php
require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(false, 'Invalid request method.');
}

check_rate_limit('order');

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!$data || !empty($data['website'])) {
    json_response(false, 'Invalid submission.');
}

$customer = $data['customer'] ?? [];
$items = $data['items'] ?? [];

$name = htmlspecialchars(trim($customer['name'] ?? ''), ENT_QUOTES, 'UTF-8');
$phone = trim($customer['phone'] ?? '');
$email = filter_var(trim($customer['email'] ?? ''), FILTER_VALIDATE_EMAIL) ?: '';
$address = htmlspecialchars(trim($customer['address'] ?? ''), ENT_QUOTES, 'UTF-8');
$city = htmlspecialchars(trim($customer['city'] ?? ''), ENT_QUOTES, 'UTF-8');
$notes = htmlspecialchars(trim($customer['notes'] ?? ''), ENT_QUOTES, 'UTF-8');

if (!$name || !preg_match('/^01[3-9]\d{8}$/', $phone) || !$address || !$city || empty($items)) {
    json_response(false, 'Please fill in all required fields with a valid Bangladesh mobile number.');
}

// Prices and coupons come from js/data.js (never trust the browser)
$js = (string)file_get_contents(__DIR__ . '/../js/data.js');
preg_match_all('/id:\s*(\d+),\s*slug:[^\n]*\s*name:\s*"([^"\n]*)",\s*price:\s*(\d+)/', $js, $m, PREG_SET_ORDER);
$catalog = [];
foreach ($m as $p) $catalog[(int)$p[1]] = ['name' => $p[2], 'price' => (int)$p[3]];

preg_match_all('/id:\s*(\d+),(?:(?!\bid:).)*?comingSoon:\s*true/s', $js, $pre);
foreach ($pre[1] as $pid) if (isset($catalog[(int)$pid])) $catalog[(int)$pid]['name'] .= ' (Pre-order)';

$subtotal = 0;
$rowsHtml = '';
$clean = [];
foreach ($items as $item) {
    $p = $catalog[(int)($item['id'] ?? 0)] ?? null;
    if (!$p) json_response(false, 'A product in your cart is no longer available.');
    $iName = htmlspecialchars($p['name'], ENT_QUOTES, 'UTF-8');
    $iSize = htmlspecialchars((string)($item['size'] ?? ''), ENT_QUOTES, 'UTF-8');
    $iColor = htmlspecialchars((string)($item['color'] ?? ''), ENT_QUOTES, 'UTF-8');
    $iQty = min(50, max(1, (int)($item['qty'] ?? 1)));
    $line = $iQty * $p['price'];
    $subtotal += $line;
    $clean[] = ['name' => $iName, 'size' => $iSize, 'color' => $iColor, 'qty' => $iQty, 'price' => $p['price']];
    $rowsHtml .= "<tr><td>{$iName}</td><td>{$iSize}</td><td>{$iColor}</td><td>{$iQty}</td><td>৳ {$line}</td></tr>";
}

$code = strtoupper(trim((string)($data['coupon'] ?? '')));
$discount = 0;
$usedCode = '';
preg_match_all('/code:\s*"([A-Z0-9]+)",\s*type:\s*"(percent|flat)",\s*value:\s*(\d+),\s*min:\s*(\d+)/', $js, $cm, PREG_SET_ORDER);
foreach ($cm as $c) {
    if ($c[1] === $code && $subtotal >= (int)$c[4]) {
        $discount = min($subtotal, $c[2] === 'percent' ? (int)round($subtotal * $c[3] / 100) : (int)$c[3]);
        $usedCode = $code;
    }
}

$method = (string)($data['payment']['method'] ?? '');
$sender = trim((string)($data['payment']['sender'] ?? ''));
$trx = strtoupper(trim((string)($data['payment']['trx'] ?? '')));
if (!in_array($method, ['bkash', 'nagad', 'bank'], true) || !preg_match('/^[0-9A-Za-z -]{6,30}$/', $sender) || !preg_match('/^[A-Z0-9-]{6,30}$/', $trx)) {
    json_response(false, 'Please check your payment method, number and Transaction ID.');
}

$delivery = ($city === 'Dhaka') ? DELIVERY_INSIDE_DHAKA : DELIVERY_OUTSIDE_DHAKA;
$total = $subtotal - $discount + $delivery;
$advance = (int)ceil(($subtotal - $discount) * ADVANCE_PERCENT / 100);
$due = $total - $advance;
$orderNo = 'SAH-' . date('Ymd') . '-' . strtoupper(bin2hex(random_bytes(2)));

$fp = fopen(__DIR__ . '/data/orders.json', 'c+');
if (!$fp || !flock($fp, LOCK_EX)) json_response(false, 'Could not save the order. Please contact us.');
$content = stream_get_contents($fp);
$orders = $content ? json_decode($content, true) : [];
if (!is_array($orders)) $orders = [];
foreach ($orders as $o) {
    if (($o['payment']['trx'] ?? '') === $trx) json_response(false, 'This Transaction ID has already been used.');
}
$orders[] = [
    'orderNo' => $orderNo,
    'date' => date('c'),
    'customer' => compact('name', 'phone', 'email', 'address', 'city', 'notes'),
    'items' => $clean,
    'subtotal' => $subtotal,
    'coupon' => $usedCode,
    'discount' => $discount,
    'delivery' => $delivery,
    'total' => $total,
    'advance' => $advance,
    'due' => $due,
    'payment' => ['method' => $method, 'sender' => $sender, 'trx' => $trx, 'status' => 'Pending verification']
];
ftruncate($fp, 0);
rewind($fp);
fwrite($fp, json_encode($orders, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
fflush($fp);
flock($fp, LOCK_UN);
fclose($fp);

// Send HTML email to Owner
$headers = "MIME-Version: 1.0\r\n";
$headers .= "Content-type: text/html; charset=UTF-8\r\n";
$headers .= "From: " . SITE_NAME . " <" . clean_header(FROM_EMAIL) . ">\r\n";

$body = "
  <h2>New Order: {$orderNo}</h2>
  <p><strong>Customer:</strong> {$name}<br>
  <strong>Phone:</strong> {$phone}<br>
  <strong>Email:</strong> {$email}<br>
  <strong>City:</strong> {$city}<br>
  <strong>Address:</strong> {$address}<br>
  <strong>Notes:</strong> {$notes}<br>
  <strong>Payment:</strong> {$method} | From: {$sender} | TrxID: {$trx} (verify before shipping)</p>
  <table border='1' cellpadding='8' cellspacing='0'>
    <tr><th>Product</th><th>Size</th><th>Color</th><th>Qty</th><th>Total</th></tr>
    {$rowsHtml}
  </table>
  <p>Subtotal: ৳ {$subtotal}<br>Coupon {$usedCode}: - ৳ {$discount}<br>Delivery: ৳ {$delivery}<br><strong>Total: ৳ {$total}</strong><br>Advance: ৳ {$advance}<br>Due: ৳ {$due}</p>
";

@mail(OWNER_EMAIL, "New Order {$orderNo} - " . SITE_NAME, $body, $headers);
if ($email) {
    @mail($email, "Order Confirmation {$orderNo} - " . SITE_NAME, $body, $headers);
}

json_response(true, 'Order received.', ['orderNo' => $orderNo, 'total' => $total, 'advance' => $advance, 'due' => $due]);
