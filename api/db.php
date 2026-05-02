<?php
declare(strict_types=1);

$DB_HOST = "localhost";
$DB_NAME = "smart_exam_db";
$DB_USER = "root";
$DB_PASS = "";

function getDbConnection(): mysqli
{
    global $DB_HOST, $DB_NAME, $DB_USER, $DB_PASS;

    $connection = new mysqli($DB_HOST, $DB_USER, $DB_PASS, $DB_NAME);
    if ($connection->connect_error) {
        throw new RuntimeException("Database connection failed: " . $connection->connect_error);
    }

    $connection->set_charset("utf8mb4");
    return $connection;
}
