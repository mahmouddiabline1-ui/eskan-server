<?php
/**
 * Statistics API
 * API للإحصائيات
 */

require_once '../config.php';

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendError('Method not allowed', 405);
}

$database = new Database();
$db = $database->getConnection();

try {
    // Total properties
    $stmt = $db->query("SELECT COUNT(*) as total FROM properties");
    $total = $stmt->fetch()['total'];
    
    // Properties for sale
    $stmt = $db->query("SELECT COUNT(*) as count FROM properties WHERE status = 'للبيع'");
    $forSale = $stmt->fetch()['count'];
    
    // Properties for rent
    $stmt = $db->query("SELECT COUNT(*) as count FROM properties WHERE status = 'للإيجار'");
    $forRent = $stmt->fetch()['count'];
    
    // Featured properties
    $stmt = $db->query("SELECT COUNT(*) as count FROM properties WHERE featured = 1");
    $featured = $stmt->fetch()['count'];
    
    // Properties by type
    $stmt = $db->query("SELECT type, COUNT(*) as count FROM properties GROUP BY type");
    $byType = $stmt->fetchAll();
    
    sendSuccess('تم جلب الإحصائيات بنجاح', [
        'total' => (int)$total,
        'forSale' => (int)$forSale,
        'forRent' => (int)$forRent,
        'featured' => (int)$featured,
        'byType' => $byType
    ]);
    
} catch (Exception $e) {
    sendError('خطأ في جلب الإحصائيات: ' . $e->getMessage(), 500);
}
?>



