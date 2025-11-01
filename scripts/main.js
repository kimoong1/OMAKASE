// ==================== Navigation Menu Toggle ====================
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    // Toggle mobile menu
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            if (hamburger) {
                hamburger.classList.remove('active');
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.navbar') && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            if (hamburger) {
                hamburger.classList.remove('active');
            }
        }
    });
});

// ==================== Navbar Scroll Effect ====================
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.padding = '15px 0';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.padding = '20px 0';
    }
});

// ==================== Smooth Scroll for Anchor Links ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== Menu Tab Navigation ====================
const menuTabs = document.querySelectorAll('.menu-tab');
const menuCategories = document.querySelectorAll('.menu-category');

menuTabs.forEach(tab => {
    tab.addEventListener('click', function() {
        // Remove active class from all tabs
        menuTabs.forEach(t => t.classList.remove('active'));
        
        // Add active class to clicked tab
        this.classList.add('active');
        
        // Get category to show
        const category = this.getAttribute('data-category');
        
        // Hide all menu categories
        menuCategories.forEach(cat => cat.classList.remove('active'));
        
        // Show selected category
        const targetCategory = document.querySelector(`.menu-category[data-category="${category}"]`);
        if (targetCategory) {
            targetCategory.classList.add('active');
        }
    });
});

// ==================== Scroll Animations ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.menu-item, .gallery-item, .feature-item, .info-card');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ==================== Image Lazy Loading Fallback ====================
if ('loading' in HTMLImageElement.prototype) {
    // Browser supports native lazy loading
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ==================== Phone Number Click Tracking ====================
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', function() {
        // Track phone call clicks for analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', 'phone_call', {
                'event_category': 'contact',
                'event_label': 'Phone Call Initiated'
            });
        }
        console.log('Phone call initiated: ' + this.getAttribute('href'));
    });
});

// ==================== Reservation Button Tracking ====================
document.querySelectorAll('a[href*="naver.com"]').forEach(link => {
    link.addEventListener('click', function() {
        // Track Naver Place clicks for analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', 'naver_place_visit', {
                'event_category': 'external_link',
                'event_label': 'Naver Place Visit'
            });
        }
        console.log('Naver Place link clicked');
    });
});

// ==================== Hero Parallax Effect ====================
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

// ==================== Gallery Image Modal (Optional Enhancement) ====================
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        if (img) {
            // Simple image preview - can be enhanced with a modal
            console.log('Gallery image clicked:', img.alt);
        }
    });
});

// ==================== Form Validation (if form is added later) ====================
function validateForm(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.classList.add('error');
        } else {
            field.classList.remove('error');
        }
    });

    return isValid;
}

// ==================== Dynamic Year for Footer ====================
document.addEventListener('DOMContentLoaded', function() {
    const yearElements = document.querySelectorAll('.current-year');
    const currentYear = new Date().getFullYear();
    yearElements.forEach(el => {
        el.textContent = currentYear;
    });
});

// ==================== Performance Optimization ====================
// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Use debounced scroll handler for better performance
const debouncedScroll = debounce(function() {
    // Scroll-dependent code here
}, 100);

window.addEventListener('scroll', debouncedScroll);

// ==================== Page Load Performance ====================
window.addEventListener('load', function() {
    // Remove loading class if present
    document.body.classList.remove('loading');
    
    // Log page load time for analytics
    const loadTime = window.performance.timing.domContentLoadedEventEnd - window.performance.timing.navigationStart;
    console.log('Page loaded in:', loadTime, 'ms');
});

// ==================== SEO - Structured Data Enhancement ====================
function addBreadcrumbSchema() {
    const breadcrumb = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "홈",
                "item": window.location.origin
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "세종초밥 오이시",
                "item": window.location.href
            }
        ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(breadcrumb);
    document.head.appendChild(script);
}

// Add breadcrumb schema on load
document.addEventListener('DOMContentLoaded', addBreadcrumbSchema);

// ==================== Accessibility Enhancements ====================
document.addEventListener('DOMContentLoaded', function() {
    // Add ARIA labels to interactive elements
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        if (!link.getAttribute('aria-label')) {
            link.setAttribute('aria-label', '전화 걸기: ' + link.textContent);
        }
    });

    // Keyboard navigation for menu tabs
    const tabs = document.querySelectorAll('.menu-tab');
    tabs.forEach((tab, index) => {
        tab.setAttribute('role', 'tab');
        tab.setAttribute('tabindex', index === 0 ? '0' : '-1');
        
        tab.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
});

// ==================== Local Storage for User Preferences ====================
function saveUserPreference(key, value) {
    try {
        localStorage.setItem('oishi_' + key, JSON.stringify(value));
    } catch (e) {
        console.log('Local storage not available:', e);
    }
}

function getUserPreference(key) {
    try {
        const item = localStorage.getItem('oishi_' + key);
        return item ? JSON.parse(item) : null;
    } catch (e) {
        console.log('Error reading local storage:', e);
        return null;
    }
}

// ==================== Error Handling ====================
window.addEventListener('error', function(e) {
    console.error('Error occurred:', e.message);
    // You can send errors to an analytics service here
});

// ==================== Console Welcome Message ====================
console.log('%c세종초밥 오이시에 오신 것을 환영합니다! 🍣', 'color: #d4af37; font-size: 20px; font-weight: bold;');
console.log('%c문의: 010-5938-8997', 'color: #8b0000; font-size: 14px;');
console.log('%c세종오마카세 | 세종횟집 | 세종초밥', 'color: #666; font-size: 12px;');
