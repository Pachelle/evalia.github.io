// script.js

// --------------------------
// Smooth scrolling pour la navbar
// --------------------------
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// --------------------------
// Animation des sections au scroll
// --------------------------
const sections = document.querySelectorAll('section');
const options = { threshold: 0.2 };

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
    }
  });
}, options);

sections.forEach(section => {
  section.classList.add('hidden');
  observer.observe(section);
});

// --------------------------
// CTA hover effect
// --------------------------
const cta = document.querySelector('.cta-btn');
cta.addEventListener('mouseenter', () => {
  cta.style.transform = 'scale(1.05)';
});
cta.addEventListener('mouseleave', () => {
  cta.style.transform = 'scale(1)';
});

// --------------------------
// Illustration hover effect (déjà animé via CSS)
// --------------------------
