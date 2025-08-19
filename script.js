// AuroraOne landing interactions

document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') navLinks.classList.remove('open');
  });

  // Smooth scroll for in-page links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Carousel
  const carousel = document.getElementById('carousel');
  const slides = Array.from(carousel.children);
  let index = 0;
  function updateCarousel() {
    carousel.style.transform = `translateX(-${index * 100}%)`;
  }
  document.getElementById('prevBtn').addEventListener('click', () => {
    index = (index - 1 + slides.length) % slides.length;
    updateCarousel();
  });
  document.getElementById('nextBtn').addEventListener('click', () => {
    index = (index + 1) % slides.length;
    updateCarousel();
  });
  // Auto-play
  setInterval(() => { index = (index + 1) % slides.length; updateCarousel(); }, 5000);

  // Newsletter form
  const form = document.getElementById('signupForm');
  const emailField = document.getElementById('emailField');
  const msg = document.getElementById('signupMsg');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailField.value.trim();
    const ok = /.+@.+\..+/.test(email);
    if (!ok) {
      msg.textContent = 'Please enter a valid email address.';
      msg.style.color = '#fca5a5';
      emailField.focus();
      return;
    }
    msg.textContent = 'Thanks! We\'ll notify you soon.';
    msg.style.color = '#a7f3d0';
    form.reset();
  });

  // Back to top button
  const toTop = document.getElementById('toTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) toTop.classList.add('show'); else toTop.classList.remove('show');
  });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
});


