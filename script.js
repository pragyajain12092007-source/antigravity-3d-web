// script.js – Main interactive behavior for all phases

// ---------- Particle initialization ----------
(async () => {
  const { tsParticles } = window;
  await tsParticles.load('particles-js', {
    background: { color: { value: 'transparent' } },
    fpsLimit: 60,
    interactivity: { detectsOn: 'canvas', events: { resize: true } },
    particles: {
      number: { value: 120, density: { enable: true, area: 800 } },
      color: { value: ['#00ffff', '#b400ff'] },
      shape: { type: 'circle' },
      opacity: { value: 0.7 },
      size: { value: 2, random: true },
      move: { enable: true, speed: 2, outMode: 'out' },
      lineLinked: { enable: false },
    },
    detectRetina: true,
  });
})();

// ---------- Scroll handling ----------
let hasPaused = false;
const progressBar = document.querySelector('.scroll-indicator .progress');
const phase1End = document.body.scrollHeight * 0.33;
const phase2End = document.body.scrollHeight * 0.66;

function onScroll() {
  const y = window.scrollY;
  // Phase 1 progress bar (0‑33%)
  const phase1Progress = Math.min(y / phase1End, 1);
  progressBar.style.setProperty('--progress', `${Math.round(phase1Progress * 100)}%`);

  // Pause particles after phase 1
  if (!hasPaused && y >= phase1End) {
    if (window.tsParticles) window.tsParticles.pause();
    hasPaused = true;
  }

  // Toggle phase‑2 active class
  if (y >= phase1End && y < phase2End) {
    document.body.classList.add('phase2-active');
  } else {
    document.body.classList.remove('phase2-active');
  }

  // Fade‑out at bottom (last 200 px)
  const remaining = document.body.scrollHeight - window.innerHeight - y;
  const orbitSection = document.querySelector('.orbit-section');
  if (orbitSection) {
    if (remaining < 200) orbitSection.classList.add('fade-out');
    else orbitSection.classList.remove('fade-out');
  }
}
window.addEventListener('scroll', onScroll);
onScroll(); // initialise state

// ---------- Magnetic button effect ----------
const magneticButtons = document.querySelectorAll('.magnetic-button');
document.addEventListener('mousemove', (e) => {
  // magnetic buttons
  magneticButtons.forEach(btn => {
    const rect = btn.getBoundingClientRect();
    const btnX = rect.left + rect.width / 2;
    const btnY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - btnX) / 10;
    const deltaY = (e.clientY - btnY) / 10;
    const maxOffset = 15; // px
    const offsetX = Math.max(Math.min(deltaX, maxOffset), -maxOffset);
    const offsetY = Math.max(Math.min(deltaY, maxOffset), -maxOffset);
    btn.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
  });

  // 3D card tilt during Phase 2
  const card = document.querySelector('.card');
  if (card && document.body.classList.contains('phase2-active')) {
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const rotateX = (e.clientY - centerY) / -20; // invert for natural feel
    const rotateY = (e.clientX - centerX) / 20;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }
});

document.addEventListener('mouseleave', () => {
  magneticButtons.forEach(btn => (btn.style.transform = 'translate(0,0)'));
  const card = document.querySelector('.card');
  if (card) card.style.transform = 'rotateX(0) rotateY(0)';
});

// ---------- Testimonial slider ----------
let currentSlide = 0;
const slides = document.querySelectorAll('.testimonial-slider .slide');
function showSlide(index) {
  slides.forEach((s, i) => s.classList.toggle('active', i === index));
}
function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}
setInterval(nextSlide, 5000); // 5‑second interval
showSlide(0);
