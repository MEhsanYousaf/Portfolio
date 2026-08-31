// ================================================
// SKILLS DATA
// Expert Tip: Data alag rakhna = easy to update.
// Sirf yahan change karo, UI automatically update hoga.
// ================================================
const skills = [
  { name: 'WordPress',   icon: '🌐', level: 80, category: 'CMS'       },
  { name: 'WooCommerce', icon: '🛒', level: 82, category: 'CMS'       },
  { name: 'HTML5',       icon: '🏗️', level: 92, category: 'Frontend'  },
  { name: 'CSS3',        icon: '🎨', level: 88, category: 'Frontend'  },
  { name: 'Bootstrap',   icon: '📐', level: 85, category: 'Frontend'  },
  { name: 'JavaScript',  icon: '⚡', level: 70, category: 'Frontend'  },
  { name: 'PHP',         icon: '🔧', level: 60, category: 'Backend'   },
  { name: 'MySQL',       icon: '🗄️', level: 50, category: 'Backend'   },
  // { name: 'React.js',    icon: '⚛️', level: 0, category: 'Learning'  },
  // { name: 'Git',         icon: '🌿', level: 70, category: 'Tools'     },
];

// Skills HTML generate karo
// .map() = har item ke liye HTML banao
// .join('') = array ko ek string banao
document.getElementById('skillsGrid').innerHTML = skills.map(skill => `
  <div class="glass skill-card reveal">
    <div class="skill-top">
      <div class="skill-icon">${skill.icon}</div>
      <div>
        <div class="skill-name">${skill.name}</div>
        <div class="skill-cat">${skill.category}</div>
      </div>
    </div>
    <div class="skill-footer">
      <span style="font-size:12px; color:var(--text-mid);">Proficiency</span>
      <span class="skill-pct">${skill.level}%</span>
    </div>
    <div class="bar-track">
      <div class="bar-fill" data-level="${skill.level}"></div>
    </div>
  </div>
`).join('');


// ================================================
// MOUSE TRACKING — CURSOR GLOW
// Expert Tip: mousemove har mouse movement pe fire hota hai.
// requestAnimationFrame screen refresh ke saath sync karta hai.
// transform = GPU pe chalta hai = smooth 60fps animation.
// top/left change karna slow hota — transform fast hai.
// ================================================
const cursorGlow = document.getElementById('cursorGlow');
let rafId;

window.addEventListener('mousemove', (e) => {
  cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(() => {
    // 250 = half of 500px glow size, centers it on cursor
    cursorGlow.style.transform =
      `translate(${e.clientX - 250}px, ${e.clientY - 250}px)`;
  });
});

// Mouse window se bahar jaye to glow hide karo
window.addEventListener('mouseleave', () => {
  cursorGlow.style.transform = 'translate(-9999px, -9999px)';
});


// ================================================
// NAVBAR SCROLL EFFECT
// Expert Tip: scroll event pe class add/remove karo.
// CSS class mein background aur blur define hai.
// passive:true = scroll performance improve hoti hai.
// ================================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });


// ================================================
// SCROLL REVEAL — IntersectionObserver
// Expert Tip: Yeh scroll event se better hai kyunki:
// - Browser khud handle karta hai (efficient)
// - Continuously check nahi karta
// - Battery friendly on mobile
//
// threshold: 0.15 = element 15% visible ho to fire karo
// rootMargin = viewport ke 50px pehle trigger karo
// ================================================
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // CSS class add karo = animation trigger hogi
        entry.target.classList.add('visible');

        // Skill bars animate karo
        entry.target.querySelectorAll('.bar-fill').forEach(bar => {
          // data-level="90" → style.width = "90%"
          // CSS transition: width 1.4s = smooth fill
          bar.style.width = bar.dataset.level + '%';
        });

        // Ek baar animate ho to dobara mat karo
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  }
);

// Saare .reveal elements observe karo
document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});


// ================================================
// DARK / LIGHT MODE TOGGLE
// Expert Tip: data-theme attribute <html> pe set karo.
// CSS [data-theme="light"] selector variables override karta hai.
// localStorage = preference browser close hone ke baad bhi yaad rahe.
// ================================================
const themeBtn = document.getElementById('themeBtn');
const html = document.documentElement; // = <html> element

// Load saved theme from localStorage (persists after page refresh)
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeBtn.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';

  html.setAttribute('data-theme', next);        // Switch theme
  localStorage.setItem('theme', next);           // Save preference
});


// ================================================
// SMOOTH SCROLL
// Expert Tip: preventDefault() = default jump rokta hai.
// scrollIntoView smooth = animated scroll karta hai.
// ================================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href.length > 1) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Mobile menu band karo agar open ho
        mobileNav.classList.remove('open');
        burgerBtn.classList.remove('active');
      }
    }
  });
});


// ================================================
// MOBILE MENU
// Expert Tip: classList.toggle = ek baar add, ek baar remove.
// Burger animation CSS mein hai (.burger.active).
// ================================================
const burgerBtn = document.getElementById('burgerBtn');
const mobileNav = document.getElementById('mobileNav');

burgerBtn.addEventListener('click', () => {
  burgerBtn.classList.toggle('active');
  mobileNav.classList.toggle('open');
});


// ================================================
// CONTACT FORM
// Expert Tip: preventDefault = page refresh rokta hai.
// Real project mein fetch() API use karo ya EmailJS.
// ================================================
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = document.getElementById('submitBtn');
  const msg = document.getElementById('successMsg');

  // Loading state dikhao
  btn.textContent = 'Sending...';
  btn.disabled = true;
  btn.style.opacity = '0.7';

  // 1.2 seconds baad success dikhao (real mein fetch hoga)
  setTimeout(() => {
    btn.textContent = '✅ Message Sent!';
    btn.style.opacity = '1';
    msg.style.display = 'block';
    e.target.reset();

    // 4 seconds baad reset karo
    setTimeout(() => {
      btn.textContent  = 'Send Message →';
      btn.disabled     = false;
      msg.style.display = 'none';
    }, 4000);
  }, 1200);
});


// ================================================
// HERO PARALLAX EFFECT
// Expert Tip: Scroll pe hero thoda upar jaata hai.
// Yeh depth illusion deta hai.
// 0.3 = hero scroll speed ka 30% — slow = depth
// opacity = 600px scroll ke baad fade out
// ================================================
const heroSection = document.querySelector('.hero');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  if (heroSection && scrolled < window.innerHeight) {
    heroSection.style.transform = `translateY(${scrolled * 0.25}px)`;
    heroSection.style.opacity   = 1 - scrolled / 700;
  }
}, { passive: true });


// ================================================
// SCROLL CUE — hide when user scrolls
// ================================================
const scrollCue = document.getElementById('scrollCue');
window.addEventListener('scroll', () => {
  if (scrollCue) {
    scrollCue.style.opacity = window.scrollY > 100 ? '0' : '1';
    scrollCue.style.transition = 'opacity 0.4s ease';
  }
}, { passive: true });
