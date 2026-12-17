<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

/* ============================================================================
 * FreemanHQ cPanel SMTP Configuration
 * ============================================================================ */
$SMTP_HOST       = 'freemanhq.au';
$SMTP_PORT       = 465;
$SMTP_ENCRYPTION = 'ssl';
$SMTP_USER       = 'website@freemanhq.au';
$SMTP_PASS       = 'PASTE_CPANEL_PASSWORD_HERE'; // Set directly in cPanel File Manager (never commit to GitHub)

$TO_EMAIL        = 'brian@freemanhq.au';
$CC_EMAIL        = 'roshan.gonzy@gmail.com';
$FROM_NAME       = 'FreemanHQ Website';
$DEBUG_MODE      = false;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed.']);
    exit;
}

$honeypot = trim((string)($_POST['website'] ?? ''));
if ($honeypot !== '') {
    echo json_encode(['ok' => true, 'message' => 'Thank you — your request has been sent.']);
    exit;
}

function clean_header(string $value): string {
    return trim(str_replace(["\r", "\n", "%0a", "%0d"], ' ', $value));
}

function clean_field(string $value, int $maxLength = 2000): string {
    $value = trim($value);
    if (function_exists('mb_substr')) {
        return mb_substr($value, 0, $maxLength, 'UTF-8');
    }
    return substr($value, 0, $maxLength);
}

function encode_utf8_header(string $value): string {
    return '=?UTF-8?B?' . base64_encode($value) . '?=';
}

$name         = clean_header(clean_field((string)($_POST['name'] ?? ''), 150));
$email        = clean_header(clean_field((string)($_POST['email'] ?? ''), 200));
$phone        = clean_header(clean_field((string)($_POST['phone'] ?? ''), 80));
$timezone     = clean_header(clean_field((string)($_POST['timezone'] ?? ''), 150));
$callWindow   = clean_header(clean_field((string)($_POST['call_window'] ?? ''), 150));
$organisation = clean_header(clean_field((string)($_POST['organisation'] ?? ''), 200));
$eventType    = clean_header(clean_field((string)($_POST['event_type'] ?? ''), 140));
$audience     = clean_header(clean_field((string)($_POST['audience'] ?? ''), 300));
$details      = clean_field((string)($_POST['details'] ?? ''), 5000);

if ($name === '' || $email === '' || $eventType === '') {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please complete your name, email address, and area of interest.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please enter a valid email address.']);
    exit;
}

function smtp_read($fp): string {
    $response = '';
    while (($line = fgets($fp, 515)) !== false) {
        $response .= $line;
        if (strlen($line) >= 4 && $line[3] === ' ') {
            break;
        }
    }
    return $response;
}

function smtp_expect($fp, array $expectedCodes, string $step): string {
    $response = smtp_read($fp);
    $code = (int)substr($response, 0, 3);
    if (!in_array($code, $expectedCodes, true)) {
        throw new RuntimeException("SMTP {$step} failed (got {$code}): " . trim($response));
    }
    return $response;
}

function smtp_cmd($fp, string $command, array $expectedCodes, string $step): string {
    fwrite($fp, $command . "\r\n");
    return smtp_expect($fp, $expectedCodes, $step);
}

function send_via_smtp(array $cfg, array $recipients, string $rawMessage): void {
    $remote = ($cfg['encryption'] === 'ssl' ? 'ssl://' : 'tcp://') . $cfg['host'] . ':' . $cfg['port'];
    $context = stream_context_create([
        'ssl' => [
            'verify_peer' => false,
            'verify_peer_name' => false,
            'allow_self_signed' => true,
        ],
    ]);

    $errno = 0;
    $errstr = '';
    $fp = @stream_socket_client($remote, $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $context);
    if (!$fp) {
        throw new RuntimeException("Could not connect to {$remote}: {$errstr} ({$errno})");
    }

    stream_set_timeout($fp, 15);

    try {
        smtp_expect($fp, [220], 'greeting');
        $ehloHost = preg_replace('/[^a-zA-Z0-9.-]/', '', (string)($_SERVER['SERVER_NAME'] ?? 'freemanhq.au')) ?: 'freemanhq.au';
        smtp_cmd($fp, 'EHLO ' . $ehloHost, [250], 'EHLO');

        if ($cfg['encryption'] === 'tls') {
            smtp_cmd($fp, 'STARTTLS', [220], 'STARTTLS');
            $crypto = defined('STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT')
                ? (STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | (defined('STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT') ? STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT : 0))
                : STREAM_CRYPTO_METHOD_TLS_CLIENT;
            if (!@stream_socket_enable_crypto($fp, true, $crypto)) {
                throw new RuntimeException('Failed to negotiate STARTTLS encryption.');
            }
            smtp_cmd($fp, 'EHLO ' . $ehloHost, [250], 'EHLO after STARTTLS');
        }

        smtp_cmd($fp, 'AUTH LOGIN', [334], 'AUTH LOGIN');
        smtp_cmd($fp, base64_encode($cfg['user']), [334], 'AUTH username');
        smtp_cmd($fp, base64_encode($cfg['pass']), [235], 'AUTH password');

        smtp_cmd($fp, 'MAIL FROM:<' . $cfg['user'] . '>', [250], 'MAIL FROM');
        foreach ($recipients as $rcpt) {
            smtp_cmd($fp, 'RCPT TO:<' . $rcpt . '>', [250, 251], 'RCPT TO ' . $rcpt);
        }

        smtp_cmd($fp, 'DATA', [354], 'DATA');
        $stuffed = preg_replace('/^\./m', '..', str_replace(["\r\n", "\r"], "\n", $rawMessage));
        $wire    = str_replace("\n", "\r\n", (string)$stuffed);
        fwrite($fp, $wire . "\r\n.\r\n");
        smtp_expect($fp, [250], 'DATA end');

        @fwrite($fp, "QUIT\r\n");
    } finally {
        fclose($fp);
    }
}

$subject = 'FreemanHQ enquiry — ' . $eventType . ' (' . $name . ')';
$bodyLines = [
    'New website enquiry from freemanhq.au',
    '------------------------------------------------------------',
    'Name: ' . $name,
    'Email: ' . $email,
    'Phone / WhatsApp: ' . ($phone !== '' ? $phone : 'Not supplied'),
    'Country & Time Zone: ' . ($timezone !== '' ? $timezone : 'Not supplied'),
    'Preferred Call Window: ' . ($callWindow !== '' ? $callWindow : 'Not supplied'),
    'Organisation: ' . ($organisation !== '' ? $organisation : 'Not supplied'),
    'Interested in: ' . $eventType,
    'Adventure Goal / Event: ' . ($audience !== '' ? $audience : 'Not supplied'),
    '',
    'Additional details:',
    ($details !== '' ? $details : 'None'),
    '------------------------------------------------------------',
    'Submitted: ' . gmdate('Y-m-d H:i:s') . ' UTC',
];
$body = implode("\r\n", $bodyLines);

$messageId = '<' . bin2hex(random_bytes(12)) . '@freemanhq.au>';
$headers = [
    'Date: ' . gmdate('D, d M Y H:i:s') . ' +0000',
    'Message-ID: ' . $messageId,
    'From: ' . encode_utf8_header($FROM_NAME) . ' <' . $SMTP_USER . '>',
    'To: Brian Freeman <' . $TO_EMAIL . '>',
    'Cc: ' . $CC_EMAIL,
    'Reply-To: ' . encode_utf8_header($name) . ' <' . $email . '>',
    'Subject: ' . encode_utf8_header($subject),
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: FreemanHQ SMTP',
];
$rawMessage = implode("\r\n", $headers) . "\r\n\r\n" . $body;

try {
    send_via_smtp(
        [
            'host'       => $SMTP_HOST,
            'port'       => $SMTP_PORT,
            'encryption' => $SMTP_ENCRYPTION,
            'user'       => $SMTP_USER,
            'pass'       => $SMTP_PASS,
        ],
        [$TO_EMAIL, $CC_EMAIL],
        $rawMessage
    );

    echo json_encode([
        'ok' => true,
        'message' => 'Thank you — your consultation request has been sent to Brian. He will be in touch shortly to arrange your phone call.',
    ]);
    exit;
} catch (Throwable $e) {
    error_log('FreemanHQ send-enquiry.php SMTP error: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => $DEBUG_MODE
            ? 'SMTP error: ' . $e->getMessage()
            : 'We could not send your request automatically right now. Please email brian@freemanhq.au directly.',
    ]);
    exit;
}
