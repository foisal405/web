<?php
declare(strict_types=1);

header("Content-Type: application/json; charset=utf-8");

function jsonResponse(array $payload, int $statusCode = 200): void
{
    http_response_code($statusCode);
    echo json_encode($payload);
    exit;
}

function getJsonInput(): array
{
    $rawInput = file_get_contents("php://input");
    if (!$rawInput) {
        return [];
    }

    $decoded = json_decode($rawInput, true);
    return is_array($decoded) ? $decoded : [];
}
