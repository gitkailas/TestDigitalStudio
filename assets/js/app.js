/* =====================================================
   AIQ DIGITAL STUDIO — MAIN APPLICATION
   ===================================================== */

(function () {
    'use strict';

    // =====================================================
    // DATA STORE (reads from localStorage if admin has set data)
    // =====================================================

    const DEFAULT_DATA = {
        siteSettings: {
            studioName: 'AIQ Digital Studio',
            tagline: 'Where Vision Meets Light',
            heroSubtext: 'We craft cinematic stories through the lens — capturing moments that become timeless art.',
            heroVideoUrl: '',
            email: 'hello@aiqdigitalstudio.com',
            phone: '+91 98765 43210',
            address: 'Creative Hub, Film City Road, Mumbai, India',
            instagram: '#',
            youtube: '#',
            facebook: '#',
            whatsapp: '#'
        },
        heroSlides: [
            { id: 1, src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80', alt: 'Wedding Photography' },
            { id: 2, src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1920&q=80', alt: 'Grand Celebration' },
            { id: 3, src: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1920&q=80', alt: 'Intimate Moments' }
        ],
        portfolio: [
            { id: 1, title: 'Eternal Vows', category: 'wedding', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80', description: 'A dreamy destination wedding in Udaipur' },
            { id: 2, title: 'Golden Hour Love', category: 'pre-wedding', image: 'https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=800&q=80', description: 'Pre-wedding shoot at sunset beach' },
            { id: 3, title: 'Urban Portraits', category: 'photoshoot', image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80', description: 'Contemporary portrait session' },
            { id: 4, title: 'Product Elegance', category: 'product', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80', description: 'Luxury watch product photography' },
            { id: 5, title: 'Royal Celebration', category: 'wedding', image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80', description: 'Grand Indian wedding celebration' },
            { id: 6, title: 'Couple Goals', category: 'pre-wedding', image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80', description: 'Romantic pre-wedding in the mountains' },
            { id: 7, title: 'Fashion Forward', category: 'photoshoot', image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80', description: 'High fashion outdoor shoot' },
            { id: 8, title: 'Brand Stories', category: 'product', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80', description: 'Headphones product campaign' },
            { id: 9, title: 'Sacred Moments', category: 'wedding', image: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80', description: 'Intimate ceremony capture' }
        ],
        services: [
            { id: 1, icon: '💒', title: 'Wedding Photography & Videography', description: 'Capturing every emotion, every tear of joy, every dance move — your wedding story told through cinematic artistry.', features: ['Full-day coverage', 'Cinematic 4K video', 'Drone shots', 'Same-day edit'] },
            { id: 2, icon: '💑', title: 'Pre-Wedding Photography & Videography', description: 'Romantic, candid, and creative shoots that celebrate your love before the big day.', features: ['Location scouting', 'Concept shoots', 'Music videos', 'Mood boards'] },
            { id: 3, icon: '📸', title: 'Photoshoot & Video (Indoor/Outdoor)', description: 'Professional portraits, family shoots, maternity, and personal branding — indoor studio or any outdoor location.', features: ['Studio lighting', 'Outdoor natural light', 'Post-processing', 'Quick delivery'] },
            { id: 4, icon: '🎁', title: 'Product Photography', description: 'E-commerce ready product images that sell — clean, styled, and conversion-optimized.', features: ['White background', 'Lifestyle shots', '360° views', 'Color accuracy'] }
        ],
        galleries: {
            candid: [
                { id: 1, src: 'https://images.unsplash.com/photo-1529635612115-7caeb8681e04?w=600&q=80', caption: 'Fleeting Smile' },
                { id: 2, src: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600&q=80', caption: 'Dance of Joy' },
                { id: 3, src: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80', caption: 'Celebration' },
                { id: 4, src: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&q=80', caption: 'Laughter' },
                { id: 5, src: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=600&q=80', caption: 'Together' },
                { id: 6, src: 'https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=600&q=80', caption: 'Unposed Beauty' }
            ],
            portrait: [
                { id: 1, src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80', caption: 'Dramatic Light' },
                { id: 2, src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80', caption: 'Soft Gaze' },
                { id: 3, src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80', caption: 'Character' },
                { id: 4, src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80', caption: 'Bold Colors' },
                { id: 5, src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80', caption: 'Shadows' },
                { id: 6, src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80', caption: 'Golden Frame' }
            ],
            architectural: [
                { id: 1, src: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80', caption: 'Modern Lines' },
                { id: 2, src: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=600&q=80', caption: 'Glass & Steel' },
                { id: 3, src: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?w=600&q=80', caption: 'Heritage' },
                { id: 4, src: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=600&q=80', caption: 'Symmetry' },
                { id: 5, src: 'https://images.unsplash.com/photo-1481026469463-66327c86e544?w=600&q=80', caption: 'Perspective' },
                { id: 6, src: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=600&q=80', caption: 'Skyward' }
            ],
            landscape: [
                { id: 1, src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80', caption: 'Mountain Dawn' },
                { id: 2, src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&q=80', caption: 'Misty Forest' },
                { id: 3, src: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600&q=80', caption: 'Waterfall' },
                { id: 4, src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80', caption: 'Valley Light' },
                { id: 5, src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&q=80', caption: 'Lake Reflections' },
                { id: 6, src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&q=80', caption: 'Starry Night' }
            ],
            abstract: [
                { id: 1, src: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&q=80', caption: 'Color Burst' },
                { id: 2, src: 'https://images.unsplash.com/photo-1550859492-d5da9d8e45f3?w=600&q=80', caption: 'Fluid Motion' },
                { id: 3, src: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=600&q=80', caption: 'Light Traces' },
                { id: 4, src: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=600&q=80', caption: 'Geometry' },
                { id: 5, src: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=600&q=80', caption: 'Bokeh Dreams' },
                { id: 6, src: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=600&q=80', caption: 'Paint Flow' }
            ]
        },
        testimonials: [
            { id: 1, quote: "AIQ Digital Studio didn't just photograph our wedding — they turned it into a masterpiece. Every frame tells our love story perfectly.", name: 'Priya & Rahul', role: 'Wedding Couple', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', stars: 5 },
            { id: 2, quote: "The pre-wedding shoot was beyond our imagination. They found locations and angles we never thought possible. Absolutely magical!", name: 'Ananya & Vikram', role: 'Pre-Wedding Clients', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', stars: 5 },
            { id: 3, quote: "Our product photos went from average to extraordinary. Sales increased 40% after using their product photography. Worth every penny!", name: 'Deepak Sharma', role: 'E-commerce Brand Owner', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80', stars: 5 }
        ],
        caseStudies: [
            {
                id: 1,
                title: 'The Royal Wedding of Meera & Arjun',
                image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80',
                problem: 'A 3-day grand wedding across 5 venues in Jaipur — the couple wanted every ritual, every emotion captured cinematically without being intrusive.',
                process: 'We deployed a 6-person team with 12 cameras, 2 drones, and wireless audio. Pre-planned shot lists for each ceremony while keeping 2 photographers dedicated to candid moments.',
                solution: 'Delivered a 15-minute cinematic film, 2000+ edited photos, and a same-day edit that played at the reception — leaving guests speechless.'
            },
            {
                id: 2,
                title: 'Brand Launch: Artisan Jewelry Co.',
                image: 'https://images.unsplash.com/photo-1515562141589-67f0d0d23def?w=900&q=80',
                problem: 'A startup jewelry brand needed premium product photos on a tight budget that could compete with established luxury brands online.',
                process: 'Created custom lighting setups for each piece, used macro photography for detail shots, and styled lifestyle scenes with curated props and models.',
                solution: '150+ e-commerce ready images, 20 lifestyle shots, and a 30-second brand video — the website launch drove 3x their expected first-month sales.'
            }
        ]
    };

    function getData() {
        const stored = localStorage.getItem('aiq-ds-data');
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (e) {
                return DEFAULT_DATA;
            }
        }
        return DEFAULT_DATA;
    }

    // =====================================================
    // LOADING SCREEN
    // =====================================================

    function initLoader() {
        const loader = document.querySelector('.loader');
        if (!loader) return;

        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('hidden');
                document.body.style.overflow = '';
            }, 2200);
        });
    }

    // =====================================================
    // HERO SLIDESHOW
    // =====================================================

    function initHeroSlideshow() {
        const data = getData();
        const slides = data.heroSlides || [];
        const container = document.getElementById('heroSlideshow');
        if (!container || slides.length === 0) return;

        // Mark that we have slides (hides gradient fallback)
        container.classList.add('has-slides');

        // Insert slide elements before the gradient
        const gradientEl = container.querySelector('.hero-gradient-bg');
        slides.forEach((slide, i) => {
            const div = document.createElement('div');
            div.className = 'hero-slide' + (i === 0 ? ' active' : '');
            div.innerHTML = `<img src="${slide.src}" alt="${slide.alt || 'Hero Slide'}" loading="${i === 0 ? 'eager' : 'lazy'}">`;
            container.insertBefore(div, gradientEl);
        });

        // Only show dots if more than 1 slide
        if (slides.length > 1) {
            const dotsDiv = document.createElement('div');
            dotsDiv.className = 'hero-slide-dots';
            dotsDiv.innerHTML = slides.map((_, i) =>
                `<button class="hero-slide-dot${i === 0 ? ' active' : ''}" data-index="${i}" aria-label="Slide ${i + 1}"></button>`
            ).join('');
            // Append dots to the hero section (outside slideshow but inside hero)
            container.parentElement.appendChild(dotsDiv);

            let current = 0;
            const slideEls = container.querySelectorAll('.hero-slide');
            const dotEls = dotsDiv.querySelectorAll('.hero-slide-dot');

            function goToSlide(index) {
                slideEls[current].classList.remove('active');
                dotEls[current].classList.remove('active');
                current = index;
                slideEls[current].classList.add('active');
                dotEls[current].classList.add('active');
            }

            // Auto-advance every 5 seconds
            let timer = setInterval(() => {
                goToSlide((current + 1) % slides.length);
            }, 5000);

            // Click dots to navigate
            dotsDiv.addEventListener('click', (e) => {
                const dot = e.target.closest('.hero-slide-dot');
                if (!dot) return;
                clearInterval(timer);
                goToSlide(parseInt(dot.dataset.index));
                timer = setInterval(() => {
                    goToSlide((current + 1) % slides.length);
                }, 5000);
            });
        }
    }

    // =====================================================
    // MOBILE MENU
    // =====================================================

    function initMobileMenu() {
        const toggle = document.querySelector('.menu-toggle');
        const navLinks = document.querySelector('.nav-links');
        if (!toggle || !navLinks) return;

        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
            navLinks.classList.toggle('open');
        });

        // Close on link click
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                toggle.classList.remove('active');
                navLinks.classList.remove('open');
            });
        });
    }

    // =====================================================
    // PORTFOLIO FILTER
    // =====================================================

    function initPortfolio() {
        const data = getData();
        const grid = document.querySelector('.portfolio-grid');
        const filterBtns = document.querySelectorAll('.filter-btn');
        if (!grid) return;

        function renderPortfolio(filter = 'all') {
            const items = filter === 'all'
                ? data.portfolio
                : data.portfolio.filter(p => p.category === filter);

            grid.innerHTML = items.map((item, i) => `
        <div class="portfolio-item parallax-tilt animate-on-scroll" data-index="${i}" style="animation-delay: ${i * 0.1}s">
          <img src="${item.image}" alt="${item.title}" loading="lazy">
          <div class="portfolio-overlay">
            <span class="tag">${item.category}</span>
            <h4>${item.title}</h4>
            <p>${item.description}</p>
          </div>
        </div>
      `).join('');

            // Reinit animations and cursor for new elements
            initNewElements();
        }

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderPortfolio(btn.dataset.filter);
            });
        });

        renderPortfolio();
    }

    // =====================================================
    // GALLERY TABS
    // =====================================================

    function initGallery() {
        const data = getData();
        const tabs = document.querySelectorAll('.gallery-tab');
        const container = document.querySelector('.gallery-grid-container');
        if (!container) return;

        function renderGallery(category) {
            const photos = data.galleries[category] || [];
            container.innerHTML = `
        <div class="gallery-masonry stagger-children">
          ${photos.map(photo => `
            <div class="gallery-item" data-src="${photo.src}">
              <img src="${photo.src}" alt="${photo.caption}" loading="lazy">
              <div class="gallery-item-overlay">
                <span>${photo.caption}</span>
              </div>
            </div>
          `).join('')}
        </div>
      `;
            initNewElements();
            // Trigger stagger
            setTimeout(() => {
                container.querySelector('.stagger-children')?.classList.add('visible');
            }, 100);
        }

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                renderGallery(tab.dataset.category);
            });
        });

        // Render default
        renderGallery('candid');
    }

    // =====================================================
    // SERVICES
    // =====================================================

    function initServices() {
        const data = getData();
        const grid = document.querySelector('.services-grid');
        if (!grid) return;

        grid.innerHTML = data.services.map((service, i) => `
      <div class="service-card glass-card animate-on-scroll" style="animation-delay: ${i * 0.1}s">
        <div class="service-icon">${service.icon}</div>
        <h3>${service.title}</h3>
        <p>${service.description}</p>
        <div class="service-features">
          ${service.features.map(f => `<span class="feature-tag">${f}</span>`).join('')}
        </div>
        <span class="learn-more">Explore →</span>
      </div>
    `).join('');

        initNewElements();
    }

    // =====================================================
    // CASE STUDIES
    // =====================================================

    function initCaseStudies() {
        const data = getData();
        const grid = document.querySelector('.case-studies-grid');
        if (!grid) return;

        grid.innerHTML = data.caseStudies.map((cs, i) => `
      <div class="case-study animate-on-scroll">
        <div class="case-study-image image-reveal">
          <img src="${cs.image}" alt="${cs.title}" loading="lazy">
        </div>
        <div class="case-study-content">
          <h3>${cs.title}</h3>
          <div class="case-study-steps">
            <div class="case-study-step">
              <div class="step-icon">01</div>
              <div>
                <h4>The Challenge</h4>
                <p>${cs.problem}</p>
              </div>
            </div>
            <div class="case-study-step">
              <div class="step-icon">02</div>
              <div>
                <h4>Our Process</h4>
                <p>${cs.process}</p>
              </div>
            </div>
            <div class="case-study-step">
              <div class="step-icon">03</div>
              <div>
                <h4>The Result</h4>
                <p>${cs.solution}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `).join('');

        initNewElements();
    }

    // =====================================================
    // TESTIMONIALS CAROUSEL
    // =====================================================

    function initTestimonials() {
        const data = getData();
        const track = document.querySelector('.testimonials-track');
        const dotsContainer = document.querySelector('.testimonial-dots');
        if (!track || !dotsContainer) return;

        let current = 0;
        const total = data.testimonials.length;

        track.innerHTML = data.testimonials.map(t => `
      <div class="testimonial-card">
        <div class="testimonial-quote">${t.quote}</div>
        <div class="testimonial-author">
          <img src="${t.image}" alt="${t.name}">
          <div class="testimonial-info">
            <h4>${t.name}</h4>
            <span>${t.role}</span>
            <div class="testimonial-stars">${'★'.repeat(t.stars)}${'☆'.repeat(5 - t.stars)}</div>
          </div>
        </div>
      </div>
    `).join('');

        dotsContainer.innerHTML = data.testimonials.map((_, i) => `
      <button class="testimonial-dot ${i === 0 ? 'active' : ''}" data-index="${i}"></button>
    `).join('');

        function goTo(index) {
            current = index;
            track.style.transform = `translateX(-${current * 100}%)`;
            dotsContainer.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
                dot.classList.toggle('active', i === current);
            });
        }

        dotsContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('testimonial-dot')) {
                goTo(parseInt(e.target.dataset.index));
            }
        });

        // Auto-rotate
        setInterval(() => {
            goTo((current + 1) % total);
        }, 5000);
    }

    // =====================================================
    // LIGHTBOX
    // =====================================================

    function initLightbox() {
        const lightbox = document.getElementById('lightbox');
        if (!lightbox) return;

        const lightboxImg = lightbox.querySelector('img');
        const closeBtn = lightbox.querySelector('.lightbox-close');
        const prevBtn = lightbox.querySelector('.lightbox-prev');
        const nextBtn = lightbox.querySelector('.lightbox-next');

        let currentImages = [];
        let currentIndex = 0;

        document.addEventListener('click', (e) => {
            const item = e.target.closest('.gallery-item, .portfolio-item');
            if (!item) return;

            const img = item.querySelector('img');
            if (!img) return;

            // Gather all visible images from same parent
            const parent = item.parentElement;
            currentImages = Array.from(parent.querySelectorAll('img')).map(i => i.src);
            currentIndex = currentImages.indexOf(img.src);

            lightboxImg.src = img.src;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }

        closeBtn?.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        prevBtn?.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
            lightboxImg.src = currentImages[currentIndex];
        });

        nextBtn?.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % currentImages.length;
            lightboxImg.src = currentImages[currentIndex];
        });

        // Keyboard nav
        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') prevBtn?.click();
            if (e.key === 'ArrowRight') nextBtn?.click();
        });
    }

    // =====================================================
    // SITE SETTINGS
    // =====================================================

    function applySiteSettings() {
        const data = getData();
        const s = data.siteSettings;

        // Update text content where data attributes exist
        document.querySelectorAll('[data-setting]').forEach(el => {
            const key = el.dataset.setting;
            if (s[key]) {
                if (el.tagName === 'A') {
                    el.href = s[key];
                } else {
                    el.textContent = s[key];
                }
            }
        });
    }

    // =====================================================
    // HELPERS
    // =====================================================

    function initNewElements() {
        // Re-init scroll observers for dynamically added elements
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { rootMargin: '0px 0px -50px 0px', threshold: 0.1 });

        document.querySelectorAll('.animate-on-scroll:not(.visible), .stagger-children:not(.visible), .image-reveal:not(.visible)').forEach(el => {
            observer.observe(el);
        });

        // Re-init parallax tilt
        document.querySelectorAll('.parallax-tilt').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / centerY * -6;
                const rotateY = (x - centerX) / centerX * 6;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            });
        });

        // Re-init cursor for new elements
        const cursor = document.querySelector('.custom-cursor');
        if (cursor) {
            document.querySelectorAll('.portfolio-item, .gallery-item').forEach(el => {
                el.addEventListener('mouseenter', () => cursor.classList.add('viewing'));
                el.addEventListener('mouseleave', () => cursor.classList.remove('viewing'));
            });
        }
    }

    // =====================================================
    // CONTACT FORM
    // =====================================================

    function initContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);

            // Simple validation
            if (!data.name || !data.email || !data.message) {
                showToast('Please fill in all required fields', 'error');
                return;
            }

            // In a real app, this would send to a backend or Formspree
            showToast('Thank you! Your message has been sent. We\'ll get back to you soon.', 'success');
            form.reset();
        });
    }

    function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
      <span>${message}</span>
      <button onclick="this.parentElement.remove()">✕</button>
    `;
        toast.style.cssText = `
      position: fixed;
      bottom: 30px;
      right: 30px;
      padding: 16px 24px;
      background: ${type === 'success' ? 'rgba(107, 203, 119, 0.95)' : type === 'error' ? 'rgba(255, 107, 107, 0.95)' : 'rgba(0, 240, 255, 0.95)'};
      color: #000;
      border-radius: 12px;
      font-weight: 600;
      z-index: 10000;
      display: flex;
      align-items: center;
      gap: 12px;
      animation: fadeInUp 0.3s ease;
      backdrop-filter: blur(10px);
    `;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 4000);
    }

    // Make showToast globally accessible for admin
    window.showToast = showToast;

    // =====================================================
    // INIT
    // =====================================================

    function init() {
        initLoader();
        initMobileMenu();
        applySiteSettings();
        initHeroSlideshow();
        initPortfolio();
        initServices();
        initGallery();
        initCaseStudies();
        initTestimonials();
        initLightbox();
        initContactForm();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
