/* PROJECT 3 — Dental demo interactions: accessible navigation, reliable top controls, and subtle reveals */
(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  const closeMenu = () => {
    if (!menuButton || !nav) return;
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  };

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
    });
    document.addEventListener('click', event => {
      if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  // Brand/logo and back-to-top always return to the actual page top.
  const scrollToTop = event => {
    event.preventDefault();
    closeMenu();
    window.scrollTo({ top: 0, left: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };
  const brand = document.querySelector('.header .brand');
  const backTop = document.querySelector('.back-top');
  if (brand) brand.addEventListener('click', scrollToTop);
  if (backTop) backTop.addEventListener('click', scrollToTop);

  // Back-to-top visibility.
  if (backTop) {
    const updateTopButton = () => backTop.classList.toggle('visible', window.scrollY > 350);
    window.addEventListener('scroll', updateTopButton, { passive: true });
    updateTopButton();
  }

  // Gentle section reveal. If IntersectionObserver is unavailable, content remains visible.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealTargets = document.querySelectorAll('.approach-card, .service-card, .experience-copy, .team-panel, .faq-list details, .appointment-form');
    revealTargets.forEach(el => el.classList.add('reveal-init'));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => observer.observe(el));
  }

  // Demo enquiry form: validates locally and never claims to book a real visit.
  const form = document.getElementById('appointment-form');
  const status = document.getElementById('form-status');
  if (form && status) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      status.classList.remove('error');
      if (!form.checkValidity()) {
        form.reportValidity();
        status.textContent = 'Please complete the required fields and confirm the demo notice.';
        status.classList.add('error');
        return;
      }
      const name = document.getElementById('full-name').value.trim();
      status.textContent = `Thank you, ${name}. Your demo enquiry was validated on this page. No appointment was sent or booked.`;
      form.reset();
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
