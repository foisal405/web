<?php
declare(strict_types=1);

require_once __DIR__ . "/db.php";
require_once __DIR__ . "/response.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    jsonResponse(["success" => false, "message" => "Method not allowed"], 405);
}

$input = getJsonInput();
$username = trim((string)($input["username"] ?? ""));
$subject = trim((string)($input["subject"] ?? ""));
$score = (int)($input["score"] ?? 0);
$timeTaken = (int)($input["time_taken"] ?? 0);
$mistakes = $input["mistakes"] ?? [];

if ($username === "" || $subject === "") {
    jsonResponse(["success" => false, "message" => "Username and subject are required"], 422);
}

if (!is_array($mistakes)) {
    $mistakes = [];
}

try {
    $db = getDbConnection();
    $db->begin_transaction();

    // Ensure user exists.
    $upsertUser = $db->prepare("INSERT INTO users (username) VALUES (?) ON DUPLICATE KEY UPDATE last_active = CURRENT_TIMESTAMP");
    if (!$upsertUser) {
        throw new RuntimeException("Failed to prepare user upsert.");
    }
    $upsertUser->bind_param("s", $username);
    $upsertUser->execute();
    $upsertUser->close();

    // Save attempt history.
    $mistakesJson = json_encode(array_values($mistakes));
    $attemptStmt = $db->prepare("INSERT INTO quiz_attempts (username, subject, score, time_taken, mistakes_json) VALUES (?, ?, ?, ?, ?)");
    if (!$attemptStmt) {
        throw new RuntimeException("Failed to prepare attempt insert.");
    }
    $attemptStmt->bind_param("ssiis", $username, $subject, $score, $timeTaken, $mistakesJson);
    $attemptStmt->execute();
    $attemptStmt->close();

    // Update aggregated subject stats.
    $statsStmt = $db->prepare(
        "INSERT INTO subject_stats (username, subject, attempts, best_score, total_time)
         VALUES (?, ?, 1, ?, ?)
         ON DUPLICATE KEY UPDATE
            attempts = attempts + 1,
            best_score = GREATEST(best_score, VALUES(best_score)),
            total_time = total_time + VALUES(total_time),
            updated_at = CURRENT_TIMESTAMP"
    );
    if (!$statsStmt) {
        throw new RuntimeException("Failed to prepare stats upsert.");
    }
    $statsStmt->bind_param("ssii", $username, $subject, $score, $timeTaken);
    $statsStmt->execute();
    $statsStmt->close();

    // Track mistake frequencies.
    if (count($mistakes) > 0) {
        $mistakeStmt = $db->prepare(
            "INSERT INTO topic_mistakes (username, subject, topic, mistake_count)
             VALUES (?, ?, ?, 1)
             ON DUPLICATE KEY UPDATE
                mistake_count = mistake_count + 1,
                updated_at = CURRENT_TIMESTAMP"
        );
        if (!$mistakeStmt) {
            throw new RuntimeException("Failed to prepare mistakes upsert.");
        }

        foreach ($mistakes as $topic) {
            $cleanTopic = trim((string)$topic);
            if ($cleanTopic === "") {
                continue;
            }
            $mistakeStmt->bind_param("sss", $username, $subject, $cleanTopic);
            $mistakeStmt->execute();
        }
        $mistakeStmt->close();
    }

    $db->commit();

    // Return latest user stats in frontend format.
    $resultData = [
        "stats" => [],
        "lastActive" => date("c")
    ];

    $subjectQuery = $db->prepare("SELECT subject, attempts, best_score, total_time FROM subject_stats WHERE username = ?");
    if (!$subjectQuery) {
        throw new RuntimeException("Failed to prepare subject query.");
    }
    $subjectQuery->bind_param("s", $username);
    $subjectQuery->execute();
    $subjectRows = $subjectQuery->get_result();

    while ($row = $subjectRows->fetch_assoc()) {
        $subjectName = $row["subject"];
        $attempts = (int)$row["attempts"];
        $totalTime = (int)$row["total_time"];
        $resultData["stats"][$subjectName] = [
            "attempts" => $attempts,
            "bestScore" => (int)$row["best_score"],
            "totalTime" => $totalTime,
            "avgTime" => $attempts > 0 ? (int)round($totalTime / $attempts) : 0,
            "commonMistakes" => []
        ];
    }
    $subjectQuery->close();

    $mistakeQuery = $db->prepare("SELECT subject, topic, mistake_count FROM topic_mistakes WHERE username = ?");
    if (!$mistakeQuery) {
        throw new RuntimeException("Failed to prepare mistake query.");
    }
    $mistakeQuery->bind_param("s", $username);
    $mistakeQuery->execute();
    $mistakeRows = $mistakeQuery->get_result();

    while ($row = $mistakeRows->fetch_assoc()) {
        $subjectName = $row["subject"];
        if (!isset($resultData["stats"][$subjectName])) {
            continue;
        }
        $resultData["stats"][$subjectName]["commonMistakes"][$row["topic"]] = (int)$row["mistake_count"];
    }
    $mistakeQuery->close();

    jsonResponse([
        "success" => true,
        "message" => "Attempt saved successfully",
        "data" => $resultData
    ]);
} catch (Throwable $exception) {
    if (isset($db) && $db instanceof mysqli) {
        $db->rollback();
    }
    jsonResponse(["success" => false, "message" => $exception->getMessage()], 500);
}
