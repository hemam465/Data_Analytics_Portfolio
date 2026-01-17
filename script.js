// ================== Smooth Scroll ==================
function scrollToSection(id) {
  const section = document.getElementById(id);
  section.scrollIntoView({ behavior: 'smooth' });
}

// ================== Animate Skill Bars ==================
document.addEventListener('DOMContentLoaded', () => {
  const progressBars = document.querySelectorAll('.progress-bar');
  progressBars.forEach(bar => {
    const width = bar.getAttribute('data-width');
    setTimeout(() => {
      bar.style.width = width;
    }, 500);
  });
});

// ================== Active Navbar Link Highlight ==================
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-menu li a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
    if (scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').includes(current)) {
      link.classList.add('active');
    }
  });

  // Navbar background on scroll
  const navbar = document.querySelector('header');
  if (window.scrollY > 50) {
    navbar.style.background = '#11112b';
    navbar.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
  } else {
    navbar.style.background = '#1e1e2f';
    navbar.style.boxShadow = 'none';
  }

  // Show back-to-top button
  const topBtn = document.getElementById('back-to-top');
  if (window.scrollY > 300) {
    topBtn.style.display = 'block';
  } else {
    topBtn.style.display = 'none';
  }
});

// ================== Back-to-Top Button ==================
const backToTop = document.createElement('button');
backToTop.id = 'back-to-top';
backToTop.innerHTML = '↑';
backToTop.style.position = 'fixed';
backToTop.style.bottom = '30px';
backToTop.style.right = '30px';
backToTop.style.padding = '0.5rem 0.75rem';
backToTop.style.fontSize = '1.5rem';
backToTop.style.display = 'none';
backToTop.style.background = '#00bcd4';
backToTop.style.color = '#fff';
backToTop.style.border = 'none';
backToTop.style.borderRadius = '50%';
backToTop.style.cursor = 'pointer';
backToTop.style.zIndex = '1000';
document.body.appendChild(backToTop);

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ================== Hero Typing Animation ==================
const heroText = document.querySelector('.hero-content h2');
const words = ['Data Analyst', 'Python Enthusiast', 'SQL Expert', 'Dashboard Developer'];
let i = 0;
let j = 0;
let currentWord = '';
let isDeleting = false;

function type() {
  if (i >= words.length) i = 0;
  currentWord = words[i];

  if (isDeleting) {
    heroText.textContent = currentWord.substring(0, j--);
  } else {
    heroText.textContent = currentWord.substring(0, j++);
  }

  if (!isDeleting && j === currentWord.length + 1) {
    isDeleting = true;
    setTimeout(type, 1000);
  } else if (isDeleting && j === 0) {
    isDeleting = false;
    i++;
    setTimeout(type, 300);
  } else {
    setTimeout(type, isDeleting ? 50 : 150);
  }
}
type();

// ================== Project Card Hover Animation (Popup Info) ==================
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'scale(1.05)';
    card.style.boxShadow = '0 12px 25px rgba(0,0,0,0.2)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'scale(1)';
    card.style.boxShadow = '0 6px 20px rgba(0,0,0,0.1)';
  });
});
