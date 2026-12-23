<?php
/**
 * POST /api/contact.php
 * Hardened contact/enquiry endpoint with CORS allowlist, IP rate limiting,
 * honeypot anti-spam, strict validation, PDO prepared statements, and
 * optional PHPMailer notification.
 */

ini_set('display_errors', '0');

require_once __DIR__ . '/config.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('Cache-Control: no-store, no-cache, must-revalidate');
header('Vary: Origin');

// ---- CORS Allowlist Check ---------------------------------------
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $allowedOrigins = defined('ALLOWED_ORIGINS') && is_array(ALLOWED_ORIGINS) ? ALLOWED_ORIGINS : [];
    if (in_array($origin, $allowedOrigins, true)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Access-Control-Allow-Methods: POST, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type');
    } else {
        http_response_code(403);
        error_log('[EASC Contact API] cors_origin_rejected');
        echo json_encode(['success' => false, 'message' => 'Origin not permitted.']);
        exit;
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

// ---- Rate Limiting (hashed IP, no raw PII logged) ---------------
function checkRateLimit(): bool {
    $maxReq = defined('RATE_LIMIT_MAX_REQUESTS') ? (int) RATE_LIMIT_MAX_REQUESTS : 5;
    $window = defined('RATE_LIMIT_WINDOW_SECONDS') ? (int) RATE_LIMIT_WINDOW_SECONDS : 600;
    $remoteIp = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $key = hash('sha256', $remoteIp . '|easc-contact');
    $dir = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'easc_rate_limits';

    if (!is_dir($dir) && !@mkdir($dir, 0700, true)) {
        return true; // Fail open only if temp directory cannot be created
    }

    $file = $dir . DIRECTORY_SEPARATOR . $key . '.json';
    $fp = @fopen($file, 'c+');
    if (!$fp) {
        return true;
    }

    $allowed = true;
    if (flock($fp, LOCK_EX)) {
        $raw = stream_get_contents($fp);
        $now = time();
        $timestamps = is_string($raw) && $raw !== '' ? json_decode($raw, true) : [];
        if (!is_array($timestamps)) {
            $timestamps = [];
        }
        $timestamps = array_values(array_filter($timestamps, static function ($ts) use ($now, $window) {
            return is_int($ts) && ($now - $ts) < $window;
        }));

        if (count($timestamps) >= $maxReq) {
            $allowed = false;
        } else {
            $timestamps[] = $now;
            ftruncate($fp, 0);
            rewind($fp);
            fwrite($fp, json_encode($timestamps));
        }
        fflush($fp);
        flock($fp, LOCK_UN);
    }
    fclose($fp);
    return $allowed;
}

if (!checkRateLimit()) {
    http_response_code(429);
    header('Retry-After: 600');
    error_log('[EASC Contact API] rate_limit_exceeded');
    echo json_encode([
        'success' => false,
        'message' => 'Too many enquiries submitted recently. Please wait a few minutes and try again.',
    ]);
    exit;
}

// ---- Read & Bound JSON Payload ----------------------------------
$raw = file_get_contents('php://input', false, null, 0, 16385);
if ($raw === false || strlen($raw) > 16384) {
    http_response_code(413);
    echo json_encode(['success' => false, 'message' => 'Request payload is too large.']);
    exit;
}

$data = json_decode($raw, true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid JSON request payload.']);
    exit;
}

// ---- Honeypot Anti-Spam Trap ------------------------------------
if (!empty(trim((string) ($data['website'] ?? '')))) {
    error_log('[EASC Contact API] honeypot_triggered');
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Message sent successfully! We will get back to you soon.',
    ]);
    exit;
}

function normalizeInput($value): string {
    $str = (string) ($value ?? '');
    // Strip null bytes and non-printable control chars except newline/tab
    $str = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $str) ?? '';
    return trim($str);
}

$firstName = normalizeInput($data['firstName'] ?? '');
$lastName  = normalizeInput($data['lastName'] ?? '');
$email     = preg_replace('/[\r\n]+/', '', normalizeInput($data['email'] ?? '')) ?? '';
$phone     = normalizeInput($data['phone'] ?? '');
$subject   = preg_replace('/[\r\n]+/', ' ', normalizeInput($data['subject'] ?? '')) ?? '';
$message   = normalizeInput($data['message'] ?? '');

// ---- Server-Side Validation & Length Limits ---------------------
$errors = [];

if ($firstName === '' || mb_strlen($firstName) > 80) {
    $errors[] = 'First name is required (max 80 characters).';
}
if ($lastName === '' || mb_strlen($lastName) > 80) {
    $errors[] = 'Last name is required (max 80 characters).';
}
if ($email === '' || mb_strlen($email) > 160 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'A valid email address is required.';
}
if ($phone !== '' && !preg_match('/^[0-9+\-\s()]{7,20}$/', $phone)) {
    $errors[] = 'Please enter a valid phone number.';
}
$allowedSubjects = ['admission', 'courses', 'Admission Enquiry', 'Course Information', 'General Enquiry'];
if ($subject === '' || !in_array($subject, $allowedSubjects, true)) {
    $errors[] = 'Please select a valid enquiry type.';
}
$msgLen = mb_strlen($message);
if ($msgLen < 10 || $msgLen > 2000) {
    $errors[] = 'Message must be between 10 and 2000 characters.';
}

if (!empty($errors)) {
    http_response_code(422);
    error_log('[EASC Contact API] validation_failed');
    echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
    exit;
}

// ---- Store via PDO Prepared Statement ---------------------------
require_once __DIR__ . '/db.php';
$pdo = getDBConnection();

if (!$pdo) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Unable to process your enquiry right now. Please try again later.',
    ]);
    exit;
}

try {
    $stmt = $pdo->prepare(
        'INSERT INTO contacts (first_name, last_name, email, phone, subject, message, created_at)
         VALUES (:first_name, :last_name, :email, :phone, :subject, :message, NOW())'
    );
    $stmt->execute([
        ':first_name' => $firstName,
        ':last_name'  => $lastName,
        ':email'      => $email,
        ':phone'      => $phone !== '' ? $phone : null,
        ':subject'    => $subject,
        ':message'    => $message,
    ]);
    error_log('[EASC Contact API] submission_stored');
} catch (PDOException $e) {
    error_log('[EASC Contact API] db_insert_error');
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Could not save your enquiry. Please try again later.',
    ]);
    exit;
}

// ---- Optional Email Notification --------------------------------
if (defined('MAIL_ENABLED') && MAIL_ENABLED && file_exists(__DIR__ . '/vendor/autoload.php')) {
    require_once __DIR__ . '/vendor/autoload.php';

    $esc = static function (string $val): string {
        return htmlspecialchars($val, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    };

    try {
        $mail = new PHPMailer(true);
        $mail->isSMTP();
        $mail->Host       = SMTP_HOST;
        $mail->SMTPAuth   = true;
        $mail->Username   = SMTP_USERNAME;
        $mail->Password   = SMTP_PASSWORD;
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = SMTP_PORT;
        $mail->CharSet    = 'UTF-8';

        $mail->setFrom(MAIL_FROM, MAIL_FROM_NAME);
        $mail->addAddress(MAIL_TO);
        $mail->addReplyTo($email, $firstName . ' ' . $lastName);
        $mail->Subject = 'EASC Cyber Security Enquiry: ' . $subject;
        $mail->isHTML(true);
        $mail->Body = "
        <div style='font-family: Arial, sans-serif; padding: 20px; background-color: #F8F7FA;'>
          <div style='max-width: 600px; margin: 0 auto; background: #FFFFFF; padding: 24px; border-radius: 10px; border: 1px solid #E9E5ED;'>
            <h2 style='color: #6B21A8; margin-top: 0;'>New Department Enquiry</h2>
            <p><strong>Name:</strong> {$esc($firstName)} {$esc($lastName)}</p>
            <p><strong>Email:</strong> {$esc($email)}</p>
            <p><strong>Phone:</strong> {$esc($phone)}</p>
            <p><strong>Enquiry Type:</strong> {$esc($subject)}</p>
            <hr style='border: none; border-top: 1px solid #E9E5ED; margin: 16px 0;' />
            <p><strong>Message:</strong></p>
            <p style='background: #F8F7FA; padding: 12px; border-radius: 6px; white-space: pre-wrap;'>{$esc($message)}</p>
          </div>
        </div>";
        $mail->send();
    } catch (Exception $e) {
        error_log('[EASC Contact API] mail_send_error');
    }
}

http_response_code(200);
echo json_encode([
    'success' => true,
    'message' => 'Message sent successfully! We will get back to you soon.',
]);
