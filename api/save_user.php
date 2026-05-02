<?php
declare(strict_types=1);

require_once __DIR__ . "/db.php";
require_once __DIR__ . "/response.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    jsonResponse(["success" => false, "message" => "Method not allowed"], 405);
}

$input = getJsonInput();
$username = trim((string)($input["username"] ?? ""));

if ($username === "") {
    jsonResponse(["success" => false, "message" => "Username is required"], 422);
}

try {
    $db = getDbConnection();

    $stmt = $db->prepare("INSERT INTO users (username) VALUES (?) ON DUPLICATE KEY UPDATE last_active = CURRENT_TIMESTAMP");
    if (!$stmt) {
        throw new RuntimeException("Failed to prepare statement.");
    }

    $stmt->bind_param("s", $username);
    $stmt->execute();
    $stmt->close();

    jsonResponse(["success" => true, "message" => "User saved successfully"]);
} catch (Throwable $exception) {
    jsonResponse(["success" => false, "message" => $exception->getMessage()], 500);
}
