const navToggle = document.querySelector('.nav__toggle');
const menu = document.getElementById('menu');
const tabs = document.querySelectorAll('.tab');
const accordionItems = document.querySelectorAll('.accordion__item');

navToggle?.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(btn => btn.classList.remove('active'));
    tab.classList.add('active');
  });
});

accordionItems.forEach(btn => {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    accordionItems.forEach(item => item.setAttribute('aria-expanded', 'false'));
    btn.setAttribute('aria-expanded', String(!expanded));
  });
});

// playful confetti effect on hero CTA submit
const form = document.querySelector('.cta__form');
form?.addEventListener('submit', event => {
  event.preventDefault();
  sprinkle();
  form.reset();
});

function sprinkle() {
  const container = document.body;
  for (let i = 0; i < 22; i++) {
    const dot = document.createElement('span');
    dot.className = 'confetti';
    dot.style.left = Math.random() * 100 + 'vw';
    dot.style.background = randomColor();
    dot.style.animationDelay = `${Math.random() * 0.4}s`;
    container.appendChild(dot);
    setTimeout(() => dot.remove(), 2200);
  }
}

function randomColor() {
  const colors = ['#ffd800', '#4f26ff', '#f16ce5', '#2dd6c0', '#a85cf9'];
  return colors[Math.floor(Math.random() * colors.length)];
}
