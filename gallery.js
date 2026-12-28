(function () {
  const header = document.querySelector('.site-header');
  function updateHeader() {
    header.classList.toggle('scrolled', window.scrollY > 24);
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const frames = document.querySelectorAll('.stills img');
  const gallery = document.querySelector('.gallery');
  const [previous, next] = gallery.querySelectorAll('button');
  const status = gallery.querySelector('[role="status"]');
  const count = document.getElementById('current-frame');
  let current = 0;

  function change(direction) {
    frames[current].classList.remove('active');
    frames[current].setAttribute('aria-hidden', 'true');
    current = (current + direction + frames.length) % frames.length;
    frames[current].classList.add('active');
    frames[current].removeAttribute('aria-hidden');
    gallery.style.setProperty('--position', current * 100 + '%');
    count.textContent = String(current + 1).padStart(2, '0');
    status.textContent = count.textContent + ' of ' + frames.length + '. ' + frames[current].alt;
  }

  previous.addEventListener('click', () => change(-1));
  next.addEventListener('click', () => change(1));
  gallery.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') change(-1);
    if (event.key === 'ArrowRight') change(1);
  });
})();
