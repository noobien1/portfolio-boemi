/* ============================================================
   PORTFOLIO JAVASCRIPT
   Bhuvana Madha Pangkey Portfolio
   ============================================================ */

/* ───────────────────────── PARTICLES ───────────────────────── */
(function spawnParticles() {
  const container = document.getElementById('particles');
  const colors = ['#a78bfa', '#60a5fa', '#f472b6', '#34d399', '#f4c55b'];

  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');

    const size = Math.random() * 6 + 2;
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      bottom: -10px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration: ${Math.random() * 10 + 8}s;
      animation-delay: ${Math.random() * 8}s;
    `;
    container.appendChild(p);
  }
})();

/* ───────────────────── WELCOME → PORTFOLIO ─────────────────── */
function enterPortfolio() {
  const welcome = document.getElementById('welcome-screen');
  const portfolio = document.getElementById('portfolio');

  welcome.classList.add('fade-out');

  setTimeout(() => {
    welcome.style.display = 'none';
    portfolio.classList.remove('hidden');
    portfolio.style.opacity = '0';

    requestAnimationFrame(() => {
      portfolio.style.transition = 'opacity 0.6s ease';
      portfolio.style.opacity = '1';
    });

    // After portfolio fades in, animate skill bars if on skills tab
    // (preload — runs when user visits skills)
  }, 800);
}

/* ─────────────────────── TAB SWITCHING ─────────────────────── */
let currentTab = 'home';

function switchTab(tabName, btnEl) {
  if (tabName === currentTab) return;

  // Deactivate old tab with fade-out
  const oldTab = document.getElementById('tab-' + currentTab);
  oldTab.style.animation = 'none';
  oldTab.style.opacity = '0';
  oldTab.style.transform = 'translateY(-16px)';
  oldTab.style.transition = 'opacity 0.25s ease, transform 0.25s ease';

  setTimeout(() => {
    oldTab.classList.remove('active');
    oldTab.style.cssText = '';

    currentTab = tabName;

    const newTab = document.getElementById('tab-' + tabName);
    newTab.classList.add('active');

    // Trigger re-animation
    newTab.style.animation = 'none';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        newTab.style.animation = '';
      });
    });

    // Animate skill bars if switching to skills
    if (tabName === 'skills') animateSkillBars();

  }, 250);

  // Update nav buttons
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

  // Find the correct nav button
  if (btnEl && btnEl.classList && btnEl.classList.contains('nav-btn')) {
    btnEl.classList.add('active');
  } else {
    // Find by matching text
    document.querySelectorAll('.nav-btn').forEach(b => {
      if (b.textContent.trim().toLowerCase() === tabName.toLowerCase()) {
        b.classList.add('active');
      }
    });
  }
}

/* ─────────────────────── SKILL BARS ────────────────────────── */
let skillsAnimated = false;

function animateSkillBars() {
  if (skillsAnimated) return;
  skillsAnimated = true;

  document.querySelectorAll('.skill-fill').forEach(fill => {
    const target = fill.dataset.target;
    setTimeout(() => {
      fill.style.width = target;
    }, 150);
  });
}

/* ─────────────────────── MODAL SYSTEM ──────────────────────── */
function openModal(id) {
  const modal = document.getElementById(id);
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Trap focus (basic)
  const focusable = modal.querySelectorAll('button, a, input, textarea');
  if (focusable.length) focusable[0].focus();
}

function closeModal(id) {
  const modal = document.getElementById(id);
  const inner = modal.querySelector('.modal');

  // Scale-down animation before hiding
  inner.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
  inner.style.transform = 'scale(0.88) translateY(20px)';
  inner.style.opacity = '0';

  setTimeout(() => {
    modal.classList.remove('open');
    inner.style.cssText = '';
    document.body.style.overflow = '';
  }, 300);
}

function closeModalOverlay(event, id) {
  if (event.target === event.currentTarget) closeModal(id);
}

// Close modals with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => closeModal(m.id));
  }
});

/* ─────────────────────── CONTACT FORM ──────────────────────── */
function submitForm(e) {
  e.preventDefault();

  const btn = e.target.querySelector('button[type=submit]');
  const originalText = btn.textContent;

  btn.textContent = 'Sending...';
  btn.disabled = true;
  btn.style.opacity = '0.75';

  // Simulate send (replace with real backend / EmailJS)
  setTimeout(() => {
    btn.textContent = originalText;
    btn.disabled = false;
    btn.style.opacity = '';
    e.target.reset();
    showToast('✅ Message sent successfully!');
  }, 1500);
}

/* ─────────────────────── TOAST ─────────────────────────────── */
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

/* ─────────────────── SCROLL-BASED NAVBAR ───────────────────── */
// Shrink navbar on scroll
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  if (window.scrollY > 40) {
    nav.style.padding = '0.65rem 3rem';
  } else {
    nav.style.padding = '1rem 3rem';
  }
});

/* ─────────────── INTERSECTION OBSERVER (Cards) ─────────────── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

// Observe cards when portfolio is shown
function observeCards() {
  document.querySelectorAll('.about-card, .skill-card, .project-card, .timeline-item').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    observer.observe(card);
  });
}

/* ─────────────────────── CUSTOM CURSOR ─────────────────────── */
function initCustomCursor() {
  const dot = document.querySelector('.cursor-dot');
  const outline = document.querySelector('.cursor-outline');
  
  window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;
    
    dot.style.left = `${posX}px`;
    dot.style.top = `${posY}px`;
    
    // Slight delay for outline for elastic feel
    setTimeout(() => {
      outline.style.left = `${posX}px`;
      outline.style.top = `${posY}px`;
    }, 50);
  });
  
  // Apply hover effect over clickable elements
  const hoverables = document.querySelectorAll('a, button, input, textarea, .glass');
  hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.add('cursor-hover')); // Temporary remove
    // Re-added correctly:
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

/* ─────────────────────── TYPEWRITER EFFECT ───────────────────── */
function initTypewriter() {
  const textElem = document.querySelector('.typewriter-text');
  if (!textElem) return;

  const roles = [
    "Junior Web Developer",
    "UI/UX Enthusiast",
    "Creative Explorer",
    "Tech Learner"
  ];
  
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;
  
  function type() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      textElem.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // faster delete
    } else {
      textElem.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 120;
    }
    
    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 1500; // pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // pause before typing new
    }
    
    setTimeout(type, typingSpeed);
  }
  
  type();
}

/* ─────────────────────── 3D CARD TILT ──────────────────────── */
function initCardTilt() {
  // Disable 3D tilt on mobile/touch screens
  if (window.matchMedia("(max-width: 768px)").matches || window.matchMedia("(pointer: coarse)").matches) {
    return;
  }

  const cards = document.querySelectorAll('.glass');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg
      const rotateY = ((x - centerX) / centerX) * 10;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      card.style.transition = 'transform 0.1s ease';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      card.style.transition = 'transform 0.5s ease';
    });
  });
}

/* ─────────────────────── INIT ──────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  observeCards();
  initCustomCursor();
  initTypewriter();
  initCardTilt();

  // Slight delay then auto-observe portfolio once visible
  const portfolioEl = document.getElementById('portfolio');
  const portfolioObserver = new MutationObserver(() => {
    if (!portfolioEl.classList.contains('hidden')) {
      observeCards();
      portfolioObserver.disconnect();
    }
  });
  portfolioObserver.observe(portfolioEl, { attributes: true, attributeFilter: ['class'] });
});
