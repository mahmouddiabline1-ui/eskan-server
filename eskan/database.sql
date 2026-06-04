-- ========================================
-- Database Schema for Eskan Al Roaya Al Bayda
-- قاعدة بيانات إسكان الرؤيا البيضاء
-- ========================================

-- Create database if not exists
CREATE DATABASE IF NOT EXISTS `u798959603_eskan` 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE `u798959603_eskan`;

-- ========================================
-- Table: properties (العقارات)
-- ========================================
CREATE TABLE IF NOT EXISTS `properties` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL COMMENT 'عنوان العقار',
  `type` varchar(100) NOT NULL COMMENT 'نوع العقار (فيلا، شقة، إلخ)',
  `price` varchar(100) NOT NULL COMMENT 'السعر مع الوحدة',
  `priceValue` decimal(15,2) NOT NULL COMMENT 'قيمة السعر الرقمية',
  `area` varchar(50) DEFAULT NULL COMMENT 'المساحة',
  `rooms` int(11) DEFAULT NULL COMMENT 'عدد الغرف',
  `bathrooms` int(11) DEFAULT NULL COMMENT 'عدد الحمامات',
  `location` varchar(100) DEFAULT NULL COMMENT 'المدينة',
  `neighborhood` varchar(100) DEFAULT NULL COMMENT 'الحي',
  `description` text DEFAULT NULL COMMENT 'الوصف',
  `features` json DEFAULT NULL COMMENT 'المميزات (مصفوفة)',
  `images` json DEFAULT NULL COMMENT 'الصور (مصفوفة)',
  `mainImage` varchar(500) DEFAULT NULL COMMENT 'الصورة الرئيسية',
  `status` varchar(50) NOT NULL COMMENT 'الحالة (للبيع، للإيجار، مباع)',
  `featured` tinyint(1) DEFAULT 0 COMMENT 'مميز (0 أو 1)',
  `yearBuilt` int(11) DEFAULT NULL COMMENT 'سنة البناء',
  `parking` int(11) DEFAULT NULL COMMENT 'عدد مواقف السيارات',
  `floor` int(11) DEFAULT NULL COMMENT 'الطابق',
  `furnished` tinyint(1) DEFAULT 0 COMMENT 'مفروش (0 أو 1)',
  `view` varchar(100) DEFAULT NULL COMMENT 'الإطلالة',
  `coordinates` json DEFAULT NULL COMMENT 'الإحداثيات (lat, lng)',
  `clientId` varchar(50) DEFAULT NULL COMMENT 'معرف العميل',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'تاريخ الإنشاء',
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'تاريخ التحديث',
  PRIMARY KEY (`id`),
  KEY `idx_status` (`status`),
  KEY `idx_type` (`type`),
  KEY `idx_featured` (`featured`),
  KEY `idx_clientId` (`clientId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='جدول العقارات';

-- ========================================
-- Table: clients (العملاء)
-- ========================================
CREATE TABLE IF NOT EXISTS `clients` (
  `id` varchar(50) NOT NULL COMMENT 'معرف العميل',
  `name` varchar(255) NOT NULL COMMENT 'اسم العميل/الشركة',
  `email` varchar(255) NOT NULL COMMENT 'البريد الإلكتروني',
  `password` varchar(255) NOT NULL COMMENT 'كلمة المرور (مشفرة)',
  `phone` varchar(50) DEFAULT NULL COMMENT 'رقم الهاتف',
  `joinDate` date DEFAULT NULL COMMENT 'تاريخ الانضمام',
  `status` varchar(50) DEFAULT 'active' COMMENT 'الحالة',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='جدول العملاء';

-- ========================================
-- Table: projects (المشاريع)
-- ========================================
CREATE TABLE IF NOT EXISTS `projects` (
  `id` varchar(50) NOT NULL COMMENT 'معرف المشروع',
  `name` varchar(255) NOT NULL COMMENT 'اسم المشروع',
  `clientId` varchar(50) DEFAULT NULL COMMENT 'معرف العميل',
  `status` varchar(100) DEFAULT NULL COMMENT 'الحالة',
  `progress` int(11) DEFAULT 0 COMMENT 'نسبة الإنجاز (0-100)',
  `startDate` date DEFAULT NULL COMMENT 'تاريخ البدء',
  `expectedEndDate` date DEFAULT NULL COMMENT 'تاريخ الانتهاء المتوقع',
  `description` text DEFAULT NULL COMMENT 'الوصف',
  `location` varchar(255) DEFAULT NULL COMMENT 'الموقع',
  `budget` varchar(100) DEFAULT NULL COMMENT 'الميزانية',
  `type` varchar(100) DEFAULT NULL COMMENT 'نوع المشروع',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_clientId` (`clientId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='جدول المشاريع';

-- ========================================
-- Insert Sample Data (بيانات تجريبية)
-- ========================================

-- Insert Clients
INSERT INTO `clients` (`id`, `name`, `email`, `password`, `phone`, `joinDate`, `status`) VALUES
('client_1', 'شركة الأمل العقارية', 'info@al-amal.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+966501234567', '2024-01-15', 'active'),
('client_2', 'مجموعة النخيل للاستثمار', 'contact@al-nakheel.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+966507654321', '2024-02-20', 'active'),
('client_3', 'مؤسسة البناء المتقدم', 'admin@advanced-building.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+966509876543', '2024-03-10', 'active');

-- Insert Sample Properties (مطابقة لـ property-list.html)
INSERT INTO `properties` (
    `title`, `type`, `price`, `priceValue`, `area`, `rooms`, `bathrooms`, 
    `location`, `neighborhood`, `description`, `features`, `images`, `mainImage`, 
    `status`, `featured`, `yearBuilt`, `parking`, `floor`, `furnished`, `view`, 
    `coordinates`, `clientId`
) VALUES
(
    'فيلا فاخرة في حي الروضة',
    'فيلا',
    '2,500,000 ريال',
    2500000.00,
    '320 م²',
    4,
    3,
    'جدة',
    'الروضة',
    'فيلا فاخرة بتصميم عصري في حي الروضة الراقي. تتميز بمساحات واسعة وإطلالة بانورامية رائعة. تشطيبات فاخرة ومرافق حديثة.',
    '["مسبح خاص", "حديقة واسعة", "مجلس رجال", "مجلس نساء", "غرفة خادمة", "مطبخ مجهز", "نظام أمني", "تكييف مركزي"]',
    '["img/property-1.jpg"]',
    'img/property-1.jpg',
    'للبيع',
    1,
    2023,
    2,
    1,
    1,
    'بحرية',
    NULL,
    'client_1'
),
(
    'شقة راقية في حي الصفا',
    'شقة',
    '80,000 ريال/سنوياً',
    80000.00,
    '150 م²',
    3,
    2,
    'جدة',
    'الصفا',
    'شقة راقية بتصميم عصري في برج سكني فاخر بحي الصفا. تتميز بإطلالة مميزة ومساحات مريحة.',
    '["إطلالة مميزة", "مطبخ مجهز", "شرفة واسعة", "أمن وحراسة", "موقف مغطى"]',
    '["img/property-2.jpg"]',
    'img/property-2.jpg',
    'للإيجار',
    1,
    2022,
    1,
    5,
    0,
    'مدينة',
    NULL,
    'client_1'
),
(
    'أرض سكنية في حي الزهراء',
    'أرض',
    '1,800,000 ريال',
    1800000.00,
    '600 م²',
    NULL,
    NULL,
    'جدة',
    'الزهراء',
    'أرض سكنية في موقع استراتيجي بحي الزهراء. مناسبة للبناء السكني.',
    '["موقع ممتاز", "قريبة من الخدمات", "شوارع معبدة"]',
    '["img/property-3.jpg"]',
    'img/property-3.jpg',
    'للبيع',
    1,
    NULL,
    NULL,
    NULL,
    0,
    NULL,
    NULL,
    'client_2'
),
(
    'شقة دوبلكس في حي النزهة',
    'دوبلكس',
    '1,200,000 ريال',
    1200000.00,
    '180 م²',
    3,
    2,
    'جدة',
    'النزهة',
    'شقة دوبلكس فاخرة بتصميم عصري في حي النزهة الراقي. مساحات واسعة وتوزيع مثالي.',
    '["طابقين", "مدخل خاص", "مطبخ مجهز", "غرفة غسيل", "تكييف مركزي"]',
    '["img/property-4.jpg"]',
    'img/property-4.jpg',
    'للبيع',
    1,
    2023,
    1,
    NULL,
    0,
    'حديقة',
    NULL,
    'client_2'
),
(
    'فيلا عائلية في حي الرحاب',
    'فيلا',
    '120,000 ريال/سنوياً',
    120000.00,
    '280 م²',
    5,
    4,
    'جدة',
    'الرحاب',
    'فيلا عائلية واسعة في حي الرحاب الهادئ. مناسبة للعائلات الكبيرة.',
    '["حديقة كبيرة", "مسبح", "مجلس رجال", "مطبخ مجهز", "موقف 3 سيارات"]',
    '["img/property-5.jpg"]',
    'img/property-5.jpg',
    'للإيجار',
    1,
    2021,
    3,
    1,
    1,
    'حديقة',
    NULL,
    'client_3'
),
(
    'شقة استوديو في حي السلامة',
    'استوديو',
    '45,000 ريال/سنوياً',
    45000.00,
    '80 م²',
    1,
    1,
    'جدة',
    'السلامة',
    'شقة استوديو مريحة في حي السلامة الحيوي. مناسبة للأفراد أو الأزواج الجدد.',
    '["مفروشة بالكامل", "مطبخ مجهز", "موقف سيارة", "أمن وحراسة"]',
    '["img/property-6.jpg"]',
    'img/property-6.jpg',
    'للإيجار',
    0,
    2020,
    1,
    3,
    1,
    NULL,
    NULL,
    'client_3'
);

-- Insert Projects
INSERT INTO `projects` (
    `id`, `name`, `clientId`, `status`, `progress`, `startDate`, `expectedEndDate`, 
    `description`, `location`, `budget`, `type`
) VALUES
(
    'proj_1',
    'مجمع الأمل السكني',
    'client_1',
    'قيد التنفيذ',
    65,
    '2024-01-20',
    '2024-12-15',
    'مجمع سكني فاخر يتكون من 50 وحدة سكنية متنوعة بين فيلل وشقق',
    'جدة - حي النزهة',
    '50,000,000 ريال',
    'سكني'
),
(
    'proj_2',
    'برج النخيل التجاري',
    'client_1',
    'مكتمل',
    100,
    '2023-06-01',
    '2024-01-30',
    'برج تجاري متعدد الطوابق في قلب المدينة التجارية',
    'جدة - حي البلد',
    '80,000,000 ريال',
    'تجاري'
),
(
    'proj_3',
    'مجمع النخيل السكني',
    'client_2',
    'تخطيط',
    15,
    '2024-04-01',
    '2025-08-30',
    'مجمع سكني متكامل مع مرافق ترفيهية وخدمية',
    'جدة - حي الروضة',
    '120,000,000 ريال',
    'سكني'
);

-- ========================================
-- End of Database Setup
-- ========================================

