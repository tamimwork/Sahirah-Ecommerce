<?php
/**
 * SAHIRAH — Backend Configuration (PHP 8+)
 * Update OWNER_EMAIL, FROM_EMAIL, and NOTIFY_SECRET before going live.
 */
define('OWNER_EMAIL', 'owner@yourdomain.com');
define('FROM_EMAIL', 'orders@yourdomain.com');
define('SITE_NAME', 'SAHIRAH');
define('SITE_URL', 'https://yourdomain.com');
define('NOTIFY_SECRET', 'CHANGE_THIS_TO_A_STRONG_SECRET_KEY');

define('DELIVERY_INSIDE_DHAKA', 80);
define('DELIVERY_OUTSIDE_DHAKA', 130);
define('RATE_LIMIT_SECONDS', 15);
define('ADVANCE_PERCENT', 50);

/**
 * Send JSON response and exit.
 */
function json_response(bool $success, string $message = '', array $extra = []): void {
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode(array_merge(['success' => $success, 'message' => $message], $extra), JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Prevent email header injection.
 */
function clean_header(string $val): string {
    return trim(str_replace(["\r", "\n", "%0a", "%0d"], '', $val));
}

/**
 * Simple IP rate limiter using temp file.
 */
function check_rate_limit(string $action): void {
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $file = sys_get_temp_dir() . '/sah_rl_' . md5($action . $ip);
    if (file_exists($file) && (time() - filemtime($file)) < RATE_LIMIT_SECONDS) {
        json_response(false, 'Please wait a few seconds before trying again.');
    }
    @touch($file);
}
