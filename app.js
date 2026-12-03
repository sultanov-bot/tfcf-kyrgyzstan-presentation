(() => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dotsWrap = document.getElementById('navDots');
  const progressBar = document.getElementById('progressBar');
  const countLabel = document.getElementById('slideCount');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  let current = 0;

  // Build dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot';
    dot.setAttribute('aria-label', `Слайд ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  function animateCounters(slide) {
    slide.querySelectorAll('[data-target]').forEach((el) => {
      const target = Number(el.dataset.target);
      const duration = 1300;
      const start = performance.now();
      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString('ky-KG');
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  function goTo(index, direction) {
    const next = (index + slides.length) % slides.length;
    if (next === current) return;
    const prevSlide = slides[current];
    const nextSlide = slides[next];
    const dir = direction ?? (next > current ? 1 : -1);

    prevSlide.classList.remove('active');
    prevSlide.classList.toggle('exit-left', dir > 0);

    nextSlide.classList.remove('exit-left');
    nextSlide.classList.add('active');
    animateCounters(nextSlide);

    current = next;
    updateUI();
  }

  function updateUI() {
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
    progressBar.style.width = `${((current + 1) / slides.length) * 100}%`;
    countLabel.textContent = `${current + 1} / ${slides.length}`;
  }

  prevBtn.addEventListener('click', () => goTo(current - 1, -1));
  nextBtn.addEventListener('click', () => goTo(current + 1, 1));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') goTo(current + 1, 1);
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') goTo(current - 1, -1);
  });

  let touchStartX = 0;
  document.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 60) goTo(current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  }, { passive: true });

  // Init
  updateUI();
  animateCounters(slides[0]);
})();
