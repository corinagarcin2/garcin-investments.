const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
const year = document.querySelector('#year');

year.textContent = new Date().getFullYear();

function closeNavigation() {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  navigation.classList.remove('is-open');
}

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('is-open', !isOpen);
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    closeNavigation();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeNavigation();
    menuToggle.focus();
  }
});

document.querySelectorAll('[data-gallery]').forEach((gallery) => {
  gallery.querySelectorAll('[data-gallery-show]').forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.galleryShow;
      gallery.querySelectorAll('[data-gallery-show]').forEach((control) => {
        control.setAttribute('aria-pressed', String(control === button));
      });
      gallery.querySelectorAll('[data-gallery-panel]').forEach((panel) => {
        panel.hidden = panel.dataset.galleryPanel !== selected;
      });
    });
  });
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('[data-reveal]').forEach((element) => {
    element.classList.add('reveal-ready');
    observer.observe(element);
  });
}