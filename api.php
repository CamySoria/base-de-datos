<?php
// api.php
// API simple para manejar el CRUD de empleados (JSON)

header('Content-Type: application/json; charset=utf-8');
require_once 'db/conexion.php';

$metodo = $_SERVER['REQUEST_METHOD'];
$id = isset($_GET['id']) ? (int) $_GET['id'] : null;

switch ($metodo) {

    case 'GET':
        if ($id) {
            obtenerEmpleado($pdo, $id);
        } else {
            listarEmpleados($pdo);
        }
        break;

    case 'POST':
        crearEmpleado($pdo);
        break;

    case 'PUT':
        actualizarEmpleado($pdo, $id);
        break;

    case 'DELETE':
        eliminarEmpleado($pdo, $id);
        break;

    default:
        http_response_code(405);
        echo json_encode(['error' => 'Método no permitido']);
}

// ---------- Funciones ----------

function listarEmpleados($pdo) {
    $stmt = $pdo->query("SELECT * FROM empleados ORDER BY id_empleado DESC");
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
}

function obtenerEmpleado($pdo, $id) {
    $stmt = $pdo->prepare("SELECT * FROM empleados WHERE id_empleado = ?");
    $stmt->execute([$id]);
    $empleado = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$empleado) {
        http_response_code(404);
        echo json_encode(['error' => 'Empleado no encontrado']);
        return;
    }
    echo json_encode($empleado);
}

function crearEmpleado($pdo) {
    $datos = obtenerDatosBody();

    $sql = "INSERT INTO empleados (
                numero_empleado, nombre, apellido_paterno, apellido_materno, sexo,
                fecha_nacimiento, curp, rfc, domicilio, telefono, correo_electronico,
                puesto, area, fecha_ingreso, tipo_contrato, estatus, observaciones
            ) VALUES (
                :numero_empleado, :nombre, :apellido_paterno, :apellido_materno, :sexo,
                :fecha_nacimiento, :curp, :rfc, :domicilio, :telefono, :correo_electronico,
                :puesto, :area, :fecha_ingreso, :tipo_contrato, :estatus, :observaciones
            )";

    $stmt = $pdo->prepare($sql);
    $stmt->execute(prepararParametros($datos));

    echo json_encode(['id_empleado' => $pdo->lastInsertId()]);
}

function actualizarEmpleado($pdo, $id) {
    if (!$id) {
        http_response_code(400);
        echo json_encode(['error' => 'ID no proporcionado']);
        return;
    }

    $datos = obtenerDatosBody();

    $sql = "UPDATE empleados SET
                numero_empleado = :numero_empleado,
                nombre = :nombre,
                apellido_paterno = :apellido_paterno,
                apellido_materno = :apellido_materno,
                sexo = :sexo,
                fecha_nacimiento = :fecha_nacimiento,
                curp = :curp,
                rfc = :rfc,
                domicilio = :domicilio,
                telefono = :telefono,
                correo_electronico = :correo_electronico,
                puesto = :puesto,
                area = :area,
                fecha_ingreso = :fecha_ingreso,
                tipo_contrato = :tipo_contrato,
                estatus = :estatus,
                observaciones = :observaciones
            WHERE id_empleado = :id";

    $params = prepararParametros($datos);
    $params[':id'] = $id;

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);

    echo json_encode(['updated' => $stmt->rowCount()]);
}

function eliminarEmpleado($pdo, $id) {
    if (!$id) {
        http_response_code(400);
        echo json_encode(['error' => 'ID no proporcionado']);
        return;
    }

    $stmt = $pdo->prepare("DELETE FROM empleados WHERE id_empleado = ?");
    $stmt->execute([$id]);

    echo json_encode(['deleted' => $stmt->rowCount()]);
}

// ---------- Auxiliares ----------

function obtenerDatosBody() {
    $input = json_decode(file_get_contents('php://input'), true);
    return $input ?? [];
}

function prepararParametros($datos) {
    $campos = [
        'numero_empleado', 'nombre', 'apellido_paterno', 'apellido_materno', 'sexo',
        'fecha_nacimiento', 'curp', 'rfc', 'domicilio', 'telefono', 'correo_electronico',
        'puesto', 'area', 'fecha_ingreso', 'tipo_contrato', 'estatus', 'observaciones'
    ];

    $params = [];
    foreach ($campos as $campo) {
        $valor = $datos[$campo] ?? '';
        // Convertir fechas vacías a NULL para evitar errores en columnas DATE
        if (($campo === 'fecha_nacimiento' || $campo === 'fecha_ingreso') && $valor === '') {
            $valor = null;
        }
        $params[":$campo"] = $valor;
    }
    return $params;
}
