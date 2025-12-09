const htmlEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const storedTheme = localStorage.getItem('realeza-theme');
if (storedTheme === 'light' || storedTheme === 'dark') {
  htmlEl.setAttribute('data-theme', storedTheme);
} else {
  htmlEl.setAttribute('data-theme', 'dark');
}
function toggleTheme() {
  const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('realeza-theme', next);
}
if (themeToggle) themeToggle.addEventListener('click', toggleTheme);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('appear');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const whatsappBtn = document.getElementById('whatsappBtn');
if (whatsappBtn) {
  const phone = whatsappBtn.dataset.phone || '';
  const message = 'Olá! Quero fazer um pedido no Restaurante Realeza.';
  const encoded = encodeURIComponent(message);
  const base = phone ? `https://wa.me/${phone}` : 'https://wa.me/';
  whatsappBtn.setAttribute('href', `${base}?text=${encoded}`);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href');
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

