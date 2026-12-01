(() => {
  const toastWrap = document.getElementById('toast-wrap');

  function notifyComingSoon() {
    showToast('NetherisMC è in arrivo! Resta sintonizzato.');
  }

  ['nav-coming-soon', 'hero-coming-soon', 'footer-coming-soon'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', notifyComingSoon);
  });

  function showToast(msg) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    toastWrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2400);
  }

  // Scroll Reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
})();
