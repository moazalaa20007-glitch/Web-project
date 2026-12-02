<?php

header('Content-Type: application/json; charset=utf-8');

$file = __DIR__ . '/expenses.json';

$categories = ['Food', 'Transport', 'Study', 'Other'];

// GET: Load Expenses

if ($_SERVER['REQUEST_METHOD'] === 'GET') {

    if (!file_exists($file)) {
        echo '[]';
        exit;
    }

    $data = json_decode(file_get_contents($file), true);

    echo json_encode(is_array($data) ? $data : []);

    exit;
}

// POST: Save Expenses

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $input = json_decode(file_get_contents('php://input'), true);

    if (!is_array($input)) {

        http_response_code(400);

        echo json_encode(['error' => 'Invalid data']);

        exit;
    }

    $clean = [];

    foreach ($input as $item) {

        if (
            !is_array($item) ||
            !isset($item['name'], $item['amount'], $item['category'])
        ) {
            continue;
        }

        $name = trim((string)$item['name']);

        $amount = $item['amount'];

        if (
            $name === '' ||
            !is_numeric($amount) ||
            (float)$amount <= 0
        ) {
            continue;
        }

        if (!in_array($item['category'], $categories, true)) {
            continue;
        }

        $clean[] = [

            'name' => mb_substr($name, 0, 100),

            'amount' => (float)$amount,

            'category' => $item['category']

        ];

    }

    $ok = file_put_contents(
        $file,
        json_encode($clean),
        LOCK_EX
    );

    if ($ok === false) {

        http_response_code(500);

        echo json_encode(['error' => 'Could not save data']);

        exit;
    }

    echo json_encode(['ok' => true]);

    exit;
}

// Invalid Method

http_response_code(405);

echo json_encode(['error' => 'Method not allowed']);

?>
