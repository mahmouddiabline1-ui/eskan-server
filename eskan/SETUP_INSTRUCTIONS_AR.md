# تعليمات إعداد قاعدة البيانات - إسكان الرؤيا البيضاء

## الخطوات السريعة

### 1️⃣ إنشاء قاعدة البيانات في phpMyAdmin

1. سجّل الدخول إلى **Hostinger** → **phpMyAdmin**
2. اضغط **Databases** (قواعد البيانات)
3. أنشئ قاعدة بيانات جديدة
4. اختر الترميز: `utf8mb4_unicode_ci`

### 2️⃣ استيراد ملف SQL

1. في phpMyAdmin، اختر قاعدة البيانات الجديدة
2. اضغط **Import** (استيراد)
3. اختر ملف **`database.sql`**
4. اضغط **Go** (تنفيذ)

### 3️⃣ تعديل إعدادات الاتصال

✅ **تم إعداد إعدادات الاتصال في `config.php`:**
- `DB_USER`: `u798959603_linetocall`
- `DB_NAME`: `u798959603_eskan`
- `DB_PASS`: `Dd1122**`

**ملاحظة:** الإعدادات جاهزة ولا تحتاج لتعديل.

### 4️⃣ رفع الملفات

ارفع جميع الملفات إلى `public_html` مع الحفاظ على الهيكل:

```
public_html/
├── index.html
├── dashboard.html
├── config.php
├── database.sql
├── .htaccess
├── api/
│   ├── properties.php
│   └── statistics.php
└── ...
```

### 5️⃣ اختبار

افتح `dashboard.html` في المتصفح وتحقق من ظهور البيانات.

---

## 🔧 استكشاف الأخطاء

### لا تظهر البيانات؟
- ✅ تحقق من `config.php` (اسم المستخدم وكلمة المرور)
- ✅ تأكد من استيراد `database.sql`
- ✅ افتح Developer Tools (F12) وتحقق من الأخطاء

### خطأ في الاتصال؟
- ✅ تأكد من معلومات قاعدة البيانات
- ✅ تحقق من أن الجداول موجودة (properties, clients, projects)

---

## 📞 API المتاحة

- **جلب العقارات:** `GET /api/properties.php`
- **إحصائيات:** `GET /api/statistics.php`
- **إضافة عقار:** `POST /api/properties.php`
- **تعديل عقار:** `PUT /api/properties.php`
- **حذف عقار:** `DELETE /api/properties.php?id=1`

---

## ⚠️ ملاحظات أمنية

قبل الإنتاج:
- 🔒 غيّر كلمات المرور
- 🔒 أضف نظام تسجيل دخول للداشبورد
- 🔒 استخدم HTTPS

---

**ملفات مهمة:**
- `database.sql` - قاعدة البيانات
- `config.php` - إعدادات الاتصال
- `api/properties.php` - API العقارات
- `README_DATABASE.md` - دليل تفصيلي

