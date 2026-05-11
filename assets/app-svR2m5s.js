// start the Stimulus application
import './bootstrap.js';

// Mobile menu toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

const closeMobileMenu = () => {
  navMenu.classList.add('hidden');
  mobileMenuToggle.textContent = '☰';
  mobileMenuToggle.setAttribute('aria-expanded', 'false');
};

const openMobileMenu = () => {
  navMenu.classList.remove('hidden');
  mobileMenuToggle.textContent = '✕';
  mobileMenuToggle.setAttribute('aria-expanded', 'true');
};

mobileMenuToggle.addEventListener('click', () => {
  if (navMenu.classList.contains('hidden')) {
    openMobileMenu();
  } else {
    closeMobileMenu();
  }
});

navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth < 1024) closeMobileMenu();
  });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  lastScroll = currentScroll;
});

// Animate elements on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
    }
  });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.feature-card, .timeline-card, section').forEach(el => {
  el.style.animationPlayState = 'paused';
  observer.observe(el);
});
