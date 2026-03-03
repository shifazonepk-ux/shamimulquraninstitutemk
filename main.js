// Gold Dust Particle Canvas Logic
const initParticleCanvas = () => {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;
    let particles = [];
    const maxParticles = window.innerWidth > 768 ? 100 : 40;

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * -1 - 0.5;
            this.opacity = Math.random() * 0.5 + 0.1;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.y < 0) {
                this.y = height;
                this.x = Math.random() * width;
                this.size = Math.random() * 2 + 0.5;
            }
            if (this.x < 0 || this.x > width) {
                this.speedX = -this.speedX;
            }
        }
        draw() {
            ctx.fillStyle = `rgba(212, 175, 55, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    const init = () => {
        particles = [];
        for (let i = 0; i < maxParticles; i++) {
            particles.push(new Particle());
        }
    };

    const animate = () => {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    };

    init();
    animate();

    window.addEventListener('resize', () => {
        if (canvas.offsetWidth === 0) return;
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;
        init();
    });
};

initParticleCanvas();

// Preloader and Custom Cursor Logic
const initPreloaderAndCursor = () => {
    // Custom Premium Cursor Logic
    const isDesktop = matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (isDesktop) {
        document.body.classList.add('has-custom-cursor');
        const cursor = document.querySelector('.custom-cursor');
        const follower = document.querySelector('.custom-cursor-follower');

        let cursorX = 0, cursorY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener('mousemove', (e) => {
            cursorX = e.clientX;
            cursorY = e.clientY;

            if (cursor) {
                cursor.style.left = cursorX + 'px';
                cursor.style.top = cursorY + 'px';
            }
        });

        const renderFollower = () => {
            followerX += (cursorX - followerX) * 0.15;
            followerY += (cursorY - followerY) * 0.15;

            if (follower) {
                follower.style.left = followerX + 'px';
                follower.style.top = followerY + 'px';
            }

            requestAnimationFrame(renderFollower);
        };
        renderFollower();

        const interactiveElements = document.querySelectorAll('a, button, input, select, .interactive, .course-card, .glass-card, .floating-whatsapp');

        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
        });
    }

    // Preloader logic removed for instant loading
};

initPreloaderAndCursor();

document.addEventListener('DOMContentLoaded', () => {

    // 1. Header Scroll Effect
    const header = document.querySelector('.glass-header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle (Premium Glassmorphism)
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const mobileOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileClose = document.querySelector('.mobile-menu-close');
    const mobileLinks = document.querySelectorAll('.mobile-menu-overlay a');

    const openMobileMenu = () => {
        mobileOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    };

    const closeMobileMenu = () => {
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (mobileBtn && mobileOverlay && mobileClose) {
        mobileBtn.addEventListener('click', openMobileMenu);
        mobileClose.addEventListener('click', closeMobileMenu);

        mobileLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
    }


    // 3. Scroll Animations using Intersection Observer
    const animateElements = document.querySelectorAll('[data-animate]');

    // Initially hide elements
    animateElements.forEach(el => {
        el.classList.add('hide-el');
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animationClass = entry.target.getAttribute('data-animate');

                // Add the animation class
                entry.target.classList.remove('hide-el');
                entry.target.classList.add(animationClass);

                // Optional: Stop observing once animated to avoid repeating
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animateElements.forEach(el => {
        observer.observe(el);
    });

    // 4. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Adjust for sticky header
                const headerOffset = 90;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });

                // (Mobile menu close already handled by link clicks)
            }
        });
    });

    // 5. Ultra-Premium 3D Tilt Effect on Cards
    const tiltCards = document.querySelectorAll('.glass-card, .course-card, .our-pricing');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Calculate the rotation. Max rotation is 15px.
            const multiplier = 15;
            const xRotate = multiplier * (y / rect.height);
            const yRotate = -multiplier * (x / rect.width);

            card.style.transform = `perspective(1000px) rotateX(${xRotate}deg) rotateY(${yRotate}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });

    // 6. Magnetic Buttons (Ultra Premium)
    const magneticButtons = document.querySelectorAll('.btn-primary, .btn-secondary');

    magneticButtons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Move button slightly towards cursor for a liquid, magnetic feel
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px) scale(1.05)`;
        });

        btn.addEventListener('mouseleave', () => {
            // Revert to natural state smoothly
            btn.style.transform = 'translate(0px, 0px) scale(1)';
            setTimeout(() => { btn.style.transform = ''; }, 300); // clear inline style to let CSS hover take over again if needed
        });
    });
});

// Translation Engine
function doTranslate(lang) {
    // 1. Save preference
    localStorage.setItem('userLang', lang);

    // 2. Iterate over all translatable elements
    const elements = document.querySelectorAll('[data-tr]');
    elements.forEach(el => {
        const key = el.getAttribute('data-tr');
        if (typeof translations !== 'undefined' && translations[key] && translations[key][lang]) {
            el.innerHTML = translations[key][lang];
        }
    });

    // 3. Update Inputs & Selects Placeholders
    const formName = document.getElementById('form_name');
    if (formName) formName.placeholder = lang === 'en' ? "Your Name" : "آپ کا نام";

    const formPhone = document.getElementById('form_phone');
    if (formPhone) formPhone.placeholder = lang === 'en' ? "Phone / WhatsApp Number" : "فون / واٹس ایپ نمبر";

    // 4. Update UI Buttons
    document.querySelectorAll('.lang-btn').forEach(b => {
        b.style.background = 'transparent';
        b.style.color = 'var(--text-light)';
        b.classList.remove('active');
    });

    const activeDesktopBtn = document.getElementById('lang-' + lang + '-desktop');
    const activeMobileBtn = document.getElementById('lang-' + lang + '-mobile');

    [activeDesktopBtn, activeMobileBtn].forEach(btn => {
        if (btn) {
            btn.style.background = 'var(--gold)';
            btn.style.color = '#000';
            btn.classList.add('active');
        }
    });

    // 5. Layout Direction & Layout Flips
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';

    if (lang === 'en') {
        document.body.classList.add('en-mode');
    } else {
        document.body.classList.remove('en-mode');
    }
}

// 6. Init Language on Load
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('userLang') || 'ur';
    // Re-trigger translation slightly after load to ensure translations var is available
    if (savedLang === 'en') {
        setTimeout(() => { doTranslate(savedLang); }, 100);
    }
});
