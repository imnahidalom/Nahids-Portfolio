// ── LOADER ──────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    startAnimations();
  }, 2000);
});

// ── CUSTOM CURSOR ────────────────────────
const dot = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
function animCursor() {
  dot.style.left = (mx - 4) + 'px'; dot.style.top = (my - 4) + 'px';
  rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
  ring.style.left = (rx - 18) + 'px'; ring.style.top = (ry - 18) + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();
document.querySelectorAll('a,button,.skill-tab,.filter-btn,.project-link-btn,.tech-icon-card,.platform-badge,.blog-card').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-expand'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-expand'));
});

//  SCROLL PROGRESS 
const sp = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  sp.style.width = pct + '%';
});

// ── NAVBAR ───────────────────────────────
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a, #mobile-menu a');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  // Back to top
  document.getElementById('back-to-top').classList.toggle('visible', window.scrollY > 500);
  // Active nav
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 140) current = s.id; });
  navLinks.forEach(l => { l.classList.toggle('active', l.getAttribute('href') === '#' + current); });
});

// ── HAMBURGER ────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  hamburger.classList.remove('open'); mobileMenu.classList.remove('open');
}));

// ── SMOOTH SCROLL ────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// ── THEME TOGGLE ─────────────────────────
const themeBtn = document.getElementById('theme-toggle');
let isDark = true;
themeBtn.addEventListener('click', () => {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  themeBtn.innerHTML = isDark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
});

// ── TYPING EFFECT ────────────────────────
const roles = ['Web Developer', 'Frontend Developer', 'React Learner', 'Node.js Developer', 'CST Student', 'Problem Solver'];
let roleIndex = 0, charIndex = 0, isDeleting = false;
function typeText() {
  const current = roles[roleIndex];
  const el = document.getElementById('typing-text');
  if (!el) return;
  if (isDeleting) { el.textContent = current.substring(0, charIndex--); }
  else { el.textContent = current.substring(0, charIndex++); }
  if (!isDeleting && charIndex === current.length + 1) { isDeleting = true; setTimeout(typeText, 1800); return; }
  if (isDeleting && charIndex === 0) { isDeleting = false; roleIndex = (roleIndex + 1) % roles.length; }
  setTimeout(typeText, isDeleting ? 55 : 90);
}
setTimeout(typeText, 2200);

// ── SCROLL REVEAL ────────────────────────
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); } });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('[data-reveal]').forEach(el => revealObs.observe(el));

// ── COUNTERS ─────────────────────────────
function animateCounter(el) {
  const target = +el.dataset.target;
  const duration = 1800;
  const start = Date.now();
  const update = () => {
    const elapsed = Date.now() - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  };
  requestAnimationFrame(update);
}
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.counter,[data-target]').forEach(c => animateCounter(c));
      counterObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('#about,#home .hero-stats').forEach(s => counterObs.observe(s));

// ── SKILL BARS ───────────────────────────
const skillObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll('#skills').forEach(s => skillObs.observe(s));

// ── SKILL TABS ───────────────────────────
document.querySelectorAll('.skill-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.skill-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.skills-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    const panel = document.getElementById('tab-' + tab.dataset.tab);
    if (panel) {
      panel.classList.add('active');
      setTimeout(() => {
        panel.querySelectorAll('.skill-fill').forEach(b => b.style.width = b.dataset.width + '%');
      }, 100);
    }
  });
});
// Init first tab bars
setTimeout(() => {
  document.querySelectorAll('#tab-frontend .skill-fill').forEach(b => b.style.width = b.dataset.width + '%');
}, 2500);

// ── PROJECT FILTERS ──────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      const cats = card.dataset.category || '';
      const show = filter === 'all' || cats.includes(filter);
      card.classList.toggle('hide', !show);
      card.style.animation = show ? 'fadeReveal 0.4s ease' : '';
    });
  });
});

// ── TESTIMONIALS SLIDER ──────────────────
const track = document.getElementById('testimonials-track');
const dotsContainer = document.getElementById('slider-dots');
let slideIndex = 0;
const totalCards = track ? track.children.length : 5;
const visibleCount = () => window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
// Build dots
for (let i = 0; i < Math.ceil(totalCards / visibleCount()); i++) {
  const d = document.createElement('div');
  d.className = 'slider-dot' + (i === 0 ? ' active' : '');
  d.onclick = () => goToSlide(i);
  dotsContainer.appendChild(d);
}
function updateSlider() {
  if (!track) return;
  const cardW = track.children[0].offsetWidth + 24;
  track.style.transform = `translateX(-${slideIndex * cardW}px)`;
  document.querySelectorAll('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === slideIndex));
}
function goToSlide(i) {
  const maxSlide = Math.max(0, totalCards - visibleCount());
  slideIndex = Math.max(0, Math.min(i, maxSlide));
  updateSlider();
}
document.getElementById('prev-btn')?.addEventListener('click', () => goToSlide(slideIndex - 1));
document.getElementById('next-btn')?.addEventListener('click', () => goToSlide(slideIndex + 1));
// Auto slide
setInterval(() => goToSlide((slideIndex + 1) % Math.ceil(totalCards / visibleCount())), 4500);

// ── GITHUB CONTRIBUTION GRID ─────────────
(function buildContribGrid() {
  const grid = document.getElementById('contrib-grid');
  if (!grid) return;
  const levels = [0,0,0,1,1,2,2,3,4,3,2,1];
  for (let i = 0; i < 52 * 7; i++) {
    const cell = document.createElement('div');
    cell.className = 'contrib-cell';
    const r = Math.random();
    if (r > 0.85) cell.classList.add('l4');
    else if (r > 0.7) cell.classList.add('l3');
    else if (r > 0.5) cell.classList.add('l2');
    else if (r > 0.3) cell.classList.add('l1');
    grid.appendChild(cell);
  }
})();

// ── PARTICLES ────────────────────────────
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
  resize();
  window.addEventListener('resize', resize);
  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W; this.y = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.4; this.vy = (Math.random() - 0.5) * 0.4;
      this.r = Math.random() * 1.5 + 0.5; this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,212,255,${this.alpha})`; ctx.fill();
    }
  }
  for (let i = 0; i < 80; i++) particles.push(new Particle());
  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    // Lines between close particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0,212,255,${(1 - dist / 100) * 0.15})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// ── CONTACT FORM ─────────────────────────
function handleFormSubmit() {
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  form.style.display = 'none';
  success.style.display = 'block';
}

// ── AI CHAT WIDGET ───────────────────────
let chatOpen = false;
const chatReplies = {
  default: ["I'd recommend reaching out via the contact form for detailed inquiries!", "Nahid typically responds within 24 hours.", "Feel free to check out the projects section!"],
  available: ["Yes! Alex is currently open to new opportunities and freelance projects.", "His availability calendar is usually clear — reach out via email."],
  price: ["Pricing depends on project scope. Alex's rates start at $120/hr for contract work.", "For fixed-price projects, fill out the contact form with your requirements."],
  stack: ["Alex specializes in React, Next.js, Node.js, TypeScript, Python, AWS, and Docker.", "He's also experienced with AI/ML integrations using OpenAI, LangChain, and vector databases."],
  hire: ["To hire Alex, use the contact form or email directly at nahid@gmail.com.", "He's open to full-time, contract, and freelance arrangements."],
};
function toggleChat() {
  chatOpen = !chatOpen;
  document.getElementById('chat-popup').classList.toggle('open', chatOpen);
}
function sendChat() {
  const input = document.getElementById('chat-input');
  const msg = input.value.trim();
  if (!msg) return;
  const msgs = document.getElementById('chat-messages');
  msgs.innerHTML += `<div class="chat-msg user">${msg}</div>`;
  input.value = '';
  msgs.scrollTop = msgs.scrollHeight;
  setTimeout(() => {
    const lower = msg.toLowerCase();
    let reply;
    if (lower.includes('availab') || lower.includes('hire') || lower.includes('work')) reply = chatReplies.hire[0];
    else if (lower.includes('price') || lower.includes('cost') || lower.includes('rate')) reply = chatReplies.price[0];
    else if (lower.includes('stack') || lower.includes('skill') || lower.includes('tech')) reply = chatReplies.stack[0];
    else reply = chatReplies.default[Math.floor(Math.random() * chatReplies.default.length)];
    msgs.innerHTML += `<div class="chat-msg bot">${reply}</div>`;
    msgs.scrollTop = msgs.scrollHeight;
  }, 700);
}
function handleChatKey(e) { if (e.key === 'Enter') sendChat(); }

// ── VISITOR COUNTER ANIMATION ─────────────
function animateCounter2(el, target) {
  let val = Math.floor(target * 0.85);
  const step = () => {
    if (val < target) { val++; el.textContent = val.toLocaleString(); setTimeout(step, 30); }
  };
  step();
}
setTimeout(() => {
  const vc = document.getElementById('visitor-count');
  if (vc) animateCounter2(vc, 1247);
}, 3000);

// ── START ANIMATIONS ────────────────────
function startAnimations() {
  document.querySelectorAll('[data-reveal]').forEach(el => revealObs.observe(el));
}

// Mouse parallax on hero
document.addEventListener('mousemove', e => {
  const hero = document.querySelector('.hero-image-container');
  if (!hero) return;
  const xPct = (e.clientX / window.innerWidth - 0.5) * 2;
  const yPct = (e.clientY / window.innerHeight - 0.5) * 2;
  hero.style.transform = `perspective(1000px) rotateY(${xPct * 5}deg) rotateX(${-yPct * 5}deg)`;
});

console.log('%c Nahid · Portfolio', 'font-size:24px;font-weight:bold;color:#00d4ff;');
console.log('%c Built with ♥ · Web Developer from Bangladesh', 'font-size:14px;color:#7b5ea7');