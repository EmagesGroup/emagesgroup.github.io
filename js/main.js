// Iconos
lucide.createIcons();

// Header sombra al hacer scroll
window.addEventListener('scroll', () => {
  const h = document.querySelector('header');
  if (h) h.style.boxShadow = window.scrollY > 40 ? '0 4px 25px rgba(0,0,0,.12)' : '0 2px 15px rgba(0,0,0,.06)';
});

// Animación fade-in al hacer scroll
const io = new IntersectionObserver((e) => {
  e.forEach(en => en.isIntersecting && en.target.classList.add('visible'));
}, { threshold: 0.1 });
document.querySelectorAll('.fade-in').forEach(el => io.observe(el));

// Buscador de vacantes (solo en bolsa.html)
function filterJobs() {
  const q = document.getElementById('jobSearch')?.value.toLowerCase() || '';
  document.querySelectorAll('.job-card').forEach(card => {
    card.style.display = card.textContent.toLowerCase().includes(q) ? 'flex' : 'none';
  });
}
document.getElementById('jobSearch')?.addEventListener('keyup', filterJobs);
