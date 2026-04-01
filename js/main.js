// ─── NAV SCROLL ───
const nav = document.querySelector('.nav');
if (nav) {
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ─── HAMBURGER ───
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}

// ─── HERO LOADED ANIMATION ───
const hero = document.querySelector('.hero');
if (hero) {
  setTimeout(() => hero.classList.add('loaded'), 100);
}

// ─── SCROLL FADE ───
const fadeEls = document.querySelectorAll('.fade-up');
if (fadeEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  fadeEls.forEach(el => observer.observe(el));
}

// ─── ACTIVE NAV LINK ───
const currentPath = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === currentPath || (currentPath === 'index.html' && href === 'index.html')) {
    a.classList.add('active');
  }
});

// ─── CONTACT FORM (Netlify AJAX) ───
const contactForm = document.getElementById('contactForm');
if (contactForm) {

  // Helper: show / hide field error
  function setFieldError(inputId, errorId, show) {
    const input = document.getElementById(inputId);
    const err   = document.getElementById(errorId);
    if (!input || !err) return;
    if (show) {
      input.classList.add('invalid');
      err.classList.add('visible');
    } else {
      input.classList.remove('invalid');
      err.classList.remove('visible');
    }
  }

  // Client-side validation
  function validateForm() {
    let valid = true;

    const firstName = document.getElementById('firstName');
    const lastName  = document.getElementById('lastName');
    const phone     = document.getElementById('phone');
    const email     = document.getElementById('email');

    if (!firstName || !firstName.value.trim()) {
      setFieldError('firstName', 'firstNameError', true); valid = false;
    } else { setFieldError('firstName', 'firstNameError', false); }

    if (!lastName || !lastName.value.trim()) {
      setFieldError('lastName', 'lastNameError', true); valid = false;
    } else { setFieldError('lastName', 'lastNameError', false); }

    if (!phone || !phone.value.trim() || !/^[+\d\s\-()\u00A0]{7,20}$/.test(phone.value.trim())) {
      setFieldError('phone', 'phoneError', true); valid = false;
    } else { setFieldError('phone', 'phoneError', false); }

    if (email && email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      setFieldError('email', 'emailError', true); valid = false;
    } else { setFieldError('email', 'emailError', false); }

    return valid;
  }

  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Validate first
    if (!validateForm()) return;

    const btn       = document.getElementById('submitBtn');
    const success   = document.getElementById('formSuccess');
    const errorMsg  = document.getElementById('formError');

    // Reset prev messages
    if (success)  success.classList.remove('visible');
    if (errorMsg) errorMsg.classList.remove('visible');

    // Loading state
    if (btn) { btn.disabled = true; btn.classList.add('loading'); }

    const formData = new FormData(contactForm);

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData).toString(),
    })
      .then(() => {
        if (success) success.classList.add('visible');
        contactForm.reset();
        // Scroll into view
        success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      })
      .catch(() => {
        if (errorMsg) errorMsg.classList.add('visible');
      })
      .finally(() => {
        if (btn) { btn.disabled = false; btn.classList.remove('loading'); }
      });
  });

  // Live validation: clear errors on input
  ['firstName','lastName','phone','email'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => el.classList.remove('invalid'));
  });
}

// ─── GALLERY DRAG SCROLL ───
const galleryScroll = document.querySelector('.gallery-scroll');
if (galleryScroll) {
  let isDown = false, startX, scrollLeft;
  galleryScroll.addEventListener('mousedown', e => {
    isDown = true; startX = e.pageX - galleryScroll.offsetLeft;
    scrollLeft = galleryScroll.scrollLeft;
    galleryScroll.style.cursor = 'grabbing';
  });
  galleryScroll.addEventListener('mouseleave', () => { isDown = false; galleryScroll.style.cursor = ''; });
  galleryScroll.addEventListener('mouseup', () => { isDown = false; galleryScroll.style.cursor = ''; });
  galleryScroll.addEventListener('mousemove', e => {
    if (!isDown) return; e.preventDefault();
    const x = e.pageX - galleryScroll.offsetLeft;
    galleryScroll.scrollLeft = scrollLeft - (x - startX) * 1.2;
  });
}
