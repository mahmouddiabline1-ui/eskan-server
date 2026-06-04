<?php
/**
 * Clients API
 * API للعملاء - إضافة، تعديل، حذف، عرض
 */

require_once '../config.php';

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$database = new Database();
$db = $database->getConnection();

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        if (isset($_GET['id'])) {
            getClient($db, $_GET['id']);
        } else {
            getClients($db);
        }
        break;
        
    case 'POST':
        createClient($db);
        break;
        
    case 'PUT':
        updateClient($db);
        break;
        
    case 'DELETE':
        deleteClient($db);
        break;
        
    default:
        sendError('Method not allowed', 405);
}

function getClients($db) {
    try {
        $query = "SELECT * FROM clients ORDER BY joinDate DESC";
        $stmt = $db->query($query);
        $clients = $stmt->fetchAll();
        
        sendSuccess('تم جلب العملاء بنجاح', $clients);
    } catch (Exception $e) {
        sendError('خطأ في جلب العملاء: ' . $e->getMessage(), 500);
    }
}

function getClient($db, $id) {
    try {
        $query = "SELECT * FROM clients WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id);
        $stmt->execute();
        
        $client = $stmt->fetch();
        
        if (!$client) {
            sendError('العميل غير موجود', 404);
        }
        
        sendSuccess('تم جلب العميل بنجاح', $client);
    } catch (Exception $e) {
        sendError('خطأ في جلب العميل: ' . $e->getMessage(), 500);
    }
}

function createClient($db) {
    try {
        $data = json_decode(file_get_contents('php://input'), true);
        
        $required = ['id', 'name', 'email', 'password'];
        foreach ($required as $field) {
            if (!isset($data[$field]) || empty($data[$field])) {
                sendError("الحقل $field مطلوب", 400);
            }
        }
        
        $query = "INSERT INTO clients (id, name, email, password, phone, joinDate, status) 
                  VALUES (:id, :name, :email, :password, :phone, :joinDate, :status)";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $data['id']);
        $stmt->bindParam(':name', $data['name']);
        $stmt->bindParam(':email', $data['email']);
        $stmt->bindParam(':password', password_hash($data['password'], PASSWORD_DEFAULT));
        $stmt->bindParam(':phone', $data['phone'] ?? null);
        $stmt->bindParam(':joinDate', $data['joinDate'] ?? date('Y-m-d'));
        $stmt->bindParam(':status', $data['status'] ?? 'active');
        
        if ($stmt->execute()) {
            sendSuccess('تم إضافة العميل بنجاح', ['id' => $data['id']], 201);
        } else {
            sendError('فشل في إضافة العميل', 500);
        }
    } catch (Exception $e) {
        sendError('خطأ في إضافة العميل: ' . $e->getMessage(), 500);
    }
}

function updateClient($db) {
    try {
        $data = json_decode(file_get_contents('php://input'), true);
        
        if (!isset($data['id'])) {
            sendError('معرف العميل مطلوب', 400);
        }
        
        $id = $data['id'];
        unset($data['id']);
        
        $fields = [];
        $params = [':id' => $id];
        
        foreach ($data as $key => $value) {
            if ($key === 'password') {
                $fields[] = "$key = :$key";
                $params[":$key"] = password_hash($value, PASSWORD_DEFAULT);
            } else {
                $fields[] = "$key = :$key";
                $params[":$key"] = $value;
            }
        }
        
        if (empty($fields)) {
            sendError('لا توجد بيانات للتحديث', 400);
        }
        
        $query = "UPDATE clients SET " . implode(', ', $fields) . " WHERE id = :id";
        $stmt = $db->prepare($query);
        
        if ($stmt->execute($params)) {
            sendSuccess('تم تحديث العميل بنجاح');
        } else {
            sendError('فشل في تحديث العميل', 500);
        }
    } catch (Exception $e) {
        sendError('خطأ في تحديث العميل: ' . $e->getMessage(), 500);
    }
}

function deleteClient($db) {
    try {
        $id = isset($_GET['id']) ? $_GET['id'] : null;
        
        if (!$id) {
            sendError('معرف العميل مطلوب', 400);
        }
        
        $query = "DELETE FROM clients WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id);
        
        if ($stmt->execute()) {
            if ($stmt->rowCount() > 0) {
                sendSuccess('تم حذف العميل بنجاح');
            } else {
                sendError('العميل غير موجود', 404);
            }
        } else {
            sendError('فشل في حذف العميل', 500);
        }
    } catch (Exception $e) {
        sendError('خطأ في حذف العميل: ' . $e->getMessage(), 500);
    }
}
?>



