/* =====================================================
   AIQ DIGITAL STUDIO — ADMIN PANEL
   ===================================================== */

(function () {
  'use strict';

  const ADMIN_USER = 'admin';
  const ADMIN_PASS = 'Admin!@2026';
  const AUTH_KEY = 'aiq-ds-admin-auth';
  const DATA_KEY = 'aiq-ds-data';

  // =====================================================
  // DEFAULT DATA (same as app.js)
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
      { id: 1, icon: '💒', title: 'Wedding Photography & Videography', description: 'Capturing every emotion, every tear of joy, every dance move.', features: ['Full-day coverage', 'Cinematic 4K video', 'Drone shots', 'Same-day edit'] },
      { id: 2, icon: '💑', title: 'Pre-Wedding Photography & Videography', description: 'Romantic and creative shoots celebrating your love.', features: ['Location scouting', 'Concept shoots', 'Music videos', 'Mood boards'] },
      { id: 3, icon: '📸', title: 'Photoshoot & Video (Indoor/Outdoor)', description: 'Professional portraits, family shoots, and personal branding.', features: ['Studio lighting', 'Outdoor natural light', 'Post-processing', 'Quick delivery'] },
      { id: 4, icon: '🎁', title: 'Product Photography', description: 'E-commerce ready product images that sell.', features: ['White background', 'Lifestyle shots', '360° views', 'Color accuracy'] }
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
      { id: 1, quote: "AIQ Digital Studio turned our wedding into a masterpiece. Every frame tells our love story perfectly.", name: 'Priya & Rahul', role: 'Wedding Couple', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', stars: 5 },
      { id: 2, quote: "The pre-wedding shoot was beyond our imagination. Absolutely magical!", name: 'Ananya & Vikram', role: 'Pre-Wedding Clients', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', stars: 5 },
      { id: 3, quote: "Our product photos went from average to extraordinary. Sales increased 40%!", name: 'Deepak Sharma', role: 'E-commerce Brand Owner', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80', stars: 5 }
    ],
    caseStudies: [
      {
        id: 1,
        title: 'The Royal Wedding of Meera & Arjun',
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80',
        problem: 'A 3-day grand wedding across 5 venues — needed cinematic capture without being intrusive.',
        process: 'Deployed 6-person team with 12 cameras, 2 drones, and wireless audio.',
        solution: 'Delivered 15-min cinematic film, 2000+ edited photos, and same-day edit.'
      },
      {
        id: 2,
        title: 'Brand Launch: Artisan Jewelry Co.',
        image: 'https://images.unsplash.com/photo-1515562141589-67f0d0d23def?w=900&q=80',
        problem: 'Startup jewelry brand needed premium product photos on a tight budget.',
        process: 'Custom lighting setups, macro photography, styled lifestyle scenes.',
        solution: '150+ e-commerce images, 20 lifestyle shots, 30-second brand video.'
      }
    ]
  };

  // =====================================================
  // DATA HELPERS
  // =====================================================

  function getData() {
    const stored = localStorage.getItem(DATA_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return JSON.parse(JSON.stringify(DEFAULT_DATA));
      }
    }
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }

  function saveData(data) {
    localStorage.setItem(DATA_KEY, JSON.stringify(data));
  }

  function getNextId(arr) {
    if (!arr || arr.length === 0) return 1;
    return Math.max(...arr.map(i => i.id)) + 1;
  }

  // =====================================================
  // AUTH
  // =====================================================

  function isAuthenticated() {
    return sessionStorage.getItem(AUTH_KEY) === 'true';
  }

  function initAuth() {
    const loginSection = document.getElementById('loginSection');
    const dashboard = document.getElementById('dashboard');
    const loginForm = document.getElementById('loginForm');
    const loginError = document.getElementById('loginError');

    if (isAuthenticated()) {
      loginSection.style.display = 'none';
      dashboard.classList.add('active');
      initDashboard();
      return;
    }

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;

      if (username === ADMIN_USER && password === ADMIN_PASS) {
        sessionStorage.setItem(AUTH_KEY, 'true');
        loginSection.style.display = 'none';
        dashboard.classList.add('active');
        initDashboard();
      } else {
        loginError.classList.add('show');
        loginError.textContent = 'Invalid credentials. Please try again.';
        setTimeout(() => loginError.classList.remove('show'), 3000);
      }
    });
  }

  function logout() {
    sessionStorage.removeItem(AUTH_KEY);
    location.reload();
  }

  // =====================================================
  // DASHBOARD
  // =====================================================

  let currentPanel = 'overview';
  let currentEditType = null;
  let currentEditId = null;

  function initDashboard() {
    initSidebar();
    renderOverview();
    renderHeroSlides();
    renderPortfolio();
    renderGalleries();
    renderServices();
    renderTestimonials();
    renderCaseStudies();
    renderSettings();
    initModal();
    initExportImport();
  }

  function initSidebar() {
    document.querySelectorAll('.sidebar-link[data-panel]').forEach(link => {
      link.addEventListener('click', () => {
        currentPanel = link.dataset.panel;
        document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
        document.getElementById(`panel-${currentPanel}`)?.classList.add('active');
      });
    });
  }

  // =====================================================
  // OVERVIEW
  // =====================================================

  function renderOverview() {
    const data = getData();
    const totalGalleryPhotos = Object.values(data.galleries).reduce((sum, arr) => sum + arr.length, 0);

    document.getElementById('statPortfolio').textContent = data.portfolio.length;
    document.getElementById('statGallery').textContent = totalGalleryPhotos;
    document.getElementById('statServices').textContent = data.services.length;
    document.getElementById('statTestimonials').textContent = data.testimonials.length;
  }

  // =====================================================
  // HERO SLIDES CRUD
  // =====================================================

  function renderHeroSlides() {
    const data = getData();
    const slides = data.heroSlides || [];
    const tbody = document.getElementById('heroSlidesTable');
    const addBtn = document.getElementById('addHeroSlideBtn');
    if (!tbody) return;

    if (addBtn) {
      addBtn.style.display = slides.length >= 5 ? 'none' : '';
    }

    tbody.innerHTML = slides.map((slide, i) => `
      <tr>
        <td><img src="${slide.src}" alt="${slide.alt}" style="height:60px; width:120px; object-fit:cover; border-radius:6px;"></td>
        <td>${slide.alt || 'Slide ' + (i + 1)}</td>
        <td>${i + 1} / ${slides.length}</td>
        <td class="actions">
          <button class="btn-edit" onclick="adminEditHeroSlide(${slide.id})">Edit</button>
          <button class="btn-delete" onclick="adminDeleteHeroSlide(${slide.id})">Delete</button>
        </td>
      </tr>
    `).join('');
  }

  window.adminAddHeroSlide = function () {
    const data = getData();
    if ((data.heroSlides || []).length >= 5) {
      showAdminToast('Maximum 5 hero slides allowed', 'error');
      return;
    }
    currentEditType = 'heroslide';
    currentEditId = null;
    openModal('Add Hero Slide', { src: '', alt: '' });
  };

  window.adminEditHeroSlide = function (id) {
    const data = getData();
    const item = (data.heroSlides || []).find(s => s.id === id);
    if (!item) return;
    currentEditType = 'heroslide';
    currentEditId = id;
    openModal('Edit Hero Slide', item);
  };

  window.adminDeleteHeroSlide = function (id) {
    if (!confirm('Delete this hero slide?')) return;
    const data = getData();
    data.heroSlides = (data.heroSlides || []).filter(s => s.id !== id);
    saveData(data);
    renderHeroSlides();
    showAdminToast('Hero slide deleted', 'success');
  };

  // =====================================================
  // PORTFOLIO CRUD
  // =====================================================


  function renderPortfolio() {
    const data = getData();
    const tbody = document.getElementById('portfolioTable');
    if (!tbody) return;

    tbody.innerHTML = data.portfolio.map(item => `
      <tr>
        <td><img src="${item.image}" alt="${item.title}"></td>
        <td>${item.title}</td>
        <td>${item.category}</td>
        <td>${item.description}</td>
        <td class="actions">
          <button class="btn-edit" onclick="adminEditPortfolio(${item.id})">Edit</button>
          <button class="btn-delete" onclick="adminDeletePortfolio(${item.id})">Delete</button>
        </td>
      </tr>
    `).join('');
  }

  window.adminAddPortfolio = function () {
    currentEditType = 'portfolio';
    currentEditId = null;
    openModal('Add Portfolio Item', {
      title: '', category: 'wedding', image: '', description: ''
    });
  };

  window.adminEditPortfolio = function (id) {
    const data = getData();
    const item = data.portfolio.find(p => p.id === id);
    if (!item) return;
    currentEditType = 'portfolio';
    currentEditId = id;
    openModal('Edit Portfolio Item', item);
  };

  window.adminDeletePortfolio = function (id) {
    if (!confirm('Are you sure you want to delete this item?')) return;
    const data = getData();
    data.portfolio = data.portfolio.filter(p => p.id !== id);
    saveData(data);
    renderPortfolio();
    renderOverview();
    showAdminToast('Portfolio item deleted', 'success');
  };

  // =====================================================
  // GALLERY CRUD
  // =====================================================

  function renderGalleries() {
    const data = getData();
    const container = document.getElementById('galleriesContainer');
    if (!container) return;

    const categories = ['candid', 'portrait', 'architectural', 'landscape', 'abstract'];

    container.innerHTML = categories.map(cat => `
      <div class="gallery-admin-section">
        <div style="display:flex; justify-content:space-between; align-items:center; margin: 20px 0 10px;">
          <h3 style="text-transform:capitalize; font-size:1.1rem;">${cat} Photos</h3>
          <button class="btn btn-primary" style="padding:8px 16px; font-size:0.8rem;" onclick="adminAddGallery('${cat}')">+ Add Photo</button>
        </div>
        <table class="admin-table">
          <thead>
            <tr><th>Preview</th><th>Caption</th><th>Actions</th></tr>
          </thead>
          <tbody>
            ${(data.galleries[cat] || []).map(img => `
              <tr>
                <td><img src="${img.src}" alt="${img.caption}"></td>
                <td>${img.caption}</td>
                <td class="actions">
                  <button class="btn-edit" onclick="adminEditGallery('${cat}', ${img.id})">Edit</button>
                  <button class="btn-delete" onclick="adminDeleteGallery('${cat}', ${img.id})">Delete</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `).join('');
  }

  window.adminAddGallery = function (category) {
    currentEditType = 'gallery';
    currentEditId = null;
    window._galleryCategory = category;
    openModal('Add ' + category.charAt(0).toUpperCase() + category.slice(1) + ' Photo', {
      src: '', caption: '', _category: category
    });
  };

  window.adminEditGallery = function (category, id) {
    const data = getData();
    const item = (data.galleries[category] || []).find(p => p.id === id);
    if (!item) return;
    currentEditType = 'gallery';
    currentEditId = id;
    window._galleryCategory = category;
    openModal('Edit Photo', { ...item, _category: category });
  };

  window.adminDeleteGallery = function (category, id) {
    if (!confirm('Delete this photo?')) return;
    const data = getData();
    data.galleries[category] = (data.galleries[category] || []).filter(p => p.id !== id);
    saveData(data);
    renderGalleries();
    renderOverview();
    showAdminToast('Photo deleted', 'success');
  };

  // =====================================================
  // SERVICES CRUD
  // =====================================================

  function renderServices() {
    const data = getData();
    const tbody = document.getElementById('servicesTable');
    if (!tbody) return;

    tbody.innerHTML = data.services.map(item => `
      <tr>
        <td>${item.icon}</td>
        <td>${item.title}</td>
        <td>${item.description.substring(0, 60)}...</td>
        <td class="actions">
          <button class="btn-edit" onclick="adminEditService(${item.id})">Edit</button>
          <button class="btn-delete" onclick="adminDeleteService(${item.id})">Delete</button>
        </td>
      </tr>
    `).join('');
  }

  window.adminAddService = function () {
    currentEditType = 'service';
    currentEditId = null;
    openModal('Add Service', {
      icon: '📸', title: '', description: '', features: []
    });
  };

  window.adminEditService = function (id) {
    const data = getData();
    const item = data.services.find(s => s.id === id);
    if (!item) return;
    currentEditType = 'service';
    currentEditId = id;
    openModal('Edit Service', item);
  };

  window.adminDeleteService = function (id) {
    if (!confirm('Delete this service?')) return;
    const data = getData();
    data.services = data.services.filter(s => s.id !== id);
    saveData(data);
    renderServices();
    renderOverview();
    showAdminToast('Service deleted', 'success');
  };

  // =====================================================
  // TESTIMONIALS CRUD
  // =====================================================

  function renderTestimonials() {
    const data = getData();
    const tbody = document.getElementById('testimonialsTable');
    if (!tbody) return;

    tbody.innerHTML = data.testimonials.map(item => `
      <tr>
        <td><img src="${item.image}" alt="${item.name}" style="border-radius:50%; width:40px; height:40px;"></td>
        <td>${item.name}</td>
        <td>${item.role}</td>
        <td>${item.quote.substring(0, 50)}...</td>
        <td>${'★'.repeat(item.stars)}</td>
        <td class="actions">
          <button class="btn-edit" onclick="adminEditTestimonial(${item.id})">Edit</button>
          <button class="btn-delete" onclick="adminDeleteTestimonial(${item.id})">Delete</button>
        </td>
      </tr>
    `).join('');
  }

  window.adminAddTestimonial = function () {
    currentEditType = 'testimonial';
    currentEditId = null;
    openModal('Add Testimonial', {
      quote: '', name: '', role: '', image: '', stars: 5
    });
  };

  window.adminEditTestimonial = function (id) {
    const data = getData();
    const item = data.testimonials.find(t => t.id === id);
    if (!item) return;
    currentEditType = 'testimonial';
    currentEditId = id;
    openModal('Edit Testimonial', item);
  };

  window.adminDeleteTestimonial = function (id) {
    if (!confirm('Delete this testimonial?')) return;
    const data = getData();
    data.testimonials = data.testimonials.filter(t => t.id !== id);
    saveData(data);
    renderTestimonials();
    renderOverview();
    showAdminToast('Testimonial deleted', 'success');
  };

  // =====================================================
  // CASE STUDIES CRUD
  // =====================================================

  function renderCaseStudies() {
    const data = getData();
    const tbody = document.getElementById('caseStudiesTable');
    if (!tbody) return;

    tbody.innerHTML = data.caseStudies.map(item => `
      <tr>
        <td><img src="${item.image}" alt="${item.title}"></td>
        <td>${item.title}</td>
        <td>${item.problem.substring(0, 60)}...</td>
        <td class="actions">
          <button class="btn-edit" onclick="adminEditCaseStudy(${item.id})">Edit</button>
          <button class="btn-delete" onclick="adminDeleteCaseStudy(${item.id})">Delete</button>
        </td>
      </tr>
    `).join('');
  }

  window.adminAddCaseStudy = function () {
    currentEditType = 'casestudy';
    currentEditId = null;
    openModal('Add Case Study', {
      title: '', image: '', problem: '', process: '', solution: ''
    });
  };

  window.adminEditCaseStudy = function (id) {
    const data = getData();
    const item = data.caseStudies.find(c => c.id === id);
    if (!item) return;
    currentEditType = 'casestudy';
    currentEditId = id;
    openModal('Edit Case Study', item);
  };

  window.adminDeleteCaseStudy = function (id) {
    if (!confirm('Delete this case study?')) return;
    const data = getData();
    data.caseStudies = data.caseStudies.filter(c => c.id !== id);
    saveData(data);
    renderCaseStudies();
    showAdminToast('Case study deleted', 'success');
  };

  // =====================================================
  // SETTINGS
  // =====================================================

  function renderSettings() {
    const data = getData();
    const s = data.siteSettings;
    const form = document.getElementById('settingsForm');
    if (!form) return;

    form.innerHTML = `
      <div class="form-group">
        <label>Studio Name</label>
        <input type="text" name="studioName" value="${s.studioName}">
      </div>
      <div class="form-group">
        <label>Tagline</label>
        <input type="text" name="tagline" value="${s.tagline}">
      </div>
      <div class="form-group">
        <label>Hero Subtext</label>
        <textarea name="heroSubtext">${s.heroSubtext}</textarea>
      </div>
      <div class="form-group">
        <label>Hero Video URL (YouTube embed)</label>
        <input type="text" name="heroVideoUrl" value="${s.heroVideoUrl || ''}">
      </div>
      <div class="form-group">
        <label>Email</label>
        <input type="email" name="email" value="${s.email}">
      </div>
      <div class="form-group">
        <label>Phone</label>
        <input type="tel" name="phone" value="${s.phone}">
      </div>
      <div class="form-group">
        <label>Address</label>
        <input type="text" name="address" value="${s.address}">
      </div>
      <div class="form-group">
        <label>Instagram URL</label>
        <input type="text" name="instagram" value="${s.instagram}">
      </div>
      <div class="form-group">
        <label>YouTube URL</label>
        <input type="text" name="youtube" value="${s.youtube}">
      </div>
      <div class="form-group">
        <label>Facebook URL</label>
        <input type="text" name="facebook" value="${s.facebook}">
      </div>
      <div class="form-group">
        <label>WhatsApp URL</label>
        <input type="text" name="whatsapp" value="${s.whatsapp}">
      </div>
      <button type="submit" class="btn btn-primary" style="margin-top: 16px;">Save Settings</button>
    `;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const data = getData();
      for (const [key, value] of formData.entries()) {
        data.siteSettings[key] = value;
      }
      saveData(data);
      showAdminToast('Settings saved successfully!', 'success');
    });
  }

  // =====================================================
  // MODAL (Universal Add/Edit)
  // =====================================================

  function initModal() {
    const modal = document.getElementById('adminModal');
    const closeBtn = document.getElementById('modalClose');
    const cancelBtn = document.getElementById('modalCancel');

    closeBtn?.addEventListener('click', closeModal);
    cancelBtn?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  function openModal(title, itemData) {
    const modal = document.getElementById('adminModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');

    modalTitle.textContent = title;

    let fields = '';

    if (currentEditType === 'heroslide') {
      fields = `
        <div class="form-group">
          <label>Image URL</label>
          <input type="url" name="src" value="${itemData.src || ''}" required placeholder="https://images.unsplash.com/...">
        </div>
        <div class="form-group">
          <label>Alt Text / Caption</label>
          <input type="text" name="alt" value="${itemData.alt || ''}" required placeholder="Describe this slide">
        </div>
      `;
    } else if (currentEditType === 'portfolio') {
      fields = `
        <div class="form-group">
          <label>Title</label>
          <input type="text" name="title" value="${itemData.title || ''}" required>
        </div>
        <div class="form-group">
          <label>Category</label>
          <select name="category">
            <option value="wedding" ${itemData.category === 'wedding' ? 'selected' : ''}>Wedding</option>
            <option value="pre-wedding" ${itemData.category === 'pre-wedding' ? 'selected' : ''}>Pre-Wedding</option>
            <option value="photoshoot" ${itemData.category === 'photoshoot' ? 'selected' : ''}>Photoshoot</option>
            <option value="product" ${itemData.category === 'product' ? 'selected' : ''}>Product</option>
          </select>
        </div>
        <div class="form-group">
          <label>Image URL</label>
          <input type="url" name="image" value="${itemData.image || ''}" required>
        </div>
        <div class="form-group">
          <label>Description</label>
          <textarea name="description">${itemData.description || ''}</textarea>
        </div>
      `;
    } else if (currentEditType === 'gallery') {
      fields = `
        <div class="form-group">
          <label>Image URL</label>
          <input type="url" name="src" value="${itemData.src || ''}" required>
        </div>
        <div class="form-group">
          <label>Caption</label>
          <input type="text" name="caption" value="${itemData.caption || ''}" required>
        </div>
      `;
    } else if (currentEditType === 'service') {
      fields = `
        <div class="form-group">
          <label>Icon (emoji)</label>
          <input type="text" name="icon" value="${itemData.icon || '📸'}" required>
        </div>
        <div class="form-group">
          <label>Title</label>
          <input type="text" name="title" value="${itemData.title || ''}" required>
        </div>
        <div class="form-group">
          <label>Description</label>
          <textarea name="description">${itemData.description || ''}</textarea>
        </div>
        <div class="form-group">
          <label>Features (comma separated)</label>
          <input type="text" name="features" value="${(itemData.features || []).join(', ')}">
        </div>
      `;
    } else if (currentEditType === 'testimonial') {
      fields = `
        <div class="form-group">
          <label>Quote</label>
          <textarea name="quote" required>${itemData.quote || ''}</textarea>
        </div>
        <div class="form-group">
          <label>Client Name</label>
          <input type="text" name="name" value="${itemData.name || ''}" required>
        </div>
        <div class="form-group">
          <label>Role / Title</label>
          <input type="text" name="role" value="${itemData.role || ''}" required>
        </div>
        <div class="form-group">
          <label>Photo URL</label>
          <input type="url" name="image" value="${itemData.image || ''}">
        </div>
        <div class="form-group">
          <label>Stars (1-5)</label>
          <input type="number" name="stars" min="1" max="5" value="${itemData.stars || 5}">
        </div>
      `;
    } else if (currentEditType === 'casestudy') {
      fields = `
        <div class="form-group">
          <label>Title</label>
          <input type="text" name="title" value="${itemData.title || ''}" required>
        </div>
        <div class="form-group">
          <label>Image URL</label>
          <input type="url" name="image" value="${itemData.image || ''}" required>
        </div>
        <div class="form-group">
          <label>Challenge / Problem</label>
          <textarea name="problem">${itemData.problem || ''}</textarea>
        </div>
        <div class="form-group">
          <label>Process</label>
          <textarea name="process">${itemData.process || ''}</textarea>
        </div>
        <div class="form-group">
          <label>Solution / Result</label>
          <textarea name="solution">${itemData.solution || ''}</textarea>
        </div>
      `;
    }

    modalBody.innerHTML = `
      <form class="modal-form" id="modalForm">
        ${fields}
        <div class="modal-actions">
          <button type="button" class="btn btn-outline" id="modalCancel2" onclick="document.getElementById('adminModal').classList.remove('active')">Cancel</button>
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>
    `;

    document.getElementById('modalForm').addEventListener('submit', handleModalSave);
    modal.classList.add('active');
  }

  function closeModal() {
    document.getElementById('adminModal')?.classList.remove('active');
    currentEditType = null;
    currentEditId = null;
  }

  function handleModalSave(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = getData();

    if (currentEditType === 'heroslide') {
      const item = {
        id: currentEditId || getNextId(data.heroSlides || []),
        src: formData.get('src'),
        alt: formData.get('alt')
      };
      if (!data.heroSlides) data.heroSlides = [];
      if (currentEditId) {
        const idx = data.heroSlides.findIndex(s => s.id === currentEditId);
        if (idx !== -1) data.heroSlides[idx] = item;
      } else {
        data.heroSlides.push(item);
      }
      saveData(data);
      renderHeroSlides();
    } else if (currentEditType === 'portfolio') {
      const item = {
        id: currentEditId || getNextId(data.portfolio),
        title: formData.get('title'),
        category: formData.get('category'),
        image: formData.get('image'),
        description: formData.get('description')
      };
      if (currentEditId) {
        const idx = data.portfolio.findIndex(p => p.id === currentEditId);
        if (idx !== -1) data.portfolio[idx] = item;
      } else {
        data.portfolio.push(item);
      }
      saveData(data);
      renderPortfolio();
    } else if (currentEditType === 'gallery') {
      const cat = window._galleryCategory;
      const item = {
        id: currentEditId || getNextId(data.galleries[cat]),
        src: formData.get('src'),
        caption: formData.get('caption')
      };
      if (currentEditId) {
        const idx = data.galleries[cat].findIndex(p => p.id === currentEditId);
        if (idx !== -1) data.galleries[cat][idx] = item;
      } else {
        if (!data.galleries[cat]) data.galleries[cat] = [];
        data.galleries[cat].push(item);
      }
      saveData(data);
      renderGalleries();
    } else if (currentEditType === 'service') {
      const item = {
        id: currentEditId || getNextId(data.services),
        icon: formData.get('icon'),
        title: formData.get('title'),
        description: formData.get('description'),
        features: formData.get('features').split(',').map(f => f.trim()).filter(f => f)
      };
      if (currentEditId) {
        const idx = data.services.findIndex(s => s.id === currentEditId);
        if (idx !== -1) data.services[idx] = item;
      } else {
        data.services.push(item);
      }
      saveData(data);
      renderServices();
    } else if (currentEditType === 'testimonial') {
      const item = {
        id: currentEditId || getNextId(data.testimonials),
        quote: formData.get('quote'),
        name: formData.get('name'),
        role: formData.get('role'),
        image: formData.get('image'),
        stars: parseInt(formData.get('stars'))
      };
      if (currentEditId) {
        const idx = data.testimonials.findIndex(t => t.id === currentEditId);
        if (idx !== -1) data.testimonials[idx] = item;
      } else {
        data.testimonials.push(item);
      }
      saveData(data);
      renderTestimonials();
    } else if (currentEditType === 'casestudy') {
      const item = {
        id: currentEditId || getNextId(data.caseStudies),
        title: formData.get('title'),
        image: formData.get('image'),
        problem: formData.get('problem'),
        process: formData.get('process'),
        solution: formData.get('solution')
      };
      if (currentEditId) {
        const idx = data.caseStudies.findIndex(c => c.id === currentEditId);
        if (idx !== -1) data.caseStudies[idx] = item;
      } else {
        data.caseStudies.push(item);
      }
      saveData(data);
      renderCaseStudies();
    }

    renderOverview();
    closeModal();
    showAdminToast('Saved successfully!', 'success');
  }

  // =====================================================
  // EXPORT / IMPORT
  // =====================================================

  function initExportImport() {
    // Already set up via onclick in HTML
  }

  window.adminExportData = function () {
    const data = getData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'aiq-digital-studio-data.json';
    a.click();
    URL.revokeObjectURL(url);
    showAdminToast('Data exported successfully!', 'success');
  };

  window.adminImportData = function () {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const data = JSON.parse(ev.target.result);
          saveData(data);
          initDashboard();
          showAdminToast('Data imported successfully! Refresh the main site to see changes.', 'success');
        } catch (err) {
          showAdminToast('Invalid JSON file', 'error');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  window.adminResetData = function () {
    if (!confirm('This will reset ALL data to defaults. Are you sure?')) return;
    localStorage.removeItem(DATA_KEY);
    initDashboard();
    showAdminToast('Data reset to defaults', 'success');
  };

  // =====================================================
  // TOAST
  // =====================================================

  function showAdminToast(message, type) {
    const existing = document.querySelector('.admin-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `admin-toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }

  // =====================================================
  // LOGOUT
  // =====================================================

  window.adminLogout = logout;

  // =====================================================
  // INIT
  // =====================================================

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAuth);
  } else {
    initAuth();
  }
})();
