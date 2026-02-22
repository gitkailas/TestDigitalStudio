/* =====================================================
   AIQ DIGITAL STUDIO — CUSTOM CURSOR
   ===================================================== */

(function () {
    'use strict';

    // Don't init on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    const cursor = document.querySelector('.custom-cursor');
    const dot = document.querySelector('.cursor-dot');

    if (!cursor || !dot) return;

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let dotX = 0, dotY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animate() {
        // Smooth lerp for outer cursor
        cursorX += (mouseX - cursorX) * 0.12;
        cursorY += (mouseY - cursorY) * 0.12;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';

        // Faster follow for dot
        dotX += (mouseX - dotX) * 0.5;
        dotY += (mouseY - dotY) * 0.5;
        dot.style.left = dotX + 'px';
        dot.style.top = dotY + 'px';

        requestAnimationFrame(animate);
    }

    animate();

    // Hoverable elements
    const hoverableSelectors = 'a, button, .btn, .filter-btn, .gallery-tab, .theme-btn, .menu-toggle, input, textarea, .service-card, .testimonial-dot';
    const viewableSelectors = '.portfolio-item, .gallery-item';

    document.querySelectorAll(hoverableSelectors).forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hovering');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hovering');
        });
    });

    document.querySelectorAll(viewableSelectors).forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('viewing');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('viewing');
        });
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        dot.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        dot.style.opacity = '1';
    });
})();
