let slides = document.querySelectorAll('.slide');
let current = 0;

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');
}

function nextSlide() {
  current = (current + 1) % slides.length;
  showSlide(current);
}

function prevSlide() {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
}

// Auto slide every 5 seconds
setInterval(nextSlide, 3000);

// Button events
document.querySelector('.next').addEventListener('click', nextSlide);
document.querySelector('.prev').addEventListener('click', prevSlide);

let count = 0;
const target = 400; // target client count
const speed = 20; // lower = faster
let counted = false; // flag to run once

function updateCounter() {
  const counter = document.getElementById('client-count');
  if (count < target) {
    count++;
    counter.innerText = count;
    setTimeout(updateCounter, speed);
  } else {
    counter.innerText = target;
  }
}

// Intersection Observer to trigger counter when section visible
const clientSection = document.querySelector('#clients');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !counted) {
      updateCounter();
      counted = true;
    }
  });
}, { threshold: 0.5 }); // trigger when 50% visible

observer.observe(clientSection);


// Navbar toggle
const toggle = document.querySelector('.toggle-menu');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

toggle.addEventListener('click', (e) => {
  e.stopPropagation(); // prevent document click from firing
  navLinks.classList.toggle('active');
});

// Close nav when a link is clicked and smooth scroll
navItems.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });

    // Close toggle menu
    navLinks.classList.remove('active');
  });
});

// Close toggle menu when clicking outside
document.addEventListener('click', (e) => {
  if (!navLinks.contains(e.target) && !toggle.contains(e.target)) {
    navLinks.classList.remove('active');
  }
});

