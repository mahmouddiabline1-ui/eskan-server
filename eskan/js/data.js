// ========================================
// Users and Clients Data
// ========================================

const clients = [
    {
        id: 'client_1',
        name: 'شركة الأمل العقارية',
        email: 'info@al-amal.com',
        password: 'client1_pass',
        phone: '+966501234567',
        joinDate: '2024-01-15',
        status: 'active'
    },
    {
        id: 'client_2', 
        name: 'مجموعة النخيل للاستثمار',
        email: 'contact@al-nakheel.com',
        password: 'client2_pass',
        phone: '+966507654321',
        joinDate: '2024-02-20',
        status: 'active'
    },
    {
        id: 'client_3',
        name: 'مؤسسة البناء المتقدم',
        email: 'admin@advanced-building.com',
        password: 'client3_pass',
        phone: '+966509876543',
        joinDate: '2024-03-10',
        status: 'active'
    }
];

const projects = [
    {
        id: 'proj_1',
        name: 'مجمع الأمل السكني',
        clientId: 'client_1',
        status: 'قيد التنفيذ',
        progress: 65,
        startDate: '2024-01-20',
        expectedEndDate: '2024-12-15',
        description: 'مجمع سكني فاخر يتكون من 50 وحدة سكنية متنوعة بين فيلل وشقق',
        location: 'جدة - حي النزهة',
        budget: '50,000,000 ريال',
        type: 'سكني'
    },
    {
        id: 'proj_2',
        name: 'برج النخيل التجاري',
        clientId: 'client_1',
        status: 'مكتمل',
        progress: 100,
        startDate: '2023-06-01',
        expectedEndDate: '2024-01-30',
        description: 'برج تجاري متعدد الطوابق في قلب المدينة التجارية',
        location: 'جدة - حي البلد',
        budget: '80,000,000 ريال',
        type: 'تجاري'
    },
    {
        id: 'proj_3',
        name: 'مجمع النخيل السكني',
        clientId: 'client_2',
        status: 'تخطيط',
        progress: 15,
        startDate: '2024-04-01',
        expectedEndDate: '2025-08-30',
        description: 'مجمع سكني متكامل مع مرافق ترفيهية وخدمية',
        location: 'جدة - حي الروضة',
        budget: '120,000,000 ريال',
        type: 'سكني'
    },
    {
        id: 'proj_4',
        name: 'مشروع البناء المتقدم',
        clientId: 'client_3',
        status: 'متوقف',
        progress: 40,
        startDate: '2024-02-15',
        expectedEndDate: '2024-11-20',
        description: 'مشروع سكني متطور بتقنيات البناء الحديثة',
        location: 'جدة - حي الصفا',
        budget: '75,000,000 ريال',
        type: 'سكني'
    },
    {
        id: 'proj_5',
        name: 'مركز الأمل التجاري',
        clientId: 'client_1',
        status: 'قيد التنفيذ',
        progress: 30,
        startDate: '2024-03-01',
        expectedEndDate: '2025-02-28',
        description: 'مركز تجاري حديث مع مواقف سيارات متعددة الطوابق',
        location: 'جدة - حي الحمراء',
        budget: '60,000,000 ريال',
        type: 'تجاري'
    }
];

// ========================================
// Properties Data
// ========================================

const properties = [
    {
        id: 1,
        title: "فيلا فاخرة في النزهة",
        type: "فيلا",
        price: "2,500,000 ريال",
        priceValue: 2500000,
        area: "450 م²",
        rooms: 5,
        bathrooms: 4,
        location: "جدة",
        neighborhood: "النزهة",
        clientId: "client_1", // شركة الأمل العقارية
        description: "فيلا فاخرة بتصميم عصري في حي النزهة الراقي. تتميز بمساحات واسعة وإطلالة بانورامية رائعة. تشطيبات فاخرة ومرافق حديثة. موقع استراتيجي قريب من جميع الخدمات والمرافق الحيوية.",
        features: [
            "مسبح خاص",
            "حديقة واسعة",
            "مجلس رجال",
            "مجلس نساء",
            "غرفة خادمة",
            "مطبخ مجهز",
            "نظام أمني",
            "تكييف مركزي",
            "موقف سيارات",
            "مصعد"
        ],
        images: [
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
        ],
        mainImage: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
        status: "للبيع",
        featured: true,
        yearBuilt: 2023,
        parking: 3,
        floor: 2,
        furnished: true,
        view: "بحرية",
        coordinates: { lat: 21.5433, lng: 39.1728 }
    },
    {
        id: 2,
        title: "شقة عصرية في الصفا",
        type: "شقة",
        price: "850,000 ريال",
        priceValue: 850000,
        area: "180 م²",
        rooms: 3,
        bathrooms: 2,
        location: "جدة",
        neighborhood: "الصفا",
        clientId: "client_1", // شركة الأمل العقارية
        description: "شقة عصرية بتصميم راقي في برج سكني فاخر بحي الصفا. تتميز بإطلالة مميزة ومساحات مريحة. تشطيبات عالية الجودة ومرافق متكاملة.",
        features: [
            "إطلالة مميزة",
            "مطبخ أمريكي",
            "شرفة واسعة",
            "أمن وحراسة",
            "موقف مغطى",
            "مصعد",
            "صالة رياضية",
            "حمام سباحة مشترك"
        ],
        images: [
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
            "https://images.unsplash.com/photo-1560185007-5f0bb1866cab?w=800"
        ],
        mainImage: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
        status: "للبيع",
        featured: true,
        yearBuilt: 2022,
        parking: 2,
        floor: 8,
        furnished: false,
        view: "مدينة"
    },
    {
        id: 3,
        title: "دوبلكس فاخر في الروضة",
        type: "دوبلكس",
        price: "1,800,000 ريال",
        priceValue: 1800000,
        area: "320 م²",
        rooms: 4,
        bathrooms: 3,
        location: "جدة",
        neighborhood: "الروضة",
        clientId: "client_2", // مجموعة النخيل للاستثمار
        description: "دوبلكس فاخر بتصميم معماري مميز في حي الروضة الراقي. مساحات واسعة وتوزيع مثالي. تشطيبات فاخرة ومرافق حديثة.",
        features: [
            "طابقين",
            "مدخل خاص",
            "حديقة صغيرة",
            "مطبخ مجهز",
            "غرفة غسيل",
            "تكييف مركزي",
            "نظام ذكي",
            "موقف خاص"
        ],
        images: [
            "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800",
            "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800",
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800"
        ],
        mainImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800",
        status: "للبيع",
        featured: true,
        yearBuilt: 2023,
        parking: 2,
        furnished: true,
        view: "حديقة"
    },
    {
        id: 4,
        title: "شقة للإيجار في الحمراء",
        type: "شقة",
        price: "3,500 ريال/شهر",
        priceValue: 3500,
        area: "120 م²",
        rooms: 2,
        bathrooms: 2,
        location: "جدة",
        neighborhood: "الحمراء",
        clientId: "client_2", // مجموعة النخيل للاستثمار
        description: "شقة مريحة للإيجار في موقع متميز بحي الحمراء. قريبة من جميع الخدمات والمرافق. مناسبة للعائلات الصغيرة.",
        features: [
            "مفروشة بالكامل",
            "مطبخ مجهز",
            "موقف سيارة",
            "أمن وحراسة",
            "قريبة من المدارس",
            "قريبة من المراكز التجارية"
        ],
        images: [
            "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800",
            "https://images.unsplash.com/photo-1560448204-444f65e1a0f8?w=800"
        ],
        mainImage: "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800",
        status: "للإيجار",
        featured: false,
        yearBuilt: 2021,
        parking: 1,
        floor: 3,
        furnished: true
    },
    {
        id: 5,
        title: "فيلا مودرن في الكورنيش",
        type: "فيلا",
        price: "3,200,000 ريال",
        priceValue: 3200000,
        area: "500 م²",
        rooms: 6,
        bathrooms: 5,
        location: "جدة",
        neighborhood: "الكورنيش",
        clientId: "client_3", // مؤسسة البناء المتقدم
        description: "فيلا مودرن بتصميم استثنائي على الكورنيش. إطلالة بحرية مباشرة ومساحات فاخرة. تشطيبات راقية ومرافق متكاملة.",
        features: [
            "إطلالة بحرية",
            "مسبح خاص",
            "حديقة كبيرة",
            "مجالس فاخرة",
            "مطبخ إيطالي",
            "غرف خدم",
            "مصعد",
            "نظام ذكي",
            "موقف 4 سيارات",
            "جاكوزي"
        ],
        images: [
            "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800",
            "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800",
            "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800"
        ],
        mainImage: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800",
        status: "للبيع",
        featured: true,
        yearBuilt: 2024,
        parking: 4,
        floor: 2,
        furnished: true,
        view: "بحرية",
        coordinates: { lat: 21.5169, lng: 39.1748 }
    },
    {
        id: 6,
        title: "شقة واسعة في النعيم",
        type: "شقة",
        price: "720,000 ريال",
        priceValue: 720000,
        area: "160 م²",
        rooms: 3,
        bathrooms: 2,
        location: "جدة",
        neighborhood: "النعيم",
        clientId: "client_3", // مؤسسة البناء المتقدم
        description: "شقة واسعة ومريحة في حي النعيم الحيوي. توزيع ممتاز ومساحات عملية. قريبة من جميع الخدمات.",
        features: [
            "مطبخ راكب",
            "صالة واسعة",
            "شرفة",
            "موقف سيارة",
            "مصعد",
            "أمن وحراسة"
        ],
        images: [
            "https://images.unsplash.com/photo-1560185009-5bf9f2849488?w=800",
            "https://images.unsplash.com/photo-1560184897-ae75f418493e?w=800"
        ],
        mainImage: "https://images.unsplash.com/photo-1560185009-5bf9f2849488?w=800",
        status: "للبيع",
        featured: false,
        yearBuilt: 2020,
        parking: 1,
        floor: 5,
        furnished: false
    },
    {
        id: 7,
        title: "شقة فاخرة في البلد",
        type: "شقة",
        price: "1,200,000 ريال",
        priceValue: 1200000,
        area: "200 م²",
        rooms: 4,
        bathrooms: 3,
        location: "جدة",
        neighborhood: "البلد",
        clientId: "client_1", // شركة الأمل العقارية
        description: "شقة فاخرة في قلب البلد التاريخي مع إطلالة على البحر الأحمر",
        features: [
            "إطلالة بحرية",
            "مطبخ مجهز",
            "شرفة واسعة",
            "موقف سيارة",
            "أمن وحراسة"
        ],
        images: [
            "https://images.unsplash.com/photo-1560185007-5f0bb1866cab?w=800"
        ],
        mainImage: "https://images.unsplash.com/photo-1560185007-5f0bb1866cab?w=800",
        status: "للبيع",
        featured: true,
        yearBuilt: 2022,
        parking: 2,
        floor: 10,
        furnished: false,
        view: "بحرية"
    },
    {
        id: 8,
        title: "فيلا عائلية في الزهراء",
        type: "فيلا",
        price: "1,800,000 ريال",
        priceValue: 1800000,
        area: "380 م²",
        rooms: 5,
        bathrooms: 4,
        location: "جدة",
        neighborhood: "الزهراء",
        clientId: "client_2", // مجموعة النخيل للاستثمار
        description: "فيلا عائلية واسعة في حي الزهراء الهادئ مع حديقة كبيرة",
        features: [
            "حديقة كبيرة",
            "مسبح",
            "مجلس رجال",
            "مطبخ مجهز",
            "موقف 3 سيارات"
        ],
        images: [
            "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800"
        ],
        mainImage: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800",
        status: "للبيع",
        featured: false,
        yearBuilt: 2021,
        parking: 3,
        floor: 1,
        furnished: false,
        view: "حديقة"
    }
];

// ========================================
// Helper Functions
// ========================================

function getPropertyById(id) {
    return properties.find(p => p.id === id);
}

function getFeaturedProperties() {
    return properties.filter(p => p.featured);
}

function getPropertiesByType(type) {
    return properties.filter(p => p.type === type);
}

function getPropertiesByNeighborhood(neighborhood) {
    return properties.filter(p => p.neighborhood === neighborhood);
}

function getPropertiesByStatus(status) {
    return properties.filter(p => p.status === status);
}

// ========================================
// Export for use in other modules
// ========================================

// Make data available globally for browser
// ملاحظة: البيانات الآن تأتي من API - هذا الملف للتوافق فقط
if (typeof window !== 'undefined') {
    // إذا كانت البيانات من API موجودة، استخدمها
    // وإلا استخدم البيانات الثابتة كـ fallback
    if (!window.properties || !Array.isArray(window.properties) || window.properties.length === 0) {
        window.properties = properties;
    }
    if (!window.clients || !Array.isArray(window.clients) || window.clients.length === 0) {
        window.clients = clients;
    }
    if (!window.projects || !Array.isArray(window.projects) || window.projects.length === 0) {
        window.projects = projects;
    }
    
    // محاولة جلب البيانات من API إذا كانت متاحة
    if (window.API_BASE_URL) {
        fetch(window.API_BASE_URL + '/properties.php')
            .then(response => response.json())
            .then(result => {
                if (result.success && result.data) {
                    window.properties = result.data;
                    console.log('✅ تم تحديث البيانات من API في data.js:', result.data.length, 'عقار');
                }
            })
            .catch(error => {
                console.warn('⚠️ فشل جلب البيانات من API في data.js، استخدام البيانات المحلية');
            });
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        properties: (typeof window !== 'undefined' && window.properties) ? window.properties : properties,
        clients: (typeof window !== 'undefined' && window.clients) ? window.clients : clients,
        projects: (typeof window !== 'undefined' && window.projects) ? window.projects : projects,
        getPropertyById,
        getFeaturedProperties,
        getPropertiesByType,
        getPropertiesByNeighborhood,
        getPropertiesByStatus
    };
}



