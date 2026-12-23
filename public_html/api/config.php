<?php
/**
 * ============================================================
 *  CONFIGURATION FILE — cPanel MySQL, Mail & Security Settings
 * ============================================================
 *  Fill in the values below with a least-privilege MySQL user
 *  created in cPanel (MySQL Databases) and, optionally, SMTP
 *  credentials for outgoing email notifications.
 *
 *  IMPORTANT: Never commit real credentials to version control.
 * ============================================================
 */

// ---- Database (created in cPanel > MySQL Databases) ----------
define('DB_HOST', 'localhost');
define('DB_NAME', 'REPLACE_WITH_YOUR_DB_NAME');       // e.g. cpaneluser_deptdb
define('DB_USER', 'REPLACE_WITH_YOUR_DB_USER');       // e.g. cpaneluser_deptuser (grant SELECT/INSERT only)
define('DB_PASSWORD', 'REPLACE_WITH_YOUR_DB_PASSWORD');
define('DB_CHARSET', 'utf8mb4');

// ---- Email notifications (optional) --------------------------
define('MAIL_ENABLED', false);
define('SMTP_HOST', 'smtp.gmail.com');
define('SMTP_PORT', 587);
define('SMTP_USERNAME', 'REPLACE_WITH_YOUR_EMAIL');
define('SMTP_PASSWORD', 'REPLACE_WITH_YOUR_APP_PASSWORD');
define('MAIL_FROM', 'REPLACE_WITH_YOUR_EMAIL');
define('MAIL_FROM_NAME', 'EASC Cyber Security Department');
define('MAIL_TO', 'REPLACE_WITH_RECEIVING_EMAIL');

// ---- CORS Allowlist ------------------------------------------
// Production same-origin requests work automatically; list only
// trusted origins here.
define('ALLOWED_ORIGINS', [
    'https://www.easc-cs-cybersecurity.com',
    'https://easc-cs-cybersecurity.com',
    'http://localhost:5173',
]);

// ---- Rate Limiting (per IP hash) -----------------------------
define('RATE_LIMIT_MAX_REQUESTS', 5);
define('RATE_LIMIT_WINDOW_SECONDS', 600);
