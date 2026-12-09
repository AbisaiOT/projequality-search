<?php
header('Content-Type: application/json');
echo json_encode([
    'status' => 'ok',
    'product' => 'ProjeQuality Search',
    'version' => '1.0.0 RC1'
]);
