/* ============================================================
   ALLEGIONZ — MVP Pitch Website Scripts
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. NOISE CANVAS — Looping animated grain
    // ==========================================
    const noiseCanvas = document.getElementById('noise-canvas');
    const noiseCtx = noiseCanvas.getContext('2d');

    function resizeNoise() {
        noiseCanvas.width = window.innerWidth / 2;
        noiseCanvas.height = window.innerHeight / 2;
    }
    resizeNoise();
    window.addEventListener('resize', resizeNoise);

    function renderNoise() {
        const w = noiseCanvas.width;
        const h = noiseCanvas.height;
        const imageData = noiseCtx.createImageData(w, h);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
            const v = Math.random() * 255;
            data[i] = v;
            data[i + 1] = v;
            data[i + 2] = v;
            data[i + 3] = 255;
        }
        noiseCtx.putImageData(imageData, 0, 0);
        requestAnimationFrame(renderNoise);
    }
    renderNoise();

    // ==========================================
    // 2. CUSTOM CURSOR
    // ==========================================
    const cursorDot = document.getElementById('cursor-dot');
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    document.addEventListener('mousedown', () => cursorDot.classList.add('clicking'));
    document.addEventListener('mouseup', () => cursorDot.classList.remove('clicking'));

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;
        cursorDot.style.left = cursorX + 'px';
        cursorDot.style.top = cursorY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // ==========================================
    // 3. HERO — Letter-by-letter glitch effect
    // ==========================================
    const heroTitle = document.getElementById('hero-title');
    const heroSubtitle = document.getElementById('hero-subtitle');
    const heroCtas = document.querySelector('.hero-ctas');
    const titleText = 'ALLEGIONZ';

    // Create letter spans
    titleText.split('').forEach((char, i) => {
        const span = document.createElement('span');
        span.className = 'letter';
        span.textContent = char;
        span.style.animationDelay = '';
        heroTitle.appendChild(span);
    });

    // Trigger letters one by one
    const letters = heroTitle.querySelectorAll('.letter');
    letters.forEach((letter, i) => {
        setTimeout(() => {
            letter.classList.add('visible');
        }, 200 + i * 100);
    });

    // After all letters, show subtitle and CTAs
    const totalLetterTime = 200 + letters.length * 100 + 400;
    setTimeout(() => {
        heroSubtitle.classList.add('visible');
    }, totalLetterTime);

    setTimeout(() => {
        heroCtas.classList.add('visible');
    }, totalLetterTime + 300);

    // ==========================================
    // 4. STATS — Counter animation on scroll
    // ==========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsCounted = false;

    function countUp(el) {
        const target = parseInt(el.getAttribute('data-target'));
        const duration = 1500;
        const steps = 60;
        const increment = target / steps;
        let current = 0;
        let step = 0;

        const timer = setInterval(() => {
            step++;
            current += increment;
            if (step >= steps) {
                current = target;
                clearInterval(timer);
                el.classList.add('counted');
            }
            el.textContent = Math.floor(current);
        }, duration / steps);
    }

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsCounted) {
                statsCounted = true;
                statNumbers.forEach((num, i) => {
                    setTimeout(() => countUp(num), i * 200);
                });
            }
        });
    }, { threshold: 0.5 });

    const statsBar = document.getElementById('stats');
    if (statsBar) statsObserver.observe(statsBar);

    // ==========================================
    // 5. INTERSECTION OBSERVER — Staggered reveals
    // ==========================================
    const revealItems = document.querySelectorAll('.reveal-item');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Calculate stagger based on siblings
                const parent = entry.target.parentElement;
                const siblings = Array.from(parent.querySelectorAll('.reveal-item'));
                const siblingIndex = siblings.indexOf(entry.target);
                const delay = siblingIndex * 100;

                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, delay);

                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealItems.forEach(item => revealObserver.observe(item));

    // ==========================================
    // 6. NAVBAR SCROLL EFFECT
    // ==========================================
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    });

    // ==========================================
    // 7. ARTIST CARD TILT (Perspective)
    // ==========================================
    const artistCards = document.querySelectorAll('.artist-card');

    artistCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;

            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
        });
    });

});
