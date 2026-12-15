// ============================================================
// PORTFÓLIO STRANGER THINGS - JAVASCRIPT INTERATIVIDADE
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
  // ============================================================
  // AUDIO SYSTEM
  // ============================================================
  const hoverSound = document.getElementById('hoverSound');
  const clickSound = document.getElementById('clickSound');
  const ambientSound = document.getElementById('ambientSound');

  let audioInitialized = false;

  function initAudio() {
    if (audioInitialized) return;
    audioInitialized = true;

    // Play ambient sound on first interaction
    const playAmbient = () => {
      if (ambientSound.paused) {
        ambientSound.volume = 0.1;
        ambientSound.play().catch(() => {});
      }
      document.removeEventListener('click', playAmbient);
      document.removeEventListener('keydown', playAmbient);
    };

    document.addEventListener('click', playAmbient);
    document.addEventListener('keydown', playAmbient);
  }

  function playHoverSound() {
    if (hoverSound) {
      hoverSound.currentTime = 0;
      hoverSound.volume = 0.15;
      hoverSound.play().catch(() => {});
    }
  }

  function playClickSound() {
    if (clickSound) {
      clickSound.currentTime = 0;
      clickSound.volume = 0.2;
      clickSound.play().catch(() => {});
    }
  }

  // Add sound to interactive elements
  document.querySelectorAll('a, button, .project-card, .social-btn, .filter-btn, .skill-chip, .folder, .knob-control').forEach(el => {
    el.addEventListener('mouseenter', playHoverSound, { passive: true });
    el.addEventListener('click', playClickSound, { passive: true });
  });

  // ============================================================
  // PARTICLES SYSTEM
  // ============================================================
  function createParticles() {
    const container = document.getElementById('particlesContainer');
    if (!container) return;

    const particleCount = window.innerWidth < 768 ? 20 : 40;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';

      const colors = ['var(--color-blood)', 'var(--color-amber)', 'var(--color-electric)'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = Math.random() * 4 + 2;
      const startX = Math.random() * window.innerWidth;
      const startY = window.innerHeight + Math.random() * 200;
      const duration = Math.random() * 10 + 15;
      const delay = Math.random() * 5;
      const tx = (Math.random() - 0.5) * 200;

      particle.style.cssText = `
        left: ${startX}px;
        top: ${startY}px;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        box-shadow: 0 0 ${size * 3}px ${color};
        animation: particleFloat ${duration}s infinite ease-in-out;
        animation-delay: ${delay}s;
        --tx: ${tx}px;
      `;

      container.appendChild(particle);
    }
  }

  createParticles();

  // ============================================================
  // CHRISTMAS LIGHTS ANIMATION
  // ============================================================
  function animateChristmasLights() {
    const container = document.getElementById('christmasLights');
    if (!container) return;

    const colors = [
      'var(--light-red)',
      'var(--light-blue)',
      'var(--light-green)',
      'var(--light-yellow)',
      'var(--light-purple)',
      'var(--light-orange)'
    ];

    const lightsString = document.createElement('div');
    lightsString.className = 'lights-string';

    for (let i = 0; i < 16; i++) {
      const bulb = document.createElement('div');
      bulb.className = 'light-bulb';
      const color = colors[i % colors.length];
      bulb.style.cssText = `
        background: ${color};
        box-shadow: 0 0 15px ${color};
        animation-delay: ${i * 0.15}s;
      `;
      lightsString.appendChild(bulb);
    }

    container.appendChild(lightsString);
  }

  animateChristmasLights();

  // ============================================================
  // FOOTER LIGHTS
  // ============================================================
  function createFooterLights() {
    const container = document.getElementById('footerLights');
    if (!container) return;

    const colors = [
      'var(--light-red)',
      'var(--light-blue)',
      'var(--light-green)',
      'var(--light-yellow)',
      'var(--light-purple)',
      'var(--light-orange)'
    ];

    for (let i = 0; i < 20; i++) {
      const bulb = document.createElement('div');
      bulb.className = 'light-bulb';
      bulb.style.width = '16px';
      bulb.style.height = '22px';
      const color = colors[i % colors.length];
      bulb.style.cssText = `
        background: ${color};
        box-shadow: 0 0 12px ${color};
        animation-delay: ${i * 0.1}s;
      `;
      bulb.innerHTML = '<style>.light-bulb::before { height: 8px; }</style>';
      container.appendChild(bulb);
    }
  }

  createFooterLights();

  // ============================================================
  // NAVBAR SCROLL EFFECT
  // ============================================================
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', function() {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // ============================================================
  // MOBILE MENU TOGGLE
  // ============================================================
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function() {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', function() {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ============================================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navbarHeight = navbar.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ============================================================
  // SCROLL REVEAL ANIMATIONS
  // ============================================================
  const revealSections = document.querySelectorAll('.reveal-section');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealSections.forEach(section => {
    revealObserver.observe(section);
    // Check if already in viewport on load (use requestAnimationFrame to ensure layout is ready)
    requestAnimationFrame(() => {
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        section.classList.add('visible');
        revealObserver.unobserve(section);
      }
    });
  });

  // Fallback: garante que todas as seções fiquem visíveis caso o observer não dispare
  setTimeout(() => {
    document.querySelectorAll('.reveal-section, .project-card').forEach(el => {
      el.classList.add('visible');
    });
  }, 1500);

  // ============================================================
  // STAT COUNTER ANIMATION
  // ============================================================
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');

  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        let current = 0;
        const increment = target / 30;
        const duration = 1500;
        const stepTime = duration / 30;

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            el.textContent = target;
            clearInterval(timer);
          } else {
            el.textContent = Math.floor(current);
          }
        }, stepTime);

        statObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(stat => statObserver.observe(stat));

  // ============================================================
  // PROFILE CODE TYPING ANIMATION
  // ============================================================
  const codeDisplay = document.getElementById('codeDisplay');

  const codeLines = [
    '// MIGUEL.GOMES.SYS v2.0',
    '// STATUS: CONNECTED TO UPSIDE DOWN',
    '// ',
    'const developer = {',
    '  name: "Miguel Gomes",',
    '  role: "Systems Developer Jr.",',
    '  stack: ["HTML", "CSS", "JS", "PHP", "MySQL"],',
    '  location: "Americana, SP",',
    '  status: "ACTIVE"',
    '};',
    ' ',
    'function explorePortfolio() {',
    '  console.log("Welcome to the Upside Down...");',
    '  return developer.projects;',
    '}',
    ' ',
    'explorePortfolio();'
  ];

  function typeCode() {
    if (!codeDisplay) return;

    let lineIndex = 0;
    let charIndex = 0;
    let currentLine = '';

    function typeNextChar() {
      if (lineIndex >= codeLines.length) {
        // Reset after delay
        setTimeout(() => {
          codeDisplay.textContent = '';
          lineIndex = 0;
          charIndex = 0;
          typeNextChar();
        }, 3000);
        return;
      }

      const line = codeLines[lineIndex];

      if (charIndex < line.length) {
        currentLine += line[charIndex];
        charIndex++;
        codeDisplay.textContent = codeLines.slice(0, lineIndex).join('\n') + '\n' + currentLine;
        setTimeout(typeNextChar, Math.random() * 100 + 30);
      } else {
        lineIndex++;
        charIndex = 0;
        currentLine = '';
        setTimeout(typeNextChar, 500);
      }
    }

    typeNextChar();
  }

  typeCode();

  // ============================================================
  // TERMINAL TYPING ANIMATION
  // ============================================================
  const skillsOutput = document.getElementById('skillsOutput');
  const terminalBody = document.getElementById('terminalBody');

  const terminalSkills = [
    'HTML5 / CSS3 / JavaScript (ES6+)',
    'PHP 8.x / MySQL / PDO',
    'Git / GitHub / VS Code',
    'Responsive Design / Mobile First',
    'REST APIs / JSON',
    'Bootstrap / Tailwind CSS',
    'Figma / Adobe XD (basics)',
    'Linux Terminal / SSH'
  ];

  function typeTerminalSkills() {
    if (!skillsOutput) return;

    let skillIndex = 0;
    let charIndex = 0;
    let currentSkill = '';

    function typeNextSkillChar() {
      if (skillIndex >= terminalSkills.length) {
        // Show cursor blinking
        skillsOutput.innerHTML = terminalSkills.map(s => `  ${s}`).join('\n') + '\n  <span class="blink">_</span>';
        return;
      }

      const skill = terminalSkills[skillIndex];

      if (charIndex < skill.length) {
        currentSkill += skill[charIndex];
        charIndex++;
        skillsOutput.innerHTML = terminalSkills.slice(0, skillIndex).map(s => `  ${s}`).join('\n') + '\n  ' + currentSkill + '<span class="blink">_</span>';
        setTimeout(typeNextSkillChar, Math.random() * 80 + 20);
      } else {
        skillIndex++;
        charIndex = 0;
        currentSkill = '';
        setTimeout(typeNextSkillChar, 300);
      }
    }

    // Start after initial delay
    setTimeout(typeNextSkillChar, 2000);
  }

  typeTerminalSkills();

  // ============================================================
  // RADIO DISPLAY ANIMATION
  // ============================================================
  const radioDisplay = document.getElementById('radioDisplay');

  const radioMessages = [
    'AGUARDANDO SINAL...',
    'SINTONIZANDO FREQUÊNCIA...',
    'CONEXÃO ESTABELECIDA',
    'MENSAGEM RECEBIDA: "OLÁ MIGUEL - SISTEMA ONLINE"',
    'CANAL ABERTO PARA TRANSMISSÃO',
    'PRONTO PARA RECEBER CONTATO'
  ];

  function animateRadioDisplay() {
    if (!radioDisplay) return;

    let msgIndex = 0;
    const displayLine = radioDisplay.querySelector('.display-line');

    function showNextMessage() {
      if (!displayLine) return;

      const message = radioMessages[msgIndex];
      let charIndex = 0;

      function typeMessage() {
        if (charIndex < message.length) {
          displayLine.textContent = message.slice(0, charIndex + 1);
          charIndex++;
          setTimeout(typeMessage, 50);
        } else {
          setTimeout(() => {
            msgIndex = (msgIndex + 1) % radioMessages.length;
            showNextMessage();
          }, 3000);
        }
      }

      displayLine.textContent = '';
      typeMessage();
    }

    showNextMessage();
  }

  animateRadioDisplay();

  // ============================================================
  // SKILLS POPULATION
  // ============================================================
  const skillsGrid = document.getElementById('skillsGrid');

  const skills = [
    { name: 'HTML5', icon: 'fab fa-html5', color: '#e34f26' },
    { name: 'CSS3', icon: 'fab fa-css3-alt', color: '#1572b6' },
    { name: 'JavaScript', icon: 'fab fa-js', color: '#f7df1e' },
    { name: 'PHP', icon: 'fab fa-php', color: '#777bb4' },
    { name: 'MySQL', icon: 'fas fa-database', color: '#4479a1' },
    { name: 'Git', icon: 'fab fa-git-alt', color: '#f05032' },
    { name: 'VS Code', icon: 'fas fa-code', color: '#007acc' },
    { name: 'Figma', icon: 'fab fa-figma', color: '#f24e1e' },
    { name: 'Bootstrap', icon: 'fab fa-bootstrap', color: '#7952b3' },
    { name: 'REST API', icon: 'fas fa-exchange-alt', color: '#ff6b00' },
    { name: 'Linux', icon: 'fab fa-linux', color: '#fcc624' },
    { name: 'Responsive', icon: 'fas fa-mobile-alt', color: '#00d9ff' }
  ];

  if (skillsGrid) {
    skills.forEach((skill, index) => {
      const chip = document.createElement('div');
      chip.className = 'skill-chip';
      chip.style.transitionDelay = `${index * 50}ms`;
      chip.innerHTML = `<i class="${skill.icon}" style="color: ${skill.color}"></i><span>${skill.name}</span>`;
      skillsGrid.appendChild(chip);
    });
  }

  // ============================================================
  // PROJECTS DATA & RENDERING
  // ============================================================
  const projectsGrid = document.getElementById('projectsGrid');

  const projects = [
    {
      id: 1,
      title: 'LogiTech',
      description: 'Sistema completo desenvolvido em PHP com arquitetura MVC, banco de dados MySQL, autenticação de usuários e painel administrativo.',
      tags: ['PHP', 'MySQL', 'MVC', 'Bootstrap'],
      category: 'php',
      image: null,
      links: {
        github: 'https://github.com/miguelsgomess19/LogiTech',
        demo: null
      }
    },
    {
      id: 2,
      title: 'Produtos API',
      description: 'API RESTful construída com JavaScript/Node.js para gerenciamento de produtos com CRUD completo, validação de dados e documentação.',
      tags: ['JavaScript', 'Node.js', 'REST API', 'JSON'],
      category: 'api',
      image: null,
      links: {
        github: 'https://github.com/miguelsgomess19/produtos-api',
        demo: null
      }
    },
    {
      id: 3,
      title: 'CRUD POO',
      description: 'Sistema CRUD orientado a objetos em PHP com PDO, padrões de projeto, separação de responsabilidades e conexão segura com MySQL.',
      tags: ['PHP', 'MySQL', 'POO', 'PDO'],
      category: 'php',
      image: null,
      links: {
        github: 'https://github.com/miguelsgomess19/crud-poo',
        demo: null
      }
    },
    {
      id: 4,
      title: 'Club Hawkins',
      description: 'Projeto web temático Stranger Things desenvolvido em PHP com sistema de autenticação, área de membros e painel de administração.',
      tags: ['PHP', 'MySQL', 'HTML', 'CSS'],
      category: 'web',
      image: null,
      links: {
        github: 'https://github.com/miguelsgomess19/clubhawkings',
        demo: null
      }
    },
    {
      id: 5,
      title: 'Sistema Contratar',
      description: 'Plataforma de recrutamento e seleção em PHP com gestão de vagas, candidatos, currículos e dashboard para recrutadores.',
      tags: ['PHP', 'MySQL', 'Bootstrap', 'MVC'],
      category: 'php',
      image: null,
      links: {
        github: 'https://github.com/miguelsgomess19/contratar-',
        demo: null
      }
    },
    {
      id: 6,
      title: 'Portfólio Stranger Things',
      description: 'Este portfólio interativo com tema Stranger Things, animações CSS avançadas, efeitos glitch, sistema de partículas e sons imersivos.',
      tags: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
      category: 'web',
      image: null,
      links: {
        github: 'https://github.com/miguelsgomess19/projeto-integrador-morato',
        demo: null
      }
    }
  ];

  function renderProjects(filter = 'all') {
    if (!projectsGrid) return;

    const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter);

    projectsGrid.innerHTML = filtered.map((project, index) => `
      <article class="project-card reveal" data-category="${project.category}" style="transition-delay: ${index * 100}ms">
        <div class="project-image">
          ${project.image
            ? `<img src="${project.image}" alt="${project.title}" loading="lazy">`
            : `<div class="project-img-placeholder"><i class="fas fa-code"></i></div>`
          }
        </div>
        <div class="project-info">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="project-tags">
            ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
          </div>
          <div class="project-links">
            <a href="${project.links.github}" target="_blank" class="btn btn-secondary btn-sm">
              <i class="fab fa-github"></i> CÓDIGO
            </a>
            ${project.links.demo ? `
              <a href="${project.links.demo}" target="_blank" class="btn btn-primary btn-sm">
                <i class="fas fa-external-link-alt"></i> DEMO
              </a>
            ` : `
              <button class="btn btn-secondary btn-sm" disabled>
                <i class="fas fa-lock"></i> PRIVADO
              </button>
            `}
          </div>
        </div>
      </article>
    `).join('');

    // Re-observe new elements for scroll reveal
    projectsGrid.querySelectorAll('.project-card').forEach(card => {
      revealObserver.observe(card);
      // Check if already in viewport on load
      requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          card.classList.add('visible');
          revealObserver.unobserve(card);
        }
      });
    });
  }

  renderProjects();

  // Project filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      renderProjects(this.dataset.filter);
    });
  });

  // ============================================================
  // CONTACT FORM HANDLING
  // ============================================================
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const originalHTML = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span class="btn-text">TRANSMITINDO...</span>';
      submitBtn.disabled = true;
      formStatus.textContent = 'ENVIANDO...';
      formStatus.style.color = 'var(--color-amber)';

      // Simulate form submission (replace with Formspree/Netlify/EmailJS)
      setTimeout(() => {
        submitBtn.innerHTML = '<i class="fas fa-check"></i><span class="btn-text">TRANSMITIDO</span>';
        submitBtn.style.background = 'linear-gradient(135deg, var(--light-green) 0%, #2ed573 100%)';
        submitBtn.style.borderColor = 'var(--light-green)';
        submitBtn.style.boxShadow = '0 0 30px rgba(57, 255, 20, 0.4)';
        formStatus.textContent = 'SUCESSO';
        formStatus.style.color = 'var(--light-green)';

        setTimeout(() => {
          submitBtn.innerHTML = originalHTML;
          submitBtn.style.background = '';
          submitBtn.style.borderColor = '';
          submitBtn.style.boxShadow = '';
          submitBtn.disabled = false;
          formStatus.textContent = '';
          contactForm.reset();
        }, 3000);
      }, 2000);
    });
  }

  // ============================================================
  // FOCUS BORDER ANIMATION FOR FORM INPUTS
  // ============================================================
  document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
    input.addEventListener('focus', function() {
      this.parentElement.classList.add('focused');
    });
    input.addEventListener('blur', function() {
      this.parentElement.classList.remove('focused');
    });
  });

  // ============================================================
  // ACTIVE NAV LINK ON SCROLL
  // ============================================================
  const sections = document.querySelectorAll('section[id]');
  const navLinksItems = document.querySelectorAll('.nav-links a[href^="#"]');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinksItems.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: '-100px 0px -60% 0px'
  });

  sections.forEach(section => navObserver.observe(section));

  // ============================================================
  // GITHUB BUTTON SPECIAL EFFECT
  // ============================================================
  const githubBtn = document.getElementById('githubBtn');

  if (githubBtn) {
    githubBtn.addEventListener('click', function(e) {
      // Add click ripple effect
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        width: 100px;
        height: 100px;
        background: rgba(0, 217, 255, 0.3);
        border-radius: 50%;
        transform: translate(-50%, -50%) scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
      `;
      this.style.position = 'relative';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  }

  // Add ripple keyframes if not exists
  if (!document.getElementById('ripple-styles')) {
    const style = document.createElement('style');
    style.id = 'ripple-styles';
    style.textContent = `
      @keyframes ripple {
        to { transform: translate(-50%, -50%) scale(2); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  // ============================================================
  // PARALLAX EFFECT ON MOUSE MOVE (HERO)
  // ============================================================
  const hero = document.querySelector('.hero');
  const profileAvatar = document.querySelector('.profile-avatar');
  const floatingElements = document.querySelectorAll('.float-element');

  if (hero && profileAvatar) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      profileAvatar.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;

      floatingElements.forEach((el, i) => {
        const speed = parseFloat(el.dataset.speed) || 0.5;
        el.style.transform = `translate(${x * 30 * speed}px, ${y * 30 * speed}px)`;
      });
    });

    hero.addEventListener('mouseleave', () => {
      profileAvatar.style.transform = 'perspective(1000px) rotateY(0) rotateX(0)';
      floatingElements.forEach(el => {
        el.style.transform = 'translate(0, 0)';
      });
    });
  }

  // ============================================================
  // KNOB INTERACTION
  // ============================================================
  document.querySelectorAll('.knob-control').forEach(knob => {
    let isDragging = false;
    let startY = 0;
    let rotation = -45;

    knob.addEventListener('mousedown', (e) => {
      isDragging = true;
      startY = e.clientY;
      knob.style.cursor = 'grabbing';
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const delta = startY - e.clientY;
      rotation = Math.max(-135, Math.min(135, rotation + delta * 0.5));
      knob.style.setProperty('--knob-rotation', `${rotation}deg`);
      knob.querySelector('::after') || knob.style.setProperty('--rotation', `${rotation}deg`);
      startY = e.clientY;
    });

    window.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        knob.style.cursor = 'grab';
      }
    });
  });

  // ============================================================
  // GLOBAL KEYBOARD SHORTCUTS
  // ============================================================
  document.addEventListener('keydown', (e) => {
    // Toggle ambient sound with 'M' key
    if (e.key === 'm' || e.key === 'M') {
      if (ambientSound.paused) {
        ambientSound.volume = 0.1;
        ambientSound.play().catch(() => {});
      } else {
        ambientSound.pause();
      }
    }

    // Toggle particles with 'P' key
    if (e.key === 'p' || e.key === 'P') {
      const particles = document.getElementById('particlesContainer');
      if (particles) particles.style.display = particles.style.display === 'none' ? 'block' : 'none';
    }
  });

  // ============================================================
  // CONSOLE EASTER EGG
  // ============================================================
  console.log('%c🌈 BEM-VINDO AO PORTFÓLIO DO MIGUEL', 'color: #e81c2c; font-size: 2rem; font-weight: bold; text-shadow: 0 0 20px #e81c2c;');
  console.log('%cPortfólio de Miguel Gomes - Tema Stranger Things', 'color: #ff6b00; font-size: 1rem;');
  console.log('%c', 'font-size: 1px; padding: 100px 0; background: linear-gradient(90deg, #e81c2c, #ff6b00, #00d9ff);');
  console.log('%cCOMANDOS SECRETOS:', 'color: #00d9ff; font-family: monospace; font-size: 1rem;');
  console.log('%c  M - Toggle música ambiente', 'color: #a89f8f; font-family: monospace;');
  console.log('%c  P - Toggle partículas', 'color: #a89f8f; font-family: monospace;');
  console.log('%c  Konami Code - ???', 'color: #a89f8f; font-family: monospace;');
  console.log('%c', 'font-size: 1px; padding: 50px 0; background: linear-gradient(90deg, #e81c2c, #ff6b00, #00d9ff);');

  // Konami Code
  let konami = [];
  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

  document.addEventListener('keydown', (e) => {
    konami.push(e.key);
    if (konami.length > konamiCode.length) konami.shift();

    if (konami.join(',') === konamiCode.join(',')) {
      triggerKonamiEffect();
      konami = [];
    }
  });

  function triggerKonamiEffect() {
    // Invert colors briefly
    document.body.style.filter = 'invert(1) hue-rotate(180deg)';
    document.body.style.transition = 'filter 0.5s ease';

    // Create explosion of particles
    for (let i = 0; i < 50; i++) {
      setTimeout(() => {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
          left: 50%;
          top: 50%;
          width: ${Math.random() * 8 + 4}px;
          height: ${Math.random() * 8 + 4}px;
          background: ${['var(--color-blood)', 'var(--color-amber)', 'var(--color-electric)'][Math.floor(Math.random() * 3)]};
          box-shadow: 0 0 20px currentColor;
          animation: konamiExplode 1s ease-out forwards;
          --angle: ${Math.random() * 360}deg;
          --distance: ${Math.random() * 300 + 100}px;
        `;
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 1000);
      }, i * 20);
    }

    setTimeout(() => {
      document.body.style.filter = 'none';
    }, 2000);

    // Add konami explosion keyframes
    if (!document.getElementById('konami-styles')) {
      const style = document.createElement('style');
      style.id = 'konami-styles';
      style.textContent = `
        @keyframes konamiExplode {
          0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
          100% { transform: translate(-50%, -50%) translate(var(--distance) * cos(var(--angle)), var(--distance) * sin(var(--angle))) scale(0); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }
  }

  // ============================================================
  // PERFORMANCE: REDUCE MOTION
  // ============================================================
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (prefersReducedMotion.matches) {
    document.documentElement.style.setProperty('--transition-base', '0.01ms');
    document.documentElement.style.setProperty('--transition-slow', '0.01ms');
    document.documentElement.style.setProperty('--transition-bounce', '0.01ms');
  }

  prefersReducedMotion.addEventListener('change', (e) => {
    if (e.matches) {
      document.documentElement.style.setProperty('--transition-base', '0.01ms');
      document.documentElement.style.setProperty('--transition-slow', '0.01ms');
      document.documentElement.style.setProperty('--transition-bounce', '0.01ms');
    } else {
      document.documentElement.style.setProperty('--transition-base', '300ms');
      document.documentElement.style.setProperty('--transition-slow', '500ms');
      document.documentElement.style.setProperty('--transition-bounce', '400ms');
    }
  });

  // Initialize audio on first interaction
  initAudio();

  console.log('%c✨ Sistema Stranger Things inicializado com sucesso!', 'color: #00d9ff; font-size: 1rem; font-weight: bold;');
});