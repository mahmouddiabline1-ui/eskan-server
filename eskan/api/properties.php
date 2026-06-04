<?php
/**
 * Properties API
 * API للعقارات - إضافة، تعديل، حذف، عرض
 */

require_once '../config.php';

// Allow CORS - للسماح بالطلبات من الموقع
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$database = new Database();
$db = $database->getConnection();

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        // Get all properties or single property
        if (isset($_GET['id'])) {
            getProperty($db, $_GET['id']);
        } else {
            getProperties($db);
        }
        break;
        
    case 'POST':
        createProperty($db);
        break;
        
    case 'PUT':
        updateProperty($db);
        break;
        
    case 'DELETE':
        deleteProperty($db);
        break;
        
    default:
        sendError('Method not allowed', 405);
}

/**
 * Get all properties
 */
function getProperties($db) {
    try {
        $status = isset($_GET['status']) ? $_GET['status'] : null;
        $type = isset($_GET['type']) ? $_GET['type'] : null;
        $featured = isset($_GET['featured']) ? $_GET['featured'] : null;
        
        $query = "SELECT * FROM properties WHERE 1=1";
        $params = [];
        
        if ($status && $status !== 'all') {
            $query .= " AND status = :status";
            $params[':status'] = $status;
        }
        
        if ($type) {
            $query .= " AND type = :type";
            $params[':type'] = $type;
        }
        
        if ($featured !== null) {
            $query .= " AND featured = :featured";
            $params[':featured'] = $featured === 'true' ? 1 : 0;
        }
        
        $query .= " ORDER BY id DESC";
        
        $stmt = $db->prepare($query);
        $stmt->execute($params);
        
        $properties = $stmt->fetchAll();
        
        // Convert JSON fields
        foreach ($properties as &$property) {
            $property['images'] = json_decode($property['images'], true) ?: [];
            $property['features'] = json_decode($property['features'], true) ?: [];
            $property['coordinates'] = json_decode($property['coordinates'], true);
            $property['featured'] = (bool)$property['featured'];
            $property['furnished'] = (bool)$property['furnished'];
            $property['rooms'] = (int)$property['rooms'];
            $property['bathrooms'] = (int)$property['bathrooms'];
            $property['parking'] = (int)$property['parking'];
            $property['priceValue'] = (float)$property['priceValue'];
        }
        
        sendSuccess('تم جلب العقارات بنجاح', $properties);
        
    } catch (Exception $e) {
        sendError('خطأ في جلب العقارات: ' . $e->getMessage(), 500);
    }
}

/**
 * Get single property
 */
function getProperty($db, $id) {
    try {
        $query = "SELECT * FROM properties WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id, PDO::PARAM_INT);
        $stmt->execute();
        
        $property = $stmt->fetch();
        
        if (!$property) {
            sendError('العقار غير موجود', 404);
        }
        
        // Convert JSON fields
        $property['images'] = json_decode($property['images'], true) ?: [];
        $property['features'] = json_decode($property['features'], true) ?: [];
        $property['coordinates'] = json_decode($property['coordinates'], true);
        $property['featured'] = (bool)$property['featured'];
        $property['furnished'] = (bool)$property['furnished'];
        $property['rooms'] = (int)$property['rooms'];
        $property['bathrooms'] = (int)$property['bathrooms'];
        $property['parking'] = (int)$property['parking'];
        $property['priceValue'] = (float)$property['priceValue'];
        
        sendSuccess('تم جلب العقار بنجاح', $property);
        
    } catch (Exception $e) {
        sendError('خطأ في جلب العقار: ' . $e->getMessage(), 500);
    }
}

/**
 * Create new property
 */
function createProperty($db) {
    try {
        $data = json_decode(file_get_contents('php://input'), true);
        
        // Validate required fields
        $required = ['title', 'type', 'price', 'priceValue', 'status'];
        foreach ($required as $field) {
            if (!isset($data[$field]) || empty($data[$field])) {
                sendError("الحقل $field مطلوب", 400);
            }
        }
        
        $query = "INSERT INTO properties (
            title, type, price, priceValue, area, rooms, bathrooms, location, 
            neighborhood, description, features, images, mainImage, status, 
            featured, yearBuilt, parking, floor, furnished, view, coordinates, clientId
        ) VALUES (
            :title, :type, :price, :priceValue, :area, :rooms, :bathrooms, 
            :location, :neighborhood, :description, :features, :images, :mainImage, 
            :status, :featured, :yearBuilt, :parking, :floor, :furnished, :view, 
            :coordinates, :clientId
        )";
        
        $stmt = $db->prepare($query);
        
        $stmt->bindParam(':title', $data['title']);
        $stmt->bindParam(':type', $data['type']);
        $stmt->bindParam(':price', $data['price']);
        $stmt->bindParam(':priceValue', $data['priceValue'], PDO::PARAM_STR);
        $stmt->bindParam(':area', $data['area'] ?? null);
        $stmt->bindParam(':rooms', $data['rooms'] ?? null, PDO::PARAM_INT);
        $stmt->bindParam(':bathrooms', $data['bathrooms'] ?? null, PDO::PARAM_INT);
        $stmt->bindParam(':location', $data['location'] ?? null);
        $stmt->bindParam(':neighborhood', $data['neighborhood'] ?? null);
        $stmt->bindParam(':description', $data['description'] ?? null);
        $stmt->bindParam(':features', json_encode($data['features'] ?? [], JSON_UNESCAPED_UNICODE));
        $stmt->bindParam(':images', json_encode($data['images'] ?? [], JSON_UNESCAPED_UNICODE));
        $stmt->bindParam(':mainImage', $data['mainImage'] ?? null);
        $stmt->bindParam(':status', $data['status']);
        $stmt->bindParam(':featured', $data['featured'] ?? false, PDO::PARAM_BOOL);
        $stmt->bindParam(':yearBuilt', $data['yearBuilt'] ?? null, PDO::PARAM_INT);
        $stmt->bindParam(':parking', $data['parking'] ?? null, PDO::PARAM_INT);
        $stmt->bindParam(':floor', $data['floor'] ?? null, PDO::PARAM_INT);
        $stmt->bindParam(':furnished', $data['furnished'] ?? false, PDO::PARAM_BOOL);
        $stmt->bindParam(':view', $data['view'] ?? null);
        $stmt->bindParam(':coordinates', json_encode($data['coordinates'] ?? null, JSON_UNESCAPED_UNICODE));
        $stmt->bindParam(':clientId', $data['clientId'] ?? null);
        
        if ($stmt->execute()) {
            $id = $db->lastInsertId();
            sendSuccess('تم إضافة العقار بنجاح', ['id' => $id], 201);
        } else {
            sendError('فشل في إضافة العقار', 500);
        }
        
    } catch (Exception $e) {
        sendError('خطأ في إضافة العقار: ' . $e->getMessage(), 500);
    }
}

/**
 * Update property
 */
function updateProperty($db) {
    try {
        $data = json_decode(file_get_contents('php://input'), true);
        
        if (!isset($data['id'])) {
            sendError('معرف العقار مطلوب', 400);
        }
        
        $id = $data['id'];
        unset($data['id']);
        
        $fields = [];
        $params = [':id' => $id];
        
        foreach ($data as $key => $value) {
            if (in_array($key, ['features', 'images', 'coordinates'])) {
                $fields[] = "$key = :$key";
                $params[":$key"] = json_encode($value, JSON_UNESCAPED_UNICODE);
            } else {
                $fields[] = "$key = :$key";
                $params[":$key"] = $value;
            }
        }
        
        if (empty($fields)) {
            sendError('لا توجد بيانات للتحديث', 400);
        }
        
        $query = "UPDATE properties SET " . implode(', ', $fields) . " WHERE id = :id";
        $stmt = $db->prepare($query);
        
        if ($stmt->execute($params)) {
            sendSuccess('تم تحديث العقار بنجاح');
        } else {
            sendError('فشل في تحديث العقار', 500);
        }
        
    } catch (Exception $e) {
        sendError('خطأ في تحديث العقار: ' . $e->getMessage(), 500);
    }
}

/**
 * Delete property
 */
function deleteProperty($db) {
    try {
        $id = isset($_GET['id']) ? $_GET['id'] : null;
        
        if (!$id) {
            sendError('معرف العقار مطلوب', 400);
        }
        
        $query = "DELETE FROM properties WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id, PDO::PARAM_INT);
        
        if ($stmt->execute()) {
            if ($stmt->rowCount() > 0) {
                sendSuccess('تم حذف العقار بنجاح');
            } else {
                sendError('العقار غير موجود', 404);
            }
        } else {
            sendError('فشل في حذف العقار', 500);
        }
        
    } catch (Exception $e) {
        sendError('خطأ في حذف العقار: ' . $e->getMessage(), 500);
    }
}
?>



