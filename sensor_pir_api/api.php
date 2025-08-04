<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$servername = "localhost";
$username = "root"; // Cambia si tienes un usuario diferente
$password = ""; // Cambia si tienes una contraseña
$dbname = "sensor_pir";

// Crear conexión
$conn = new mysqli($servername, $username, $password, $dbname);

// Verificar conexión
if ($conn->connect_error) {
    die(json_encode(["error" => "Conexión fallida: " . $conn->connect_error]));
}

// Consulta para obtener todos los datos
$sql = "SELECT * FROM detecciones ORDER BY created_at";
$result = $conn->query($sql);

$detections = [];
if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $detections[] = $row;
    }
}

// Calcular estadísticas optimizadas para big data
$values = array_column($detections, 'value');
$count = count($values);

// Media
$mean = $count > 0 ? array_sum($values) / $count : 0;

// Mediana (procesamiento eficiente para grandes volúmenes)
sort($values);
$middle = floor($count / 2);
$median = $count > 0 ? ($count % 2 == 0 ? ($values[$middle - 1] + $values[$middle]) / 2 : $values[$middle]) : 0;

// Desviación estándar (usando fórmula de muestra)
$stddev = 0;
if ($count > 1) {
    $squaredDiffSum = 0;
    foreach ($values as $value) {
        $squaredDiffSum += pow($value - $mean, 2);
    }
    $stddev = sqrt($squaredDiffSum / ($count - 1));
}

// Predicción (promedio móvil de todos los datos)
$prediction = $count > 0 ? array_sum($values) / $count : 0; // Usamos la media como predicción base para big data

// Respuesta JSON
echo json_encode([
    "detections" => $detections,
    "stats" => [
        "mean" => round($mean, 2),
        "median" => round($median, 2),
        "stddev" => round($stddev, 2),
        "prediction" => round($prediction, 2)
    ]
]);

$conn->close();
?>