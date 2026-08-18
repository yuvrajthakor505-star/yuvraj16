/**
 * U LOOKS UNISEX LUXURY SALON — JAVASCRIPT CONTROLLER
 * Pure Vanilla JavaScript — High-performance, Accessible, Zero Frameworks
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initHeaderScroll();
  initMobileNav();
  initHeroParticles();
  initScrollReveal();
  initServiceTabs();
  initStyleTabs();
  initBeforeAfterSlider();
  initGalleryAndLightbox();
  initTestimonialsSlider();
  initBackToTop();
  initSmoothScroll();
  initImageFallbacks();
});

/* --------------------------------------------------------------------------
   1. Scroll Progress Bar
-------------------------------------------------------------------------- */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   2. Header Scroll & Glass Effect
-------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* --------------------------------------------------------------------------
   3. Mobile Navigation
-------------------------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!toggle || !navMenu) return;

  const toggleMenu = () => {
    const isActive = toggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    toggle.setAttribute('aria-expanded', isActive);
    document.body.style.overflow = isActive ? 'hidden' : '';
  };

  toggle.addEventListener('click', toggleMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        toggle.classList.remove('active');
        navMenu.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
      toggle.classList.remove('active');
      navMenu.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

/* --------------------------------------------------------------------------
   4. Hero Floating Gold Particles Canvas
-------------------------------------------------------------------------- */
function initHeroParticles() {
  const canvas = document.getElementById('hero-particles');
  if (!canvas) return;

  // Check reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    canvas.style.display = 'none';
    return;
  }

  const ctx = canvas.getContext('2d');
  let animationFrameId;
  let particles = [];
  let width = (canvas.width = canvas.offsetWidth);
  let height = (canvas.height = canvas.offsetHeight);

  const resize = () => {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  };

  window.addEventListener('resize', resize, { passive: true });

  const particleCount = Math.min(35, Math.floor(window.innerWidth / 35));

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 0.8;
      this.speedX = (Math.random() - 0.5) * 0.35;
      this.speedY = -(Math.random() * 0.4 + 0.2);
      this.opacity = Math.random() * 0.6 + 0.2;
      this.fadeSpeed = Math.random() * 0.005 + 0.002;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.opacity -= this.fadeSpeed;

      if (this.y < 0 || this.x < 0 || this.x > width || this.opacity <= 0) {
        this.reset();
        this.y = height + 5;
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 175, 55, ${this.opacity})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = 'rgba(212, 175, 55, 0.4)';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    animationFrameId = requestAnimationFrame(animate);
  }

  animate();
}

/* --------------------------------------------------------------------------
   5. Scroll Reveal with IntersectionObserver
-------------------------------------------------------------------------- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reveals.forEach(el => el.classList.add('active'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   6. Signature Service Tabs
-------------------------------------------------------------------------- */
function initServiceTabs() {
  const tabBtns = document.querySelectorAll('.service-tab-btn');
  const panels = document.querySelectorAll('.services-panel');

  if (!tabBtns.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetCategory = btn.getAttribute('data-tab');

      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      panels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const activePanel = document.getElementById(`services-${targetCategory}`);
      if (activePanel) {
        activePanel.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   7. Style Edit Category Tabs (Women / Men)
-------------------------------------------------------------------------- */
function initStyleTabs() {
  const styleBtns = document.querySelectorAll('.style-switch-btn');
  const styleGrids = document.querySelectorAll('.style-grid-panel');

  if (!styleBtns.length) return;

  styleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-style-target');

      styleBtns.forEach(b => b.classList.remove('active'));
      styleGrids.forEach(g => {
        g.style.display = 'none';
        g.classList.remove('active');
      });

      btn.classList.add('active');
      const targetGrid = document.getElementById(`style-grid-${target}`);
      if (targetGrid) {
        targetGrid.style.display = 'grid';
        targetGrid.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   8. Before & After Interactive Split Slider
-------------------------------------------------------------------------- */
function initBeforeAfterSlider() {
  const slider = document.querySelector('.ba-slider');
  const beforeWrap = document.querySelector('.ba-before-wrap');
  const handle = document.querySelector('.ba-handle');
  const rangeInput = document.querySelector('.ba-range-input');

  if (!slider || !beforeWrap || !handle || !rangeInput) return;

  function updateSlider(val) {
    const percentage = Math.max(0, Math.min(100, val));
    beforeWrap.style.width = `${percentage}%`;
    handle.style.left = `${percentage}%`;
    rangeInput.value = percentage;
  }

  rangeInput.addEventListener('input', (e) => {
    updateSlider(e.target.value);
  });

  // Direct mouse & touch support on slider
  let isDragging = false;

  const handlePointer = (clientX) => {
    const rect = slider.getBoundingClientRect();
    const position = clientX - rect.left;
    const percentage = (position / rect.width) * 100;
    updateSlider(percentage);
  };

  slider.addEventListener('mousedown', (e) => {
    isDragging = true;
    handlePointer(e.clientX);
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    handlePointer(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  slider.addEventListener('touchstart', (e) => {
    isDragging = true;
    handlePointer(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    handlePointer(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });
}

/* --------------------------------------------------------------------------
   9. Gallery Filtering & Lightbox Modal
-------------------------------------------------------------------------- */
function initGalleryAndLightbox() {
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCat = document.getElementById('lightbox-cat');
  const closeBtn = document.querySelector('.lightbox-close-btn');
  const prevBtn = document.querySelector('.lightbox-prev');
  const nextBtn = document.querySelector('.lightbox-next');

  let currentGalleryIndex = 0;
  let activeCards = Array.from(galleryCards);

  // Gallery Filters
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      galleryCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });

      activeCards = Array.from(galleryCards).filter(c => c.style.display !== 'none');
    });
  });

  // Lightbox functions
  function showLightbox(index) {
    if (!activeCards.length || !lightbox) return;
    currentGalleryIndex = (index + activeCards.length) % activeCards.length;
    const card = activeCards[currentGalleryIndex];
    const img = card.querySelector('img');
    const title = card.querySelector('.gallery-item-title')?.textContent || 'U Looks Gallery';
    const cat = card.querySelector('.gallery-category-tag')?.textContent || 'Luxury Collection';

    lightboxImg.src = img.src;
    lightboxImg.alt = title;
    lightboxTitle.textContent = title;
    lightboxCat.textContent = cat;

    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function hideLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  galleryCards.forEach(card => {
    card.addEventListener('click', () => {
      const index = activeCards.indexOf(card);
      if (index !== -1) showLightbox(index);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', hideLightbox);
  if (prevBtn) prevBtn.addEventListener('click', () => showLightbox(currentGalleryIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showLightbox(currentGalleryIndex + 1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) hideLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') hideLightbox();
    if (e.key === 'ArrowLeft') showLightbox(currentGalleryIndex - 1);
    if (e.key === 'ArrowRight') showLightbox(currentGalleryIndex + 1);
  });

  // Touch swipe support in Lightbox
  let touchStartX = 0;
  if (lightbox) {
    lightbox.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
      const touchEndX = e.changedTouches[0].clientX;
      const diff = touchEndX - touchStartX;
      if (diff > 50) {
        showLightbox(currentGalleryIndex - 1);
      } else if (diff < -50) {
        showLightbox(currentGalleryIndex + 1);
      }
    }, { passive: true });
  }
}

/* --------------------------------------------------------------------------
   10. Testimonials Carousel
-------------------------------------------------------------------------- */
function initTestimonialsSlider() {
  const track = document.querySelector('.testimonial-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dot');
  const slider = document.querySelector('.testimonials-slider');

  if (!track || !slides.length) return;

  let currentIndex = 0;
  let autoplayTimer = null;

  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
      dot.setAttribute('aria-current', idx === currentIndex ? 'true' : 'false');
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const index = parseInt(dot.getAttribute('data-slide'), 10);
      goToSlide(index);
      resetAutoplay();
    });
  });

  function startAutoplay() {
    autoplayTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 5500);
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  if (slider) {
    slider.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
    slider.addEventListener('mouseleave', startAutoplay);

    // Touch support
    let startX = 0;
    slider.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      clearInterval(autoplayTimer);
    }, { passive: true });

    slider.addEventListener('touchend', (e) => {
      const endX = e.changedTouches[0].clientX;
      if (startX - endX > 40) {
        goToSlide(currentIndex + 1);
      } else if (endX - startX > 40) {
        goToSlide(currentIndex - 1);
      }
      startAutoplay();
    }, { passive: true });
  }

  startAutoplay();
}

/* --------------------------------------------------------------------------
   11. Back to Top Button
-------------------------------------------------------------------------- */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* --------------------------------------------------------------------------
   12. Smooth Scroll & Active Nav Spy
-------------------------------------------------------------------------- */
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link, a[href^="#"]');
  const sections = document.querySelectorAll('section[id]');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;

      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        e.preventDefault();
        const headerHeight = document.querySelector('.site-header')?.offsetHeight || 70;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Active link spy
  window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPosition >= top && scrollPosition < top + height) {
        document.querySelectorAll('.nav-link').forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   13. Image Fallback Handling
-------------------------------------------------------------------------- */
function initImageFallbacks() {
  const images = document.querySelectorAll('img');
  const fallbackSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><rect width="100%" height="100%" fill="%23161616"/><circle cx="300" cy="300" r="120" stroke="%23D4AF37" stroke-width="2" fill="none" opacity="0.3"/><text x="50%" y="48%" font-family="serif" font-size="24" fill="%23FAF7F2" text-anchor="middle" letter-spacing="4">U LOOKS</text><text x="50%" y="54%" font-family="sans-serif" font-size="12" fill="%23D4AF37" text-anchor="middle" letter-spacing="3">LUXURY SALON</text></svg>`;

  images.forEach(img => {
    img.addEventListener('error', function () {
      this.src = fallbackSvg;
    });
  });
}
