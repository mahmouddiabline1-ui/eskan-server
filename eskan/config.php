<?php
/**
 * Database Configuration
 * قاعد بيانات إعدادات الاتصال
 */

// Database credentials - إعدادات Hostinger
define('DB_HOST', 'localhost');
define('DB_USER', 'u798959603_linetocall'); // اسم المستخدم MySQL
define('DB_PASS', 'Dd1122**'); // كلمة المرور MySQL
define('DB_NAME', 'u798959603_eskan'); // اسم قاعدة البيانات MySQL

// Timezone
date_default_timezone_set('Asia/Riyadh');

// Character encoding
header('Content-Type: application/json; charset=utf-8');

/**
 * Database Connection
 */
class Database {
    private $host = DB_HOST;
    private $db_name = DB_NAME;
    private $username = DB_USER;
    private $password = DB_PASS;
    public $conn;

    public function getConnection() {
        $this->conn = null;

        try {
            $this->conn = new PDO(
                "mysql:host=" . $this->host . ";dbname=" . $this->db_name . ";charset=utf8mb4",
                $this->username,
                $this->password,
                array(
                    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    PDO::ATTR_EMULATE_PREPARES => false
                )
            );
        } catch(PDOException $exception) {
            echo json_encode([
                "success" => false,
                "message" => "خطأ في الاتصال بقاعدة البيانات: " . $exception->getMessage()
            ]);
            exit();
        }

        return $this->conn;
    }
}

/**
 * Response Helper Functions
 */
function sendResponse($success, $message, $data = null, $statusCode = 200) {
    http_response_code($statusCode);
    $response = [
        "success" => $success,
        "message" => $message
    ];
    
    if ($data !== null) {
        $response["data"] = $data;
    }
    
    echo json_encode($response, JSON_UNESCAPED_UNICODE);
    exit();
}

function sendError($message, $statusCode = 400) {
    sendResponse(false, $message, null, $statusCode);
}

function sendSuccess($message, $data = null) {
    sendResponse(true, $message, $data);
}
?>

