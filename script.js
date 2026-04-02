// ================================================
// BODEGA 17 — JAVASCRIPT v2.1 (BUGFIX)
// ================================================

// Espera a que GSAP esté disponible antes de registrar plugins
function waitForGSAP(callback) {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        callback();
    } else {
        setTimeout(() => waitForGSAP(callback), 50);
    }
}

document.addEventListener('DOMContentLoaded', function () {
    waitForGSAP(function () {
        initNavbar();
        initMobileMenu();
        initSmoothScroll();
        initHeroGSAP();
        initEspaciosTabs();
        initStatsCounter();
        initContactForm();
        initHighlightNav();
        initLazyImages();
        initGaleriaLightbox();
        initGSAPReveal();
        initParticlesBG();

        if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
            initCustomCursor();
            initGlowEffect();
            initRippleEffect();
            initMagneticButtons();
        }
    });
});

// ================================================
// 1. NAVBAR
// ================================================
function initNavbar() {
    const nav = document.getElementById('navbar');
    if (!nav) return;
    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 80);
    }, { passive: true });
}

// ================================================
// 2. MOBILE MENU
// ================================================
function initMobileMenu() {
    const burger = document.getElementById('hamburger');
    const menu   = document.getElementById('navMenu');
    if (!burger || !menu) return;

    burger.addEventListener('click', () => {
        const isOpen = burger.classList.toggle('active');
        menu.classList.toggle('active');
        burger.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    menu.querySelectorAll('.nav-link, .btn-primary-nav').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            menu.classList.remove('active');
            burger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    document.addEventListener('click', e => {
        if (!burger.contains(e.target) && !menu.contains(e.target)) {
            burger.classList.remove('active');
            menu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ================================================
// 3. SMOOTH SCROLL
// ================================================
function initSmoothScroll() {
    document.addEventListener('click', function (e) {
        const link = e.target.closest('a');
        if (!link) return;

        const href = link.getAttribute('href');

        // 🔥 FILTRO MÁS ESTRICTO
        if (!href || !href.startsWith('#') || href === '#') return;

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();

        const nav    = document.getElementById('navbar');
        const offset = nav ? nav.offsetHeight + 8 : 80;

        const top = target.offsetTop - offset;

        window.scrollTo({
            top: top,
            behavior: 'smooth'
        });
    });
}

// ================================================
// 4. HERO GSAP
// ================================================
function initHeroGSAP() {
    const eyebrow = document.querySelector('.hero-eyebrow');
    const titleEl = document.querySelector('.hero-title');
    const desc    = document.querySelector('.hero-desc');
    const cta     = document.querySelector('.hero-cta');
    const scroll  = document.querySelector('.scroll-line');

    const els = [eyebrow, titleEl, desc, cta, scroll].filter(Boolean);
    if (!els.length) return;

    gsap.set(els, { opacity: 0, y: 32 });

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to(eyebrow, { opacity: 1, y: 0, duration: .7 }, .2)
      .to(titleEl,  { opacity: 1, y: 0, duration: .9 }, .4)
      .to(desc,     { opacity: 1, y: 0, duration: .7 }, .65)
      .to(cta,      { opacity: 1, y: 0, duration: .6 }, .85)
      .to(scroll,   { opacity: 1, y: 0, duration: .5 }, 1.1);

    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
    if (heroBg) {
    gsap.to(heroBg, {
        yPercent: 22,
        ease: "none",
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true // 🔥 CLAVE
        }
    });
}
}

// ================================================
// 5. GSAP REVEAL — convierte data-aos a ScrollTrigger
//
// FIX: gsap.set() solo se aplica a elementos que AÚN
// no han entrado al viewport. Los que ya son visibles
// al cargar (scroll en medio de la página) se marcan
// como completados directamente para no quedar invisibles.
// ================================================
function initGSAPReveal() {
    const revealEls = document.querySelectorAll('[data-aos]');

    revealEls.forEach(el => {
        const aosType = el.getAttribute('data-aos') || 'fade-up';
        const delay   = parseFloat(el.getAttribute('data-aos-delay') || '0') / 1000;

        el.removeAttribute('data-aos');
        el.removeAttribute('data-aos-delay');

        const fromMap = {
            'fade-up':    { opacity: 0, y: 44 },
            'fade-down':  { opacity: 0, y: -44 },
            'fade-left':  { opacity: 0, x: 44 },
            'fade-right': { opacity: 0, x: -44 },
            'fade-in':    { opacity: 0 },
            'zoom-in':    { opacity: 0, scale: .88 },
        };
        const fromProps = fromMap[aosType] || { opacity: 0, y: 40 };

        // Comprobar si el elemento ya está visible en el viewport actual
        const rect = el.getBoundingClientRect();
        const alreadyVisible = rect.top < window.innerHeight && rect.bottom > 0;

        if (alreadyVisible) {
            // Ya visible — no ocultar, dejar tal cual
            return;
        }

        // Fuera de pantalla — ocultar y animar al entrar
        gsap.set(el, { ...fromProps });

        ScrollTrigger.create({
            trigger: el,
            start: 'top 88%',
            once: true,
            onEnter: () => {
                gsap.to(el, {
                    opacity: 1, y: 0, x: 0, scale: 1,
                    duration: .85,
                    delay,
                    ease: 'power2.out'
                });
            }
        });
    });
}

// ================================================
// 6. PARTÍCULAS SVG EN HERO
// ================================================
function initParticlesBG() {
    const heroBg = document.querySelector('.hero-bg');
    if (!heroBg) return;

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:.55;overflow:visible;';

    const count = window.innerWidth < 768 ? 16 : 32;
    for (let i = 0; i < count; i++) {
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', (Math.random() * 100) + '%');
        circle.setAttribute('cy', (Math.random() * 100) + '%');
        circle.setAttribute('r',  (Math.random() * 1.8 + .5).toString());
        circle.setAttribute('fill', i % 5 === 0 ? '#d4e157' : '#8cc63f');
        circle.style.cssText = `animation: particleFloat ${(Math.random() * 8 + 6).toFixed(1)}s ${(Math.random() * 6).toFixed(1)}s ease-in-out infinite alternate;`;
        svg.appendChild(circle);
    }
    heroBg.appendChild(svg);

    if (!document.getElementById('particle-style')) {
        const style = document.createElement('style');
        style.id = 'particle-style';
        style.textContent = `
            @keyframes particleFloat {
                0%   { transform: translateY(0px) scale(1);     opacity: .2; }
                50%  { opacity: .65; }
                100% { transform: translateY(-24px) scale(1.2); opacity: .1; }
            }
        `;
        document.head.appendChild(style);
    }
}

// ================================================
// 7. ESPACIOS TABS
// ================================================
function initEspaciosTabs() {
    const tabs    = document.querySelectorAll('.etab');
    const panels  = document.querySelectorAll('.epanel');
    const prevBtn = document.getElementById('eprev');
    const nextBtn = document.getElementById('enext');
    const progBar = document.getElementById('eprogressBar');

    if (!tabs.length || !panels.length) return;

    let current    = 0;
    const total    = tabs.length;
    let timer;
    let isAnimating = false;

    function goTo(i) {
        if (isAnimating) return;
        if (i < 0) i = total - 1;
        if (i >= total) i = 0;
        if (i === current) return;

        isAnimating = true;
        const oldPanel = panels[current];
        const newPanel = panels[i];

        gsap.to(oldPanel, {
            opacity: 0, y: 10, duration: .2, ease: 'power1.in',
            onComplete: () => {
                oldPanel.classList.remove('active');
                tabs[current].classList.remove('active');
                tabs[current].setAttribute('aria-selected', 'false');

                current = i;

                newPanel.classList.add('active');
                tabs[current].classList.add('active');
                tabs[current].setAttribute('aria-selected', 'true');
                gsap.set(newPanel, { opacity: 0, y: 16 });

                gsap.to(newPanel, {
                    opacity: 1, y: 0, duration: .35, ease: 'power2.out',
                    onComplete: () => { isAnimating = false; }
                });

                if (progBar) progBar.style.width = ((current + 1) / total * 100) + '%';
                tabs[current].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
            }
        });
    }

    tabs.forEach((tab, i) => {
        tab.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
        tab.addEventListener('click', () => { resetTimer(); goTo(i); });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => { resetTimer(); goTo(current - 1); });
    if (nextBtn) nextBtn.addEventListener('click', () => { resetTimer(); goTo(current + 1); });

    function startTimer() { timer = setInterval(() => goTo(current + 1), 8000); }
    function stopTimer()  { clearInterval(timer); }
    function resetTimer() { stopTimer(); startTimer(); }

    const wrap = document.querySelector('.espacios-panels');
    if (wrap) {
        wrap.addEventListener('mouseenter', stopTimer);
        wrap.addEventListener('mouseleave', startTimer);
        let tx = 0;
        wrap.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
        wrap.addEventListener('touchend', e => {
            const dx = e.changedTouches[0].clientX - tx;
            if (Math.abs(dx) > 50) { resetTimer(); goTo(current + (dx < 0 ? 1 : -1)); }
        }, { passive: true });
    }

    gsap.set(panels[0], { opacity: 1, y: 0 });
    if (progBar) progBar.style.width = (1 / total * 100) + '%';
    startTimer();
}

// ================================================
// 8. STATS COUNTER
// ================================================
function initStatsCounter() {
    const stats = document.querySelectorAll('.stat-number');
    if (!stats.length) return;
    const sec = document.querySelector('.stats-section');
    if (!sec) return;

    let fired = false;
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting || fired) return;
            fired = true;
            io.disconnect();

            stats.forEach(el => {
                const txt   = el.textContent.trim();
                const plus  = txt.includes('+');
                const m2    = txt.includes('m²');
                if (txt.includes('/')) return; // 24/7

                const target = parseInt(txt.replace(/[^0-9]/g, ''));
                if (!target || isNaN(target)) return;

                const obj = { val: 0 };
                gsap.to(obj, {
                    val: target,
                    duration: 2,
                    ease: 'power2.out',
                    onUpdate() {
                        el.textContent = Math.ceil(obj.val) + (plus ? '+' : '') + (m2 ? 'm²' : '');
                    },
                    onComplete() {
                        el.textContent = target + (plus ? '+' : '') + (m2 ? 'm²' : '');
                    }
                });
            });
        });
    }, { threshold: .3 });

    io.observe(sec);
}

// ================================================
// 9. LAZY LOADING
// ================================================
function initLazyImages() {
    document.querySelectorAll('img:not([loading])').forEach((img, i) => {
        if (i >= 3) {
            img.setAttribute('loading', 'lazy');
            img.setAttribute('decoding', 'async');
        } else {
            img.setAttribute('fetchpriority', 'high');
        }
    });
}

// ================================================
// 10. GALERÍA LIGHTBOX
//
// BUG PRINCIPAL: el CSS declaraba display:flex en
// #lightbox-dialog sin condicionar al estado [open].
// El browser mostraba el <dialog> apenas se añadía al DOM
// porque tenía display:flex aunque no tuviera [open].
//
// FIX: separar en dos reglas:
//   #lightbox-dialog        → display:none  (siempre oculto)
//   #lightbox-dialog[open]  → display:flex  (visible al abrir)
//
// Otros bugs corregidos:
// - stopPropagation en prev/next para no cerrar al navegar
// - sin ripple dentro del dialog
// ================================================
function initGaleriaLightbox() {
    const items = document.querySelectorAll('.galeria-item');
    if (!items.length) return;

    if (!document.getElementById('lightbox-dialog')) {
        const dialog = document.createElement('dialog');
        dialog.id = 'lightbox-dialog';
        dialog.setAttribute('aria-modal', 'true');
        dialog.setAttribute('aria-label', 'Galería en pantalla completa');
        dialog.innerHTML = `
            <button class="lb-close" aria-label="Cerrar galería" title="Cerrar (Esc)">&times;</button>
            <button class="lb-prev"  aria-label="Imagen anterior">&#8592;</button>
            <button class="lb-next"  aria-label="Imagen siguiente">&#8594;</button>
            <figure class="lb-figure">
                <img class="lb-img" src="" alt="" />
                <figcaption class="lb-caption"></figcaption>
            </figure>
            <div class="lb-counter"></div>
        `;
        document.body.appendChild(dialog);
    }

    if (!document.getElementById('lb-styles')) {
        const style = document.createElement('style');
        style.id = 'lb-styles';
        style.textContent = `
            #lightbox-dialog {
                display: none;
                border: none;
                outline: none;
                padding: 0;
                margin: 0;
                max-width: 100%;
                max-height: 100%;
                width: 100%;
                height: 100%;
                background: rgba(9,9,9,.97);
                position: fixed;
                inset: 0;
            }
            #lightbox-dialog[open] {
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
            }
            #lightbox-dialog::backdrop {
                background: rgba(0,0,0,.85);
            }
            .lb-figure {
                max-width: min(90vw, 1100px);
                text-align: center;
                position: relative;
                z-index: 1;
            }
            .lb-img {
                max-height: 78vh;
                max-width: 100%;
                object-fit: contain;
                display: block;
                margin: 0 auto;
                animation: lbFadeIn .3s ease;
            }
            @keyframes lbFadeIn {
                from { opacity:0; transform:scale(.96); }
                to   { opacity:1; transform:scale(1); }
            }
            .lb-caption {
                color: rgba(240,240,240,.55);
                font-size: .8rem;
                margin-top: 14px;
                font-style: italic;
                letter-spacing: .05em;
                font-family: 'Space Grotesk', sans-serif;
            }
            .lb-close {
                position: absolute;
                top: 18px; right: 20px;
                background: rgba(9,9,9,.6);
                border: 1px solid rgba(240,240,240,.25);
                color: #f0f0f0;
                font-size: 1.6rem;
                width: 44px; height: 44px;
                cursor: pointer;
                display: flex; align-items: center; justify-content: center;
                transition: all .2s ease;
                z-index: 2;
            }
            .lb-close:hover { background: #8cc63f; color: #090909; border-color: #8cc63f; }
            .lb-prev, .lb-next {
                position: absolute;
                top: 50%; transform: translateY(-50%);
                background: rgba(9,9,9,.5);
                border: 1px solid rgba(140,198,63,.35);
                color: #8cc63f;
                font-size: 1.4rem;
                width: 48px; height: 48px;
                cursor: pointer;
                display: flex; align-items: center; justify-content: center;
                transition: all .2s ease;
                z-index: 2;
            }
            .lb-prev { left: 20px; }
            .lb-next { right: 20px; }
            .lb-prev:hover, .lb-next:hover {
                background: rgba(140,198,63,.2);
                border-color: #8cc63f;
            }
            .lb-counter {
                position: absolute;
                bottom: 18px; left: 50%; transform: translateX(-50%);
                color: rgba(240,240,240,.38);
                font-size: .72rem; font-weight: 700;
                letter-spacing: .14em; text-transform: uppercase;
                font-family: 'Space Grotesk', sans-serif;
                white-space: nowrap;
            }
            @media (max-width: 600px) {
                .lb-prev { left: 6px; width: 38px; height: 38px; font-size: 1.1rem; }
                .lb-next { right: 6px; width: 38px; height: 38px; font-size: 1.1rem; }
                .lb-close { top: 10px; right: 10px; }
            }
        `;
        document.head.appendChild(style);
    }

    const dialog  = document.getElementById('lightbox-dialog');
    const lbImg   = dialog.querySelector('.lb-img');
    const lbCap   = dialog.querySelector('.lb-caption');
    const lbCount = dialog.querySelector('.lb-counter');
    const lbClose = dialog.querySelector('.lb-close');
    const lbPrev  = dialog.querySelector('.lb-prev');
    const lbNext  = dialog.querySelector('.lb-next');

    let currentIdx = 0;

    const srcs = Array.from(items).map(item => ({
        src: item.querySelector('img')?.src || '',
        alt: item.querySelector('img')?.alt || ''
    }));

    function openAt(idx) {
        currentIdx = ((idx % srcs.length) + srcs.length) % srcs.length;
        lbImg.src           = srcs[currentIdx].src;
        lbImg.alt           = srcs[currentIdx].alt;
        lbCap.textContent   = srcs[currentIdx].alt;
        lbCount.textContent = `${currentIdx + 1} / ${srcs.length}`;
        dialog.showModal();
        document.body.style.overflow = 'hidden';
    }

    function closeDialog() {
        dialog.close();
        document.body.style.overflow = '';
    }

    lbClose.addEventListener('click', closeDialog);
    lbPrev.addEventListener('click', e => { e.stopPropagation(); openAt(currentIdx - 1); });
    lbNext.addEventListener('click', e => { e.stopPropagation(); openAt(currentIdx + 1); });

    // Click en el fondo (no en la figura) cierra
    dialog.addEventListener('click', e => {
        if (e.target === dialog) closeDialog();
    });

    dialog.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') openAt(currentIdx + 1);
        if (e.key === 'ArrowLeft')  openAt(currentIdx - 1);
    });

    // Swipe mobile
    let lbTx = 0;
    dialog.addEventListener('touchstart', e => { lbTx = e.touches[0].clientX; }, { passive: true });
    dialog.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - lbTx;
        if (Math.abs(dx) > 55) openAt(currentIdx + (dx < 0 ? 1 : -1));
    }, { passive: true });

    items.forEach((item, i) => {
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.setAttribute('aria-label', `Ver imagen: ${srcs[i].alt}`);
        item.addEventListener('click', () => openAt(i));
        item.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openAt(i); }
        });
    });
}

// ================================================
// 11. FORMULARIO DE CONTACTO
// ================================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        const nombre  = document.getElementById('nombre')?.value.trim();
        const email   = document.getElementById('email')?.value.trim();
        const tel     = document.getElementById('telefono')?.value.trim();
        const tipo    = document.getElementById('tipo-evento')?.value;
        const fecha   = document.getElementById('fecha')?.value;
        const mensaje = document.getElementById('mensaje')?.value.trim();
        const msgEl   = document.getElementById('formMsg');

        if (!nombre || !email || !tel || !tipo) {
            showMsg(msgEl, 'Por favor completa todos los campos requeridos.', 'error');
            const btn = form.querySelector('button[type="submit"]');
            gsap.fromTo(btn, { x: -8 }, { x: 0, duration: .4, ease: 'elastic.out(1, .3)' });
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showMsg(msgEl, 'Por favor ingresa un email válido.', 'error');
            return;
        }

        const btn = form.querySelector('button[type="submit"]');
        btn.disabled = true;
        btn.innerHTML = '<span>Enviando...</span><i class="fas fa-spinner fa-spin"></i>';

        try {
            await new Promise(r => setTimeout(r, 1400));
            showMsg(msgEl, '¡Gracias! Te contactaremos pronto.', 'success');
            form.reset();

            const wa = `https://wa.me/573104889023?text=${encodeURIComponent(
                `Hola Bodega 17! Soy ${nombre}.\nEvento: ${tipo}${fecha ? '\nFecha: ' + fecha : ''}${mensaje ? '\nMensaje: ' + mensaje : ''}\nEmail: ${email} | Tel: ${tel}`
            )}`;
            setTimeout(() => window.open(wa, '_blank'), 1200);

        } catch {
            showMsg(msgEl, 'Error al enviar. Intenta nuevamente.', 'error');
        } finally {
            btn.disabled = false;
            btn.innerHTML = '<span>Enviar solicitud</span><i class="fas fa-paper-plane"></i>';
        }
    });

    function showMsg(el, text, type) {
        if (!el) return;
        el.textContent = text;
        el.className   = 'form-msg ' + type;
        setTimeout(() => { el.className = 'form-msg'; el.textContent = ''; }, 6000);
    }
}

// ================================================
// 12. NAV HIGHLIGHT
// ================================================
function initHighlightNav() {
    const sections = document.querySelectorAll('section[id]');
    const links    = document.querySelectorAll('.nav-link');
    if (!sections.length || !links.length) return;

    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            links.forEach(l => {
                l.classList.toggle('active', l.getAttribute('href') === '#' + id);
            });
        });
    }, {
        threshold: 0.25,
        rootMargin: '-80px 0px -55% 0px'
    });

    sections.forEach(s => io.observe(s));
}

// ================================================
// 13. MAGNETIC BUTTONS
// ================================================
function initMagneticButtons() {
    document.querySelectorAll('.btn-primary, .btn-secondary, .btn-primary-nav').forEach(btn => {
        btn.addEventListener('mousemove', e => {
            const r = btn.getBoundingClientRect();
            const x = e.clientX - r.left - r.width  / 2;
            const y = e.clientY - r.top  - r.height / 2;
            gsap.to(btn, { x: x * .15, y: y * .15, duration: .3, ease: 'power2.out' });
        });
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, { x: 0, y: 0, duration: .5, ease: 'elastic.out(1,.4)' });
        });
    });
}

// ================================================
// 14. CUSTOM CURSOR
// ================================================
function initCustomCursor() {
    const c = document.createElement('div'); c.className = 'custom-cursor';
    const f = document.createElement('div'); f.className = 'custom-cursor-follower';
    document.body.appendChild(c);
    document.body.appendChild(f);

    let mx = 0, my = 0;

    document.addEventListener('mousemove', e => {
        mx = e.clientX;
        my = e.clientY;
        c.style.transform = `translate(${mx - 4}px, ${my - 4}px)`;
    });

    gsap.ticker.add(() => {
        gsap.to(f, { left: mx, top: my, duration: .55, ease: 'power2.out', overwrite: true });
    });

    const sel = 'a, button, input, textarea, select, .evento-card, .galeria-item, .etab, .econtrol';
    document.querySelectorAll(sel).forEach(el => {
        el.addEventListener('mouseenter', () => { c.classList.add('hover'); f.classList.add('hover'); });
        el.addEventListener('mouseleave', () => { c.classList.remove('hover'); f.classList.remove('hover'); });
    });
}

// ================================================
// 15. GLOW + RIPPLE
// ================================================
function initGlowEffect() {
    const g = document.createElement('div');
    g.className = 'mouse-glow';
    document.body.appendChild(g);
    document.addEventListener('mousemove', e => {
        gsap.to(g, { left: e.clientX, top: e.clientY, duration: .9, ease: 'power2.out', overwrite: true });
    });
}

function initRippleEffect() {
    document.addEventListener('click', e => {
        if (e.target.closest('#lightbox-dialog')) return; // no ripple dentro del lightbox
        const r = document.createElement('div');
        r.className  = 'ripple-effect';
        r.style.left = e.clientX + 'px';
        r.style.top  = e.clientY + 'px';
        document.body.appendChild(r);
        setTimeout(() => r.remove(), 1000);
    });
}

// ================================================
// CONSOLE BRANDING
// ================================================
console.log('%c BODEGA 17 ', 'font-size:20px;font-weight:bold;color:#8cc63f;background:#000;padding:8px;');
console.log('%cLocaciones & Complejo Artístico · Bogotá', 'font-size:13px;color:#8cc63f;');
console.log('%cv2.1 — bugs corregidos', 'font-size:11px;color:#555;');
