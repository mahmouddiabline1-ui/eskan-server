/**
 * CRM Integration Script
 * يضيف قسم CRM إلى لوحة التحكم React
 */

(function() {
    console.log('🔧 تهيئة تكامل CRM...');
    
    let crmAdded = false;
    
    function addCRMMenuItem() {
        // تجنب الإضافة المتكررة
        if (crmAdded || document.querySelector('a[href="crm.html"], a[href*="crm"]')) {
            return;
        }
        
        // البحث عن القائمة الجانبية بطرق متعددة
        const selectors = [
            '[class*="sidebar"]',
            '[id*="sidebar"]',
            '[class*="menu"]',
            '[class*="nav"]',
            'nav',
            '[role="navigation"]',
            '[class*="drawer"]'
        ];
        
        let sidebar = null;
        for (let selector of selectors) {
            sidebar = document.querySelector(selector);
            if (sidebar) break;
        }
        
        if (!sidebar) {
            return;
        }
        
        // البحث عن عناصر القائمة
        const menuSelectors = [
            'a[href*="dashboard"]',
            'a[href*="project"]',
            'a[href*="client"]',
            'a[href*="property"]',
            'a',
            'button',
            '[role="menuitem"]',
            '[class*="nav-item"]',
            '[class*="menu-item"]'
        ];
        
        let menuItems = [];
        for (let selector of menuSelectors) {
            menuItems = Array.from(sidebar.querySelectorAll(selector));
            if (menuItems.length > 0) break;
        }
        
        if (menuItems.length === 0) {
            return;
        }
        
        // استخدام أول عنصر كقالب
        const templateItem = menuItems[0];
        const menuContainer = templateItem.parentElement;
        
        // إنشاء عنصر CRM
        const crmMenuItem = document.createElement('a');
        crmMenuItem.href = 'crm.html';
        crmMenuItem.target = '_blank';
        crmMenuItem.rel = 'noopener noreferrer';
        
        // نسخ التنسيق من العناصر الموجودة
        crmMenuItem.className = templateItem.className || '';
        if (templateItem.style.cssText) {
            crmMenuItem.style.cssText = templateItem.style.cssText;
        }
        
        // محاولة نسخ البنية الداخلية
        if (templateItem.innerHTML.includes('<i') || templateItem.innerHTML.includes('<svg')) {
            crmMenuItem.innerHTML = `
                <i class="fas fa-users" style="margin-left: 0.5rem;"></i>
                <span>نظام إدارة العلاقات (CRM)</span>
            `;
        } else {
            crmMenuItem.innerHTML = `
                <span>📊</span>
                <span style="margin-right: 0.5rem;">نظام إدارة العلاقات (CRM)</span>
            `;
        }
        
        // إضافة إلى القائمة (قبل تسجيل الخروج إن وجد)
        const logoutItem = menuItems.find(item => 
            item.textContent.includes('تسجيل') || 
            item.textContent.includes('خروج') ||
            item.href && item.href.includes('logout')
        );
        
        if (logoutItem && logoutItem.parentElement) {
            logoutItem.parentElement.insertBefore(crmMenuItem, logoutItem);
        } else if (menuContainer) {
            menuContainer.appendChild(crmMenuItem);
        }
        
        crmAdded = true;
        console.log('✅ تم إضافة قسم CRM إلى القائمة الجانبية');
    }
    
    // محاولات متعددة لإضافة CRM
    function tryAddCRM() {
        addCRMMenuItem();
        
        if (!crmAdded) {
            setTimeout(tryAddCRM, 1000);
        }
    }
    
    // البدء بعد تحميل DOM
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            setTimeout(tryAddCRM, 1500);
        });
    } else {
        setTimeout(tryAddCRM, 1500);
    }
    
    // استخدام MutationObserver لمراقبة تغييرات DOM
    const observer = new MutationObserver(function(mutations) {
        if (crmAdded) {
            observer.disconnect();
            return;
        }
        
        let shouldCheck = false;
        mutations.forEach(function(mutation) {
            if (mutation.addedNodes.length > 0) {
                shouldCheck = true;
            }
        });
        
        if (shouldCheck) {
            addCRMMenuItem();
        }
    });
    
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
    
    // محاولة بعد تحميل كامل
    window.addEventListener('load', function() {
        setTimeout(tryAddCRM, 2500);
    });
    
    // محاولة بعد تحميل React bundle
    const checkReact = setInterval(function() {
        if (window.React && window.ReactDOM && document.querySelector('#root')) {
            setTimeout(tryAddCRM, 1000);
            clearInterval(checkReact);
        }
    }, 500);
})();

