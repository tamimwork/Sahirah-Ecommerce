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

// Recompute totals server-side (never trust client totals)
$subtotal = 0;
$rowsHtml = '';
foreach ($items as $item) {
    $iName = htmlspecialchars((string)($item['name'] ?? ''), ENT_QUOTES, 'UTF-8');
    $iSize = htmlspecialchars((string)($item['size'] ?? ''), ENT_QUOTES, 'UTF-8');
    $iColor = htmlspecialchars((string)($item['color'] ?? ''), ENT_QUOTES, 'UTF-8');
    $iQty = max(1, (int)($item['qty'] ?? 1));
    $iPrice = max(0, (int)($item['price'] ?? 0));
    $lineTotal = $iQty * $iPrice;
    $subtotal += $lineTotal;
    $rowsHtml .= "<tr><td>{$iName}</td><td>{$iSize}</td><td>{$iColor}</td><td>{$iQty}</td><td>৳ {$lineTotal}</td></tr>";
}

$delivery = ($city === 'Dhaka') ? DELIVERY_INSIDE_DHAKA : DELIVERY_OUTSIDE_DHAKA;
$total = $subtotal + $delivery;
$orderNo = 'SAH-' . date('Ymd') . '-' . strtoupper(substr(bin2hex(random_bytes(2)), 0, 4));

// Save backup to api/data/orders.json with file locking
$ordersFile = __DIR__ . '/data/orders.json';
$fp = fopen($ordersFile, 'c+');
if ($fp && flock($fp, LOCK_EX)) {
    $content = stream_get_contents($fp);
    $orders = $content ? json_decode($content, true) : [];
    if (!is_array($orders)) $orders = [];
    $orders[] = [
        'orderNo' => $orderNo,
        'date' => date('c'),
        'customer' => compact('name', 'phone', 'email', 'address', 'city', 'notes'),
        'items' => $items,
        'subtotal' => $subtotal,
        'delivery' => $delivery,
        'total' => $total,
        'payment' => 'Cash on Delivery'
    ];
    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($orders, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
    fflush($fp);
    flock($fp, LOCK_UN);
    fclose($fp);
}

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
  <strong>Payment:</strong> Cash on Delivery</p>
  <table border='1' cellpadding='8' cellspacing='0'>
    <tr><th>Product</th><th>Size</th><th>Color</th><th>Qty</th><th>Total</th></tr>
    {$rowsHtml}
  </table>
  <p>Subtotal: ৳ {$subtotal}<br>Delivery: ৳ {$delivery}<br><strong>Total: ৳ {$total}</strong></p>
";

@mail(OWNER_EMAIL, "New Order {$orderNo} - " . SITE_NAME, $body, $headers);
if ($email) {
    @mail($email, "Order Confirmation {$orderNo} - " . SITE_NAME, $body, $headers);
}

json_response(true, 'Order placed successfully.', ['orderNo' => $orderNo]);
