/* ==========================================
   Öztürk Oto Servis - Custom Interactive Logic
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Sticky Header scroll effect ---
    const header = document.querySelector('.header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check on load


    // --- 2. Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
            
            // Toggle body scroll when menu is open
            if (navMenu.classList.contains('open')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (menuToggle && navMenu) {
                menuToggle.classList.remove('open');
                navMenu.classList.remove('open');
                document.body.style.overflow = 'auto';
            }
        });
    });


    // --- 3. Intersection Observer for Active Nav Link ---
    const sections = document.querySelectorAll('section[id]');
    
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Target middle area of viewport
        threshold: 0
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => observer.observe(section));


    // --- 4. Smooth Scroll Offset adjustment ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });


    // --- 5. Scroll Reveal Animation for premium look ---
    const revealElements = [
        ...document.querySelectorAll('.brand-card'),
        ...document.querySelectorAll('.service-card'),
        ...document.querySelectorAll('.feature-item'),
        ...document.querySelectorAll('.stat-card'),
        ...document.querySelectorAll('.testimonial-card'),
        document.querySelector('.about-card'),
        document.querySelector('.booking-card'),
        document.querySelector('.features-image-wrapper'),
        document.querySelector('.contact-info-cards'),
        document.querySelector('.contact-map-wrapper')
    ].filter(el => el !== null); // Filter out any null values

    // Add initial styling via CSS variables or class
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    });

    const revealObserverOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target); // Animate once
            }
        });
    }, revealObserverOptions);

    revealElements.forEach(el => revealObserver.observe(el));


    // --- 6. Quick CTA Click Logging / Feedback ---
    const logCTA = (elementId, platform) => {
        console.log(`[Öztürk Oto] CTA Clicked: ${elementId} via ${platform}`);
    };

    const ctaCallButtons = [
        document.getElementById('headerCallBtn'),
        document.getElementById('heroCallAction'),
        document.getElementById('contactCallBtn')
    ];

    const ctaWhatsappButtons = [
        document.getElementById('heroWhatsappAction'),
        document.getElementById('contactWhatsappBtn')
    ];

    ctaCallButtons.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', () => logCTA(btn.id, 'Phone Call'));
        }
    });

    ctaWhatsappButtons.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', () => logCTA(btn.id, 'WhatsApp'));
        }
    });


    // --- 7. Dynamic WhatsApp Randevu / Fiyat Teklifi Formu ---
    const whatsappForm = document.getElementById('whatsappForm');
    if (whatsappForm) {
        whatsappForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('clientName').value.trim();
            const phone = document.getElementById('clientPhone').value.trim();
            const brand = document.getElementById('carBrand').value;
            const model = document.getElementById('carModel').value.trim();
            const service = document.getElementById('serviceType').value;
            const message = document.getElementById('clientMessage').value.trim();
            
            // Build text message for WhatsApp
            let text = `*Öztürk Oto Servis - Randevu / Teklif Talebi*\n\n`;
            text += `*Müşteri Adı:* ${name}\n`;
            text += `*Telefon:* ${phone}\n`;
            text += `*Araç Markası:* ${brand}\n`;
            text += `*Araç Modeli/Yılı:* ${model}\n`;
            text += `*Talep Edilen Hizmet:* ${service}\n`;
            if (message) {
                text += `*Şikayet/Açıklama:* ${message}\n`;
            }
            
            // Encode URI
            const encodedText = encodeURIComponent(text);
            
            // WhatsApp phone number
            const whatsappNumber = '905549891945';
            
            // Open WhatsApp link
            const url = `https://wa.me/${whatsappNumber}?text=${encodedText}`;
            window.open(url, '_blank');
        });
    }
});
