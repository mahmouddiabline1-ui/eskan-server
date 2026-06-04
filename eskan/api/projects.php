<?php
/**
 * Projects API
 * API للمشاريع - إضافة، تعديل، حذف، عرض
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
            getProject($db, $_GET['id']);
        } else {
            getProjects($db);
        }
        break;
        
    case 'POST':
        createProject($db);
        break;
        
    case 'PUT':
        updateProject($db);
        break;
        
    case 'DELETE':
        deleteProject($db);
        break;
        
    default:
        sendError('Method not allowed', 405);
}

function getProjects($db) {
    try {
        $clientId = isset($_GET['clientId']) ? $_GET['clientId'] : null;
        
        $query = "SELECT * FROM projects WHERE 1=1";
        $params = [];
        
        if ($clientId) {
            $query .= " AND clientId = :clientId";
            $params[':clientId'] = $clientId;
        }
        
        $query .= " ORDER BY startDate DESC";
        
        $stmt = $db->prepare($query);
        $stmt->execute($params);
        
        $projects = $stmt->fetchAll();
        
        // Convert progress to int
        foreach ($projects as &$project) {
            $project['progress'] = (int)$project['progress'];
        }
        
        sendSuccess('تم جلب المشاريع بنجاح', $projects);
    } catch (Exception $e) {
        sendError('خطأ في جلب المشاريع: ' . $e->getMessage(), 500);
    }
}

function getProject($db, $id) {
    try {
        $query = "SELECT * FROM projects WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id);
        $stmt->execute();
        
        $project = $stmt->fetch();
        
        if (!$project) {
            sendError('المشروع غير موجود', 404);
        }
        
        $project['progress'] = (int)$project['progress'];
        
        sendSuccess('تم جلب المشروع بنجاح', $project);
    } catch (Exception $e) {
        sendError('خطأ في جلب المشروع: ' . $e->getMessage(), 500);
    }
}

function createProject($db) {
    try {
        $data = json_decode(file_get_contents('php://input'), true);
        
        $required = ['id', 'name'];
        foreach ($required as $field) {
            if (!isset($data[$field]) || empty($data[$field])) {
                sendError("الحقل $field مطلوب", 400);
            }
        }
        
        $query = "INSERT INTO projects (id, name, clientId, status, progress, startDate, expectedEndDate, description, location, budget, type) 
                  VALUES (:id, :name, :clientId, :status, :progress, :startDate, :expectedEndDate, :description, :location, :budget, :type)";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $data['id']);
        $stmt->bindParam(':name', $data['name']);
        $stmt->bindParam(':clientId', $data['clientId'] ?? null);
        $stmt->bindParam(':status', $data['status'] ?? null);
        $stmt->bindParam(':progress', $data['progress'] ?? 0, PDO::PARAM_INT);
        $stmt->bindParam(':startDate', $data['startDate'] ?? null);
        $stmt->bindParam(':expectedEndDate', $data['expectedEndDate'] ?? null);
        $stmt->bindParam(':description', $data['description'] ?? null);
        $stmt->bindParam(':location', $data['location'] ?? null);
        $stmt->bindParam(':budget', $data['budget'] ?? null);
        $stmt->bindParam(':type', $data['type'] ?? null);
        
        if ($stmt->execute()) {
            sendSuccess('تم إضافة المشروع بنجاح', ['id' => $data['id']], 201);
        } else {
            sendError('فشل في إضافة المشروع', 500);
        }
    } catch (Exception $e) {
        sendError('خطأ في إضافة المشروع: ' . $e->getMessage(), 500);
    }
}

function updateProject($db) {
    try {
        $data = json_decode(file_get_contents('php://input'), true);
        
        if (!isset($data['id'])) {
            sendError('معرف المشروع مطلوب', 400);
        }
        
        $id = $data['id'];
        unset($data['id']);
        
        $fields = [];
        $params = [':id' => $id];
        
        foreach ($data as $key => $value) {
            $fields[] = "$key = :$key";
            $params[":$key"] = $value;
        }
        
        if (empty($fields)) {
            sendError('لا توجد بيانات للتحديث', 400);
        }
        
        $query = "UPDATE projects SET " . implode(', ', $fields) . " WHERE id = :id";
        $stmt = $db->prepare($query);
        
        if ($stmt->execute($params)) {
            sendSuccess('تم تحديث المشروع بنجاح');
        } else {
            sendError('فشل في تحديث المشروع', 500);
        }
    } catch (Exception $e) {
        sendError('خطأ في تحديث المشروع: ' . $e->getMessage(), 500);
    }
}

function deleteProject($db) {
    try {
        $id = isset($_GET['id']) ? $_GET['id'] : null;
        
        if (!$id) {
            sendError('معرف المشروع مطلوب', 400);
        }
        
        $query = "DELETE FROM projects WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id);
        
        if ($stmt->execute()) {
            if ($stmt->rowCount() > 0) {
                sendSuccess('تم حذف المشروع بنجاح');
            } else {
                sendError('المشروع غير موجود', 404);
            }
        } else {
            sendError('فشل في حذف المشروع', 500);
        }
    } catch (Exception $e) {
        sendError('خطأ في حذف المشروع: ' . $e->getMessage(), 500);
    }
}
?>




