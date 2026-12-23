<?php
/**
 * Shared MySQL connection helper (PDO with native prepared statements).
 * Included by API endpoints — never expose directly.
 */

ini_set('display_errors', '0');

require_once __DIR__ . '/config.php';

function getDBConnection(): ?PDO {
    if (
        DB_NAME === 'REPLACE_WITH_YOUR_DB_NAME' ||
        DB_USER === 'REPLACE_WITH_YOUR_DB_USER' ||
        DB_PASSWORD === 'REPLACE_WITH_YOUR_DB_PASSWORD'
    ) {
        error_log('[EASC Contact API] db_not_configured');
        return null;
    }

    try {
        $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=' . DB_CHARSET;
        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ];
        return new PDO($dsn, DB_USER, DB_PASSWORD, $options);
    } catch (PDOException $e) {
        error_log('[EASC Contact API] db_connection_error');
        return null;
    }
}
