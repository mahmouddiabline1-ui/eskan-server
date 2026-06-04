/**
 * Dashboard API Helper
 * يضمن أن الداشبورد يستخدم البيانات من API فقط - بدون data.js
 */

(function() {
    console.log('🔧 تهيئة Dashboard API Helper...');
    
    // Function to load all data from API
    async function loadAllDataFromAPI() {
        try {
            const API_BASE_URL = window.location.origin + '/api';
            
            // Load Properties
            const propertiesResponse = await fetch(API_BASE_URL + '/properties.php');
            const propertiesResult = await propertiesResponse.json();
            if (propertiesResult.success && propertiesResult.data) {
                window.properties = propertiesResult.data;
                console.log('✅ تم تحديث العقارات من API:', propertiesResult.data.length);
            }
            
            // Load Clients
            try {
                const clientsResponse = await fetch(API_BASE_URL + '/clients.php');
                const clientsResult = await clientsResponse.json();
                if (clientsResult.success && clientsResult.data) {
                    window.clients = clientsResult.data;
                    console.log('✅ تم تحديث العملاء من API:', clientsResult.data.length);
                }
            } catch (e) {
                console.warn('⚠️ خطأ في جلب العملاء:', e);
            }
            
            // Load Projects
            try {
                const projectsResponse = await fetch(API_BASE_URL + '/projects.php');
                const projectsResult = await projectsResponse.json();
                if (projectsResult.success && projectsResult.data) {
                    window.projects = projectsResult.data;
                    console.log('✅ تم تحديث المشاريع من API:', projectsResult.data.length);
                }
            } catch (e) {
                console.warn('⚠️ خطأ في جلب المشاريع:', e);
            }
            
            // Dispatch event
            window.dispatchEvent(new CustomEvent('apiPropertiesLoaded', {
                detail: { 
                    properties: window.properties,
                    clients: window.clients,
                    projects: window.projects
                }
            }));
            
            return window.properties;
        } catch (error) {
            console.error('❌ خطأ في جلب البيانات من API:', error);
            return [];
        }
    }
    
    // Keep old function name for compatibility
    const loadPropertiesFromAPI = loadAllDataFromAPI;
    
    // Wait for initial data load from main script, then ensure it's from API
    function ensureAPIData() {
        // If properties exist but might be from data.js, reload from API
        if (window.properties && window.properties.length > 0) {
            // Check if data looks like it came from API (has id, priceValue, etc)
            const firstProp = window.properties[0];
            const looksLikeAPI = firstProp && (
                typeof firstProp.id === 'number' || 
                (firstProp.hasOwnProperty('priceValue') && firstProp.hasOwnProperty('mainImage'))
            );
            
            if (!looksLikeAPI) {
                console.log('⚠️ البيانات قد تكون من data.js - إعادة الجلب من API...');
                loadPropertiesFromAPI();
            } else {
                console.log('✅ البيانات تبدو صحيحة من API');
            }
        } else {
            // No data yet, load from API
            console.log('📥 لا توجد بيانات - جلب من API...');
            loadPropertiesFromAPI();
        }
    }
    
    // Ensure data is from API after page loads
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', ensureAPIData);
    } else {
        ensureAPIData();
    }
    
    // Also reload when dashboardDataLoaded event fires
    window.addEventListener('dashboardDataLoaded', function() {
        setTimeout(ensureAPIData, 100);
    });
    
    // Watch for property changes and reload from API every 10 seconds
    setInterval(() => {
        loadAllDataFromAPI();
    }, 10000);
    
    // Export reload function
    window.reloadPropertiesFromAPI = loadAllDataFromAPI;
    window.reloadAllDataFromAPI = loadAllDataFromAPI;
    
    // Override any attempts to import data.js
    if (typeof require !== 'undefined') {
        const originalRequire = require;
        require = function(...args) {
            if (args[0] && args[0].includes('data.js')) {
                console.warn('⚠️ تم منع استيراد data.js - استخدام البيانات من API');
                return { properties: window.properties || [] };
            }
            return originalRequire.apply(this, args);
        };
    }
})();

