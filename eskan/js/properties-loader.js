/**
 * Properties Loader - جلب العقارات من API وعرضها
 * يستخدم في جميع صفحات الموقع
 */

const API_BASE_URL = window.location.origin + '/api';

/**
 * دالة لجلب العقارات من API
 */
async function fetchProperties(filters = {}) {
    try {
        let url = API_BASE_URL + '/properties.php';
        const params = new URLSearchParams();
        
        // إضافة timestamp لمنع التخزين المؤقت
        params.append('_t', Date.now());
        
        if (filters.status) params.append('status', filters.status);
        if (filters.type) params.append('type', filters.type);
        if (filters.featured !== undefined) params.append('featured', filters.featured);
        
        url += '?' + params.toString();
        
        // إضافة headers لمنع التخزين المؤقت
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Cache-Control': 'no-cache, no-store, must-revalidate',
                'Pragma': 'no-cache',
                'Expires': '0'
            }
        });
        
        const result = await response.json();
        
        if (result.success && result.data) {
            console.log('✅ تم جلب ' + result.data.length + ' عقار من API');
            return result.data;
        } else {
            console.error('❌ خطأ في جلب العقارات:', result.message);
            return [];
        }
    } catch (error) {
        console.error('❌ خطأ في الاتصال بالـ API:', error);
        return [];
    }
}

/**
 * دالة لرسم بطاقة عقار
 */
function renderPropertyCard(property, index = 0) {
    const statusClass = property.status === 'للبيع' ? 'bg-primary' : 'bg-success';
    const delay = (index % 3) * 0.2; // delay for animation
    
    // تحديد الأيقونات حسب نوع العقار
    let typeIcon = 'fa-home';
    if (property.type === 'فيلا') typeIcon = 'fa-home';
    else if (property.type === 'شقة') typeIcon = 'fa-building';
    else if (property.type === 'أرض') typeIcon = 'fa-vector-square';
    else if (property.type === 'دوبلكس') typeIcon = 'fa-layer-group';
    else if (property.type === 'استوديو') typeIcon = 'fa-cube';
    
    // معالجة الصورة
    let imageUrl = property.mainImage || (property.images && property.images[0]) || 'img/property-1.jpg';
    if (imageUrl && !imageUrl.startsWith('http') && !imageUrl.startsWith('/') && !imageUrl.startsWith('img/')) {
        imageUrl = 'img/' + imageUrl;
    }
    
    // معالجة المساحة والغرف
    const area = property.area || 'غير محدد';
    const rooms = property.rooms || 0;
    const bathrooms = property.bathrooms || 0;
    
    return `
        <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="${delay}s">
            <div class="property-item rounded overflow-hidden" style="background: #f8f9fa; border: 1px solid #e9ecef;">
                <div class="position-relative overflow-hidden">
                    <a href="property-detail.html?id=${property.id}">
                        <img class="img-fluid" src="${imageUrl}" alt="${property.title}" 
                             onerror="this.src='img/property-1.jpg'" 
                             style="height: 200px; width: 100%; object-fit: cover;">
                    </a>
                    <div class="${statusClass} rounded text-white position-absolute start-0 top-0 m-4 py-1 px-3">
                        ${property.status || 'للبيع'}
                    </div>
                    <div class="bg-dark rounded-top text-white position-absolute start-0 bottom-0 mx-4 pt-1 px-3">
                        ${property.type || 'عقار'}
                    </div>
                </div>
                <div class="p-4 pb-0">
                    <h5 class="text-primary mb-3" style="color: #1a1a1a !important; font-weight: 700;">
                        ${property.price || 'غير محدد'}
                    </h5>
                    <a class="d-block h5 mb-2 text-dark" href="property-detail.html?id=${property.id}" 
                       style="color: #2d3748 !important; text-decoration: none;">
                        ${property.title || 'عقار للبيع'}
                    </a>
                    <p>
                        <i class="fa fa-map-marker-alt text-primary me-2"></i>
                        ${property.neighborhood ? property.neighborhood + '، ' : ''}${property.location || 'جدة'}
                    </p>
                </div>
                <div class="d-flex border-top" style="border-color: #e2e8f0 !important;">
                    ${property.type === 'أرض' || !rooms || rooms === 0 ? `
                    <small class="flex-fill text-center border-end py-2" style="border-color: #e2e8f0 !important;">
                        <i class="fa fa-ruler-combined text-primary me-2"></i>${area}
                    </small>
                    <small class="flex-fill text-center border-end py-2" style="border-color: #e2e8f0 !important;">
                        <i class="fa fa-vector-square text-primary me-2"></i>${property.type || 'عقار'}
                    </small>
                    <small class="flex-fill text-center py-2">
                        <i class="fa fa-home text-primary me-2"></i>مستقل
                    </small>
                    ` : `
                    <small class="flex-fill text-center border-end py-2" style="border-color: #e2e8f0 !important;">
                        <i class="fa fa-ruler-combined text-primary me-2"></i>${area}
                    </small>
                    <small class="flex-fill text-center border-end py-2" style="border-color: #e2e8f0 !important;">
                        <i class="fa fa-bed text-primary me-2"></i>${rooms} غرف
                    </small>
                    <small class="flex-fill text-center py-2">
                        <i class="fa fa-bath text-primary me-2"></i>${bathrooms} حمام
                    </small>
                    `}
                </div>
            </div>
        </div>
    `;
}

/**
 * دالة لعرض العقارات في حاوية معينة
 */
async function displayProperties(containerId, filters = {}, limit = null) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error('Container not found:', containerId);
        return;
    }
    
    // عرض loading
    container.innerHTML = '<div class="col-12 text-center py-5"><div class="spinner-border text-primary" role="status"><span class="sr-only">جاري التحميل...</span></div></div>';
    
    try {
        const properties = await fetchProperties(filters);
        
        if (!properties || properties.length === 0) {
            container.innerHTML = '<div class="col-12 text-center py-5"><p>لا توجد عقارات متاحة حالياً</p></div>';
            return;
        }
        
        // تحديد عدد العقارات للعرض
        let propertiesToShow = properties;
        if (limit && limit > 0) {
            propertiesToShow = properties.slice(0, limit);
        }
        
        // رسم العقارات
        container.innerHTML = propertiesToShow.map((property, index) => 
            renderPropertyCard(property, index)
        ).join('');
        
        console.log('✅ تم عرض ' + propertiesToShow.length + ' عقار في الصفحة');
        
        // إعادة تهيئة WOW.js للأنيميشن
        if (typeof WOW !== 'undefined') {
            new WOW().init();
        }
        
    } catch (error) {
        console.error('Error displaying properties:', error);
        container.innerHTML = '<div class="col-12 text-center py-5"><p class="text-danger">حدث خطأ أثناء تحميل العقارات. يرجى تحديث الصفحة.</p></div>';
    }
}

// جعل displayProperties متاحًا عالميًا
if (typeof window !== 'undefined') {
    window.displayProperties = displayProperties;
    window.fetchProperties = fetchProperties;
    window.renderPropertyCard = renderPropertyCard;
}

// Export للاستخدام في ملفات أخرى
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        fetchProperties,
        renderPropertyCard,
        displayProperties
    };
}

