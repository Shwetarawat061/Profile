document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* 1. Interactive Project Filter Tabs */
  const tabButtons = document.querySelectorAll('.tab-btn');
  const projectCards = document.querySelectorAll('.project-card');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* 2. Dynamic Typing Simulation for Subheader */
  const roles = [
    'Full-Stack Builder',
    'AI / ML Engineer',
    'Applied NLP Explorer',
    'Generative AI Explorer',
    'Speech AI Explorer',
    'Rapid Prototyper'
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const roleElement = document.querySelector('.role-text');

  if (roleElement) {
    function typeLoop() {
      const currentRole = roles[roleIndex];
      let displayText = '';

      if (isDeleting) {
        displayText = currentRole.substring(0, charIndex - 1);
        charIndex--;
      } else {
        displayText = currentRole.substring(0, charIndex + 1);
        charIndex++;
      }

      roleElement.innerHTML = `${displayText}<span class="cursor">_</span>`;

      let speed = isDeleting ? 40 : 80;

      if (!isDeleting && charIndex === currentRole.length) {
        speed = 1800;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
      }

      setTimeout(typeLoop, speed);
    }

    if (reduceMotion.matches) {
      roleElement.innerHTML = 'AI / ML Engineer<span class="cursor">_</span>';
    } else {
      typeLoop();
    }
  }

  /* 3. Scroll reveal with per-group stagger */
  const revealElements = Array.from(document.querySelectorAll('.reveal'));

  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const siblings = el.parentElement
          ? Array.from(el.parentElement.children).filter(child => child.classList.contains('reveal'))
          : [];
        const index = Math.max(0, siblings.indexOf(el));
        setTimeout(() => el.classList.add('visible'), Math.min(index, 6) * 80);
        revealObserver.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('visible'));
  }

  /* 4. Animated stat counters */
  const statsBar = document.getElementById('statsBar');

  function animateCount(el) {
    const target = parseFloat(el.dataset.count || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';

    if (reduceMotion.matches) {
      el.textContent = target.toFixed(decimals) + suffix;
      return;
    }

    const duration = 1500;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  function runCounters() {
    if (!statsBar) return;
    statsBar.querySelectorAll('.stat-number').forEach((el, i) => {
      setTimeout(() => animateCount(el), i * 120);
    });
  }

  if (statsBar) {
    if ('IntersectionObserver' in window) {
      const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            runCounters();
            observer.disconnect();
          }
        });
      }, { threshold: 0.4 });
      statsObserver.observe(statsBar);
    } else {
      runCounters();
    }
  }

  /* 5. Live IST clock (hero tag + terminal header) */
  const liveClock = document.getElementById('liveClock');
  const feedTime = document.getElementById('feedTime');

  function updateClock() {
    const time = new Date().toLocaleTimeString('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour12: false
    });
    if (liveClock) liveClock.textContent = time;
    if (feedTime) feedTime.textContent = time;
  }

  updateClock();
  setInterval(updateClock, 1000);

  /* 6. Streaming terminal feed */
  const termFeed = document.getElementById('termFeed');
  const feedMessages = [
    'boot --profile=shweta.rawat',
    'load stack: python, react, fastapi',
    'intern: ai-ml @ eduskills',
    'speech ai: verivox loaded',
    'sync projects: 10+ indexed',
    'cgpa: 9.61 / 10.0',
    'scholar: katalyst',
    'gssoc: open source contributor',
    'focus: genai, rag, speech ai',
    'status: open_to_work = true',
    'location: pune, in (utc+05:30)'
  ];

  if (termFeed) {
    let feedIndex = 0;

    function appendFeedLine(text, done) {
      const line = document.createElement('div');
      line.className = 'live-line is-typing';

      const prompt = document.createElement('span');
      prompt.className = 'term-prompt';
      prompt.textContent = '>';

      const body = document.createElement('span');
      body.className = 'term-text';

      line.appendChild(prompt);
      line.appendChild(body);
      termFeed.appendChild(line);

      while (termFeed.children.length > 4) {
        termFeed.removeChild(termFeed.firstElementChild);
      }

      if (reduceMotion.matches) {
        body.textContent = text;
        line.classList.remove('is-typing');
        setTimeout(done, 1800);
        return;
      }

      let i = 0;
      const typer = setInterval(() => {
        body.textContent = text.slice(0, ++i);
        if (i >= text.length) {
          clearInterval(typer);
          line.classList.remove('is-typing');
          setTimeout(done, 1000);
        }
      }, 24);
    }

    function loopFeed() {
      const text = feedMessages[feedIndex % feedMessages.length];
      feedIndex++;
      appendFeedLine(text, loopFeed);
    }

    setTimeout(loopFeed, 700);
  }

  /* 7. Portrait tilt on pointer move */
  const portraitFrame = document.getElementById('portraitFrame');
  const heroVisual = document.querySelector('.hero-visual');

  if (portraitFrame && heroVisual && !reduceMotion.matches) {
    let tiltFrame = null;

    heroVisual.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      const rect = portraitFrame.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;

      if (tiltFrame) cancelAnimationFrame(tiltFrame);
      tiltFrame = requestAnimationFrame(() => {
        portraitFrame.style.transform =
          `rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg)`;
      });
    });

    heroVisual.addEventListener('pointerleave', () => {
      if (tiltFrame) cancelAnimationFrame(tiltFrame);
      portraitFrame.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  /* 8. Scroll progress, parallax and active nav link */
  const progressEl = document.getElementById('scrollProgress');
  const sections = Array.from(document.querySelectorAll('section[id], footer[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  let scrollTicking = false;

  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;

    if (progressEl) {
      progressEl.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
    }

    if (heroVisual && !reduceMotion.matches) {
      heroVisual.style.setProperty('--parallax', `${Math.min(y * 0.05, 40).toFixed(1)}px`);
    }

    let currentId = '';
    const lastSection = sections[sections.length - 1];
    const lastTop = lastSection ? lastSection.getBoundingClientRect().top : Infinity;

    if (lastTop < window.innerHeight * 0.75) {
      currentId = lastSection.id;
    } else {
      const probe = y + window.innerHeight * 0.35;
      sections.forEach(section => {
        const top = section.getBoundingClientRect().top + y;
        if (probe >= top) currentId = section.id;
      });
    }

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });

    scrollTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(onScroll);
      scrollTicking = true;
    }
  }, { passive: true });

  window.addEventListener('load', onScroll);
  window.addEventListener('hashchange', () => setTimeout(onScroll, 60));

  onScroll();
});
