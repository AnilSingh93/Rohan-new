// Navigation, hero carousel, FAQ, and demo enquiry form
const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const bodyNav = document.querySelector('body');
menuButton?.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  const body = bodyNav.classList.toggle('openMenu');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '✕' : '☰';
});
document.querySelectorAll('.nav-dropdown > a').forEach(link => {
  link.addEventListener('click', event => {
    if (window.matchMedia('(max-width: 800px)').matches) {
      event.preventDefault();
      link.parentElement.classList.toggle('open');
    }
  });
});
document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', () => {
    if (!link.parentElement.classList.contains('nav-dropdown')) {
      mainNav.classList.remove('open');
      bodyNav.classList.remove('openMenu');
      menuButton?.setAttribute('aria-expanded', 'false');
      if (menuButton) menuButton.textContent = '☰';
    }
  });
});

const heroBg = document.getElementById('heroBg');
const heroSlides = heroBg ? Array.from(heroBg.querySelectorAll('img')) : [];
const count = document.querySelector('.hero-count');
const heroBottomCount = document.querySelector('.hero-bottom span:first-child');
const SLIDE_INTERVAL_MS = 5000;
let currentSlide = 0;
let slideTimer = null;

function formatSlideNum(num) {
  return String(num).padStart(2, '0');
}

function showSlide(index) {
  const totalSlides = heroSlides.length;
  if (!heroBg || totalSlides === 0) return;

  currentSlide = (index + totalSlides) % totalSlides;
  heroBg.style.transform = `translateX(-${currentSlide * 100}%)`;

  const currentLabel = formatSlideNum(currentSlide + 1);
  const totalLabel = formatSlideNum(totalSlides);

  if (count) count.innerHTML = `${currentLabel} <i></i> ${totalLabel}`;
  if (heroBottomCount) heroBottomCount.textContent = `${currentLabel} — ${totalLabel}`;
}

function startAutoSlide() {
  if (heroSlides.length <= 1) return;
  clearInterval(slideTimer);
  slideTimer = setInterval(() => showSlide(currentSlide + 1), SLIDE_INTERVAL_MS);
}

function goToSlide(index) {
  showSlide(index);
  startAutoSlide();
}

document.querySelector('.hero-next')?.addEventListener('click', () => goToSlide(currentSlide + 1));
document.querySelector('.hero-prev')?.addEventListener('click', () => goToSlide(currentSlide - 1));

showSlide(0);
startAutoSlide();

// Demo form: prepares an email to the school. Replace with your backend endpoint for production.
document.getElementById('enquiryForm')?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent('Website enquiry — ' + data.get('course'));
  const body = encodeURIComponent(
    `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone')}\nCourse: ${data.get('course')}\n\nMessage:\n${data.get('message')}`
  );
  window.location.href = `mailto:info@rishikeshyogkendra.com?subject=${subject}&body=${body}`;
});
