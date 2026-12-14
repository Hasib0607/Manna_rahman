const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const clock = $('#clock');
const updateClock = () => {
  clock.textContent = new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Bangkok',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date());
};
updateClock();
setInterval(updateClock, 60000);
$('#year').textContent = new Date().getFullYear();

const menuButton = $('.menu-toggle');
const mobileMenu = $('.mobile-menu');
const closeMenu = () => {
  document.body.classList.remove('menu-open');
  menuButton.setAttribute('aria-expanded', 'false');
  mobileMenu.inert = true;
};
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  document.body.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  mobileMenu.inert = !open;
});
$$('.mobile-menu a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 760) closeMenu();
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:.08,rootMargin:'0px 0px -35px 0px'});
  $$('.reveal').forEach(element => observer.observe(element));
} else {
  $$('.reveal').forEach(element => element.classList.add('is-visible'));
}

const preview = $('.work-preview');
const previewImg = $('img', preview);
const hoverRows = $$('.work-row');
const canHover = window.matchMedia('(hover:hover) and (pointer:fine)');
hoverRows.forEach(row => {
  row.addEventListener('mouseenter', () => {
    if (!canHover.matches) return;
    previewImg.src = row.dataset.preview;
    preview.classList.add('visible');
  });
  row.addEventListener('mousemove', event => {
    if (!canHover.matches) return;
    preview.style.left = `${event.clientX}px`;
    preview.style.top = `${event.clientY}px`;
  });
  row.addEventListener('mouseleave', () => preview.classList.remove('visible'));
  row.addEventListener('focus', () => preview.classList.remove('visible'));
});

$$('.faq-item button').forEach(button => {
  button.addEventListener('click', () => {
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    $$('.faq-item button').forEach(other => other.setAttribute('aria-expanded', 'false'));
    button.setAttribute('aria-expanded', String(!isOpen));
  });
});

const heroPhoto = $('.hero-photo');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking || reduceMotion.matches || window.innerWidth <= 760) return;
  ticking = true;
  requestAnimationFrame(() => {
    const offset = Math.min(window.scrollY, window.innerHeight) * .11;
    heroPhoto.style.transform = `translate(-50%, ${offset}px)`;
    ticking = false;
  });
}, {passive:true});
