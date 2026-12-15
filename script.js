const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '×' : '☰';
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

// Carrusel sencillo de la portada: utiliza imágenes ya publicadas en el sitio.
const hero = document.querySelector('.hero');
const slides = [
  'assets/slide01.jpg',
  'assets/slide02.jpg',
  'assets/slide03.jpg'
];
const dots = [...document.querySelectorAll('.dot')];
let currentSlide = 0;

function showSlide(index) {
  currentSlide = index;
  hero.style.backgroundImage = `url("${slides[index]}")`;
  dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
}
dots.forEach((dot, index) => dot.addEventListener('click', () => showSlide(index)));
setInterval(() => showSlide((currentSlide + 1) % slides.length), 6000);

// No se envía el formulario: se informa que aún falta configurar el servicio receptor.
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('formNote').textContent =
    'El diseño está listo, pero para recibir mensajes debemos conectar este formulario a un correo o servicio backend.';
});
