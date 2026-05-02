<?php
declare(strict_types=1);

require_once __DIR__ . "/db.php";
require_once __DIR__ . "/response.php";

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    jsonResponse(["success" => false, "message" => "Method not allowed"], 405);
}

$requestedUser = trim((string)($_GET["username"] ?? ""));

try {
    $db = getDbConnection();
    $users = [];

    if ($requestedUser !== "") {
        $users[] = $requestedUser;
    } else {
        $userResult = $db->query("SELECT username FROM users ORDER BY username ASC");
        while ($row = $userResult->fetch_assoc()) {
            $users[] = $row["username"];
        }
    }

    $responseData = [];

    foreach ($users as $username) {
        $responseData[$username] = [
            "stats" => [],
            "lastActive" => date("c")
        ];

        $userInfoStmt = $db->prepare("SELECT last_active FROM users WHERE username = ?");
        if (!$userInfoStmt) {
            throw new RuntimeException("Failed to prepare user info query.");
        }
        $userInfoStmt->bind_param("s", $username);
        $userInfoStmt->execute();
        $userInfoResult = $userInfoStmt->get_result();
        if ($userInfoRow = $userInfoResult->fetch_assoc()) {
            $responseData[$username]["lastActive"] = (string)$userInfoRow["last_active"];
        }
        $userInfoStmt->close();

        $subjectStmt = $db->prepare("SELECT subject, attempts, best_score, total_time FROM subject_stats WHERE username = ?");
        if (!$subjectStmt) {
            throw new RuntimeException("Failed to prepare subject stats query.");
        }
        $subjectStmt->bind_param("s", $username);
        $subjectStmt->execute();
        $subjectResult = $subjectStmt->get_result();

        while ($subjectRow = $subjectResult->fetch_assoc()) {
            $subject = $subjectRow["subject"];
            $attempts = (int)$subjectRow["attempts"];
            $totalTime = (int)$subjectRow["total_time"];

            $responseData[$username]["stats"][$subject] = [
                "attempts" => $attempts,
                "bestScore" => (int)$subjectRow["best_score"],
                "totalTime" => $totalTime,
                "avgTime" => $attempts > 0 ? (int)round($totalTime / $attempts) : 0,
                "commonMistakes" => []
            ];
        }
        $subjectStmt->close();

        $mistakeStmt = $db->prepare("SELECT subject, topic, mistake_count FROM topic_mistakes WHERE username = ?");
        if (!$mistakeStmt) {
            throw new RuntimeException("Failed to prepare topic mistakes query.");
        }
        $mistakeStmt->bind_param("s", $username);
        $mistakeStmt->execute();
        $mistakeResult = $mistakeStmt->get_result();

        while ($mistakeRow = $mistakeResult->fetch_assoc()) {
            $subject = $mistakeRow["subject"];
            if (isset($responseData[$username]["stats"][$subject])) {
                $responseData[$username]["stats"][$subject]["commonMistakes"][$mistakeRow["topic"]] = (int)$mistakeRow["mistake_count"];
            }
        }
        $mistakeStmt->close();
    }

    jsonResponse([
        "success" => true,
        "data" => $responseData
    ]);
} catch (Throwable $exception) {
    jsonResponse(["success" => false, "message" => $exception->getMessage()], 500);
}
