/* ===== Project data (before / during / after imagery per category) ===== */
const PROJECT_DATA = [
  { category: 'cladding', label: 'Cladding', title: 'Retail Facade Cladding' },
  { category: 'cladding', label: 'Cladding', title: 'Showroom ACP Cladding' },
  { category: 'letters-3d', label: '3D Letters', title: 'Illuminated Storefront Letters' },
  { category: 'letters-3d', label: '3D Letters', title: 'Corporate Lobby Signage' },
  { category: 'outdoor', label: 'Outdoor', title: 'Highway Billboard Campaign' },
  { category: 'outdoor', label: 'Outdoor', title: 'Outdoor Flex Banner Rollout' },
  { category: 'kiosks', label: 'Kiosks', title: 'Mall Activation Kiosk' },
  { category: 'wood-stands', label: 'Wood & PVC Stands', title: 'Exhibition Wood Stand' },
  { category: 'wood-stands', label: 'Wood & PVC Stands', title: 'PVC Finish Product Stand' },
  { category: 'metal-stands', label: 'Metal Stands', title: 'Ante-Shock Display Stand' },
  { category: 'metal-stands', label: 'Metal Stands', title: 'Heavy-Duty Metal Stand' },
  { category: 'road-shows', label: 'Road Shows', title: 'Nationwide Road Show Fleet' },
  { category: 'activations', label: 'Activations', title: 'Brand Activation Booth' },
  { category: 'activations', label: 'Activations', title: 'Product Launch Giveaway' },
];

function projectImg(category, stage) {
  return `images/projects/${category}-${stage}.svg`;
}

function renderProjects() {
  const grid = document.getElementById('project-grid');
  if (!grid) return;
  grid.innerHTML = PROJECT_DATA.map((p, i) => `
    <div class="project-card" data-category="${p.category}">
      <div class="project-media">
        <img src="${projectImg(p.category, 'before')}" data-cat="${p.category}" alt="${p.title} - before" id="project-img-${i}">
      </div>
      <div class="project-body">
        <span class="project-category">${p.label}</span>
        <h3>${p.title}</h3>
        <div class="stage-tabs" data-target="project-img-${i}" data-cat="${p.category}">
          <button type="button" class="stage-tab active" data-stage="before">Before</button>
          <button type="button" class="stage-tab" data-stage="during">During</button>
          <button type="button" class="stage-tab" data-stage="after">After</button>
        </div>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.stage-tabs').forEach(tabs => {
    const img = document.getElementById(tabs.dataset.target);
    const cat = tabs.dataset.cat;
    tabs.querySelectorAll('.stage-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.querySelectorAll('.stage-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        img.src = projectImg(cat, tab.dataset.stage);
      });
    });
  });
}

function setupProjectFilters() {
  const filterWrap = document.getElementById('project-filters');
  if (!filterWrap) return;
  filterWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    filterWrap.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !match);
    });
  });
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

document.addEventListener('DOMContentLoaded', () => {
  /* Footer year */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Scroll progress bar */
  const progressBar = document.getElementById('scroll-progress-bar');
  if (progressBar) {
    const updateProgress = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      progressBar.style.width = `${Math.min(scrolled * 100, 100)}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  /* Custom cursor */
  if (isFinePointer && !reduceMotion) {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (dot && ring) {
      let ringX = window.innerWidth / 2, ringY = window.innerHeight / 2;
      let targetX = ringX, targetY = ringY;
      window.addEventListener('mousemove', (e) => {
        targetX = e.clientX; targetY = e.clientY;
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
      });
      const animateRing = () => {
        ringX += (targetX - ringX) * 0.18;
        ringY += (targetY - ringY) * 0.18;
        ring.style.left = `${ringX}px`;
        ring.style.top = `${ringY}px`;
        requestAnimationFrame(animateRing);
      };
      requestAnimationFrame(animateRing);

      document.querySelectorAll('a, button, .filter-btn, .stage-tab, input, select, textarea').forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('is-active'));
        el.addEventListener('mouseleave', () => ring.classList.remove('is-active'));
      });
    }
  }

  /* Magnetic buttons */
  if (isFinePointer && !reduceMotion) {
    document.querySelectorAll('.magnetic').forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.28}px, ${y * 0.35}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* Scroll reveal */
  const revealEls = document.querySelectorAll('.reveal, .reveal-item, .reveal-stagger');
  if (revealEls.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          if (entry.target.classList.contains('reveal-stagger')) {
            entry.target.querySelectorAll('.reveal-item').forEach(item => item.classList.add('in-view'));
          }
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* Mobile nav toggle */
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
    mainNav.querySelectorAll('a').forEach(link =>
      link.addEventListener('click', () => mainNav.classList.remove('open'))
    );
  }

  /* Active nav link on scroll */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.main-nav a');
  const setActiveLink = () => {
    let current = sections[0]?.id;
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) current = section.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };
  window.addEventListener('scroll', setActiveLink);
  setActiveLink();

  /* Hero carousel */
  const slides = document.querySelectorAll('.hero-slide');
  const dotsWrap = document.getElementById('hero-dots');
  const prevBtn = document.getElementById('hero-prev');
  const nextBtn = document.getElementById('hero-next');
  let current = 0;
  let timer;

  if (slides.length && dotsWrap) {
    slides.forEach((_, i) => {
      const dot = document.createElement('span');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsWrap.appendChild(dot);
    });
    const dots = dotsWrap.querySelectorAll('span');

    function goToSlide(index) {
      slides[current].classList.remove('active');
      dots[current].classList.remove('active');
      current = (index + slides.length) % slides.length;
      slides[current].classList.add('active');
      dots[current].classList.add('active');
      resetTimer();
    }

    function resetTimer() {
      clearInterval(timer);
      timer = setInterval(() => goToSlide(current + 1), 6000);
    }

    prevBtn?.addEventListener('click', () => goToSlide(current - 1));
    nextBtn?.addEventListener('click', () => goToSlide(current + 1));
    resetTimer();
  }

  /* Stats counter (animate on scroll into view) */
  const statNums = document.querySelectorAll('.stat-num');
  if (statNums.length) {
    const animateCount = (el) => {
      const target = parseInt(el.dataset.count, 10);
      const duration = 1400;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        el.textContent = Math.floor(progress * target);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
      };
      requestAnimationFrame(step);
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    statNums.forEach(el => observer.observe(el));
  }

  /* Projects grid + filters */
  renderProjects();
  setupProjectFilters();

  /* Testimonials slider */
  const tCards = document.querySelectorAll('.testimonial-card');
  const tDotsWrap = document.getElementById('testimonial-dots');
  let tCurrent = 0;
  let tTimer;
  if (tCards.length && tDotsWrap) {
    tCards.forEach((_, i) => {
      const dot = document.createElement('span');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToTestimonial(i));
      tDotsWrap.appendChild(dot);
    });
    const tDots = tDotsWrap.querySelectorAll('span');

    function goToTestimonial(index) {
      tCards[tCurrent].classList.remove('active');
      tDots[tCurrent].classList.remove('active');
      tCurrent = (index + tCards.length) % tCards.length;
      tCards[tCurrent].classList.add('active');
      tDots[tCurrent].classList.add('active');
      resetTTimer();
    }
    function resetTTimer() {
      clearInterval(tTimer);
      tTimer = setInterval(() => goToTestimonial(tCurrent + 1), 5500);
    }
    resetTTimer();
  }

  /* Contact form (front-end only demo) */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (form && status) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        status.textContent = 'Please fill in all required fields before sending.';
        status.style.color = '#c0392b';
        return;
      }
      status.textContent = 'Thank you! Your request has been received — our team will contact you shortly.';
      status.style.color = '#166478';
      form.reset();
    });
  }

  /* Service request modal */
  const modal = document.getElementById('service-modal');
  const modalClose = document.getElementById('modal-close');
  const modalServiceName = document.getElementById('modal-service-name');
  const modalServiceInput = document.getElementById('modal-service-input');
  const serviceForm = document.getElementById('service-form');
  const modalStatus = document.getElementById('modal-form-status');

  function openModal(serviceName) {
    modalServiceName.textContent = serviceName;
    modalServiceInput.value = serviceName;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.request-btn').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.service));
  });
  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('open')) closeModal();
  });

  if (serviceForm && modalStatus) {
    serviceForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!serviceForm.checkValidity()) {
        modalStatus.textContent = 'Please fill in all required fields.';
        modalStatus.style.color = '#c0392b';
        return;
      }
      modalStatus.textContent = 'Thank you! Your request has been received — our team will contact you shortly.';
      modalStatus.style.color = '#166478';
      setTimeout(() => {
        serviceForm.reset();
        modalStatus.textContent = '';
        closeModal();
      }, 1800);
    });
  }
});
