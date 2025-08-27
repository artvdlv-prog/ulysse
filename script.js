// ULYSSE Jewelry Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Image loading handling (logo + hero)
    const allImages = document.querySelectorAll('.logo-image, .footer-logo-image, .hero-image img');
    
    allImages.forEach(img => {
        console.log('Setting up image:', img.src);
        
        img.addEventListener('load', function() {
            console.log('✅ Image loaded successfully:', this.src);
            console.log('Image dimensions:', this.naturalWidth + 'x' + this.naturalHeight);
            this.style.display = 'block';
            this.style.visibility = 'visible';
            this.style.opacity = '1';
        });
        
        img.addEventListener('error', function() {
            console.log('❌ Image failed to load:', this.src);
            console.log('Showing fallback or keeping visible');
            // Для hero изображения не скрываем, просто логируем ошибку
            if (!this.classList.contains('logo-image') && !this.classList.contains('footer-logo-image')) {
                this.style.display = 'block';
                this.style.visibility = 'visible';
                this.style.opacity = '1';
            }
        });
        
        // Check if already loaded
        if (img.complete && img.naturalHeight !== 0) {
            console.log('✅ Image already loaded:', img.src);
            img.style.display = 'block';
            img.style.visibility = 'visible';
            img.style.opacity = '1';
        } else {
            console.log('⏳ Waiting for image to load:', img.src);
        }
    });
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.navigation a[href^="#"], .footer-nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.backdropFilter = 'blur(15px)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
            header.style.boxShadow = 'none';
        }
        
        lastScrollTop = scrollTop;
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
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
    const animatedElements = document.querySelectorAll('.product-card, .collection-section, .about-content');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });

    // Enhanced product card hover effects
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        const frame = card.querySelector('.brand-frame');
        
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            frame.style.transform = 'scale(1.02)';
            frame.style.boxShadow = '0 15px 40px rgba(243, 108, 33, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            frame.style.transform = 'scale(1)';
            frame.style.boxShadow = 'none';
        });
    });

    // Enhanced collection image effects
    const collectionImages = document.querySelectorAll('.collection-image .brand-frame');
    collectionImages.forEach(frame => {
        frame.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.02)';
            this.style.boxShadow = '0 20px 50px rgba(243, 108, 33, 0.2)';
        });
        
        frame.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = 'none';
        });
    });

    // CTA Button ripple effect
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.6)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.pointerEvents = 'none';
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
            ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    }

    // Add CSS for ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
        
        .cta-button {
            position: relative;
            overflow: hidden;
        }
        
        .brand-frame {
            position: relative;
        }
        
        .brand-frame::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(45deg, transparent, rgba(243, 108, 33, 0.1), transparent);
            opacity: 0;
            transition: opacity 0.3s ease;
            z-index: 1;
        }
        
        .brand-frame:hover::before {
            opacity: 1;
        }
        
        .product-card:nth-child(even) .brand-frame {
            animation-delay: 0.2s;
        }
        
        .product-card:nth-child(3n) .brand-frame {
            animation-delay: 0.4s;
        }
    `;
    document.head.appendChild(style);

    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    const heroImage = document.querySelector('.hero-image');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroRect = hero.getBoundingClientRect();
        
        if (heroRect.bottom >= 0 && heroRect.top <= window.innerHeight) {
            const parallaxSpeed = 0.5;
            heroImage.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        }
    });

    // Greek ornament animation
    const ornaments = document.querySelectorAll('.greek-ornament');
    ornaments.forEach(ornament => {
        ornament.addEventListener('mouseenter', function() {
            this.style.transform = 'scaleX(1.2)';
            this.style.opacity = '1';
        });
        
        ornament.addEventListener('mouseleave', function() {
            this.style.transform = 'scaleX(1)';
            this.style.opacity = '0.6';
        });
    });

    // Lazy loading for images
    const images = document.querySelectorAll('img');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.3s ease';
                
                img.onload = function() {
                    this.style.opacity = '1';
                };
                
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        imageObserver.observe(img);
    });

    // Mobile menu toggle (for smaller screens)
    const navigation = document.querySelector('.navigation');
    const navToggle = document.createElement('button');
    navToggle.className = 'nav-toggle';
    navToggle.innerHTML = '☰';
    navToggle.style.display = 'none';
    navToggle.style.background = 'none';
    navToggle.style.border = 'none';
    navToggle.style.fontSize = '1.5rem';
    navToggle.style.color = 'var(--text-dark)';
    navToggle.style.cursor = 'pointer';
    
    document.querySelector('.header .container').appendChild(navToggle);
    
    navToggle.addEventListener('click', function() {
        navigation.classList.toggle('mobile-open');
    });

    // Add mobile styles
    const mobileStyle = document.createElement('style');
    mobileStyle.textContent = `
        @media (max-width: 768px) {
            .nav-toggle {
                display: block !important;
            }
            
            .navigation {
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: rgba(255, 255, 255, 0.98);
                backdrop-filter: blur(15px);
                border-top: 1px solid var(--border-light);
                transform: translateY(-100%);
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
            }
            
            .navigation.mobile-open {
                transform: translateY(0);
                opacity: 1;
                visibility: visible;
            }
            
            .navigation ul {
                flex-direction: column;
                padding: 2rem;
                gap: 1rem;
            }
            
            .header .container {
                position: relative;
            }
        }
    `;
    document.head.appendChild(mobileStyle);

    // Scroll to top functionality
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.innerHTML = '↑';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--accent-color);
        color: white;
        border: none;
        font-size: 1.2rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(243, 108, 33, 0.3);
    `;
    
    document.body.appendChild(scrollToTopBtn);
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.visibility = 'visible';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.visibility = 'hidden';
        }
    });
    
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    console.log('🏛️ ULYSSE - Handmade Jewelry Inspired by Ancient Greece');
    console.log('✨ Website loaded successfully');
});

// Language switching functionality
let currentLanguage = 'en';

function changeLanguage(language) {
    currentLanguage = language;
    
    // Update active language button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.lang === language) {
            btn.classList.add('active');
        }
    });
    
    // Update all translatable elements
    const translatableElements = document.querySelectorAll('[data-en]');
    translatableElements.forEach(element => {
        const translation = element.getAttribute(`data-${language}`);
        if (translation) {
            element.textContent = translation;
        }
    });
    
    // Store language preference
    localStorage.setItem('preferredLanguage', language);
    
    console.log(`Language changed to: ${language}`);
}

// Load saved language preference on page load
document.addEventListener('DOMContentLoaded', function() {
    const savedLanguage = localStorage.getItem('preferredLanguage');
    if (savedLanguage && ['en', 'ru', 'el'].includes(savedLanguage)) {
        changeLanguage(savedLanguage);
    }
});