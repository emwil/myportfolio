const slides = Array.from(document.querySelectorAll('.slide'));

if (slides.length) {
  const count = document.querySelector('.slide-count strong');
  const pause = document.querySelector('.pause');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let timer;
  let paused = reducedMotion.matches;

  function showSlide(index) {
    slides[current].hidden = true;
    slides[current].classList.remove('is-active');
    current = (index + slides.length) % slides.length;
    slides[current].hidden = false;
    slides[current].classList.add('is-active');
    count.textContent = String(current + 1).padStart(2, '0');
  }

  function startTimer() {
    clearInterval(timer);
    if (!paused) timer = setInterval(() => showSlide(current + 1), 6000);
  }

  function updatePauseButton() {
    pause.textContent = paused ? 'ODTWÓRZ' : 'PAUZA';
    pause.setAttribute('aria-pressed', String(paused));
    pause.setAttribute('aria-label', paused ? 'Wznów automatyczną zmianę zdjęć' : 'Wstrzymaj automatyczną zmianę zdjęć');
  }

  pause.addEventListener('click', () => {
    paused = !paused;
    updatePauseButton();
    startTimer();
  });
  document.querySelector('.previous').addEventListener('click', () => {
    showSlide(current - 1);
    startTimer();
  });
  document.querySelector('.next').addEventListener('click', () => {
    showSlide(current + 1);
    startTimer();
  });
  reducedMotion.addEventListener('change', (event) => {
    paused = event.matches;
    updatePauseButton();
    startTimer();
  });
  updatePauseButton();
  startTimer();
}
