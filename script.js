const projectData = [
  {
    title: 'Identity-Based Access Provisioning System',
    description: 'Role-based provisioning service that automates onboarding logic, access validation, audit logging, and integration with internal systems.',
    tags: ['Java', 'Spring Boot', 'MySQL', 'REST API'],
    image: 'assets/images/projects/project-2.jpg',
    link: 'https://github.com/StMatthew/Identity-Based-Access-Provisioning-System'
  },
  {
    title: 'AI-Powered Document Processing',
    description: 'Prompt-based and API-driven document extraction system for structured data capture, validation, and classification workflows.',
    tags: ['Python', 'FastAPI', 'OpenAI API', 'SQL'],
    image: 'assets/images/projects/project-1.jpg',
    link: 'https://github.com/StMatthew/AI-Powered-Document-Processing'
  },
  {
    title: 'ETL Pipeline for Data Warehouse Migration',
    description: 'Data migration workflow with validation, transformation, dimensional modeling, and performance tuning for analytics-ready reporting.',
    tags: ['Python', 'SQL', 'ETL', 'PostgreSQL'],
    image: 'assets/images/projects/project-6.jpg',
    link: 'https://github.com/StMatthew/ETL-Pipeline-for-Data-Warehouse-Migration'
  },
  {
    title: 'Network Traffic Anomaly Detector',
    description: 'Real-time network monitoring service that flags suspicious IP behavior, traffic spikes, and protocol irregularities for early threat visibility.',
    tags: ['Python', 'Scapy', 'Linux', 'Zeek'],
    image: 'assets/images/projects/project-5.jpg',
    link: 'https://github.com/StMatthew/Network-Traffic-Anomaly-Detector'
  },
  {
    title: 'Smart Inventory Management System',
    description: 'Inventory platform with backend APIs, data validation, stock reporting, and SQL + NoSQL support for operational visibility.',
    tags: ['Node.js', 'PostgreSQL', 'MongoDB', 'SQL'],
    image: 'assets/images/projects/project-4.jpg',
    link: 'https://github.com/StMatthew/Smart-Inventory-Management-System'
  },
  {
    title: 'Java API Integration Middleware',
    description: 'Cross-system middleware built for REST payload transformation, retry logic, structured logging, and reliable integration support.',
    tags: ['Java', 'Spring Boot', 'REST API', 'SQL Server'],
    image: 'assets/images/projects/project-3.jpg',
    link: 'https://github.com/StMatthew/Java-API-Integration-Middleware'
  },
  {
    title: 'Financial Advisory AI Chatbot',
    description: 'LLM + RAG chatbot designed for financial question handling with prompt guardrails, grounded responses, logging, and production-ready API patterns.',
    tags: ['Python', 'OpenAI API', 'RAG', 'FastAPI', 'AWS'],
    image: 'assets/images/projects/project-2.jpg',
    link: 'https://github.com/StMatthew/Financial-Advisory-AI-Chatbot'
  },
  {
    title: 'RAG Enterprise Knowledge Assistant',
    description: 'Domain-specific assistant with document ingestion, chunking, embeddings, secure querying, and grounded responses with source-backed retrieval.',
    tags: ['Python', 'LangChain', 'FastAPI', 'FAISS', 'PostgreSQL'],
    image: 'assets/images/projects/project-1.jpg',
    link: 'https://github.com/StMatthew/RAG-Enterprise-Knowledge-Assistant'
  },
  {
    title: 'NBA Betting Dashboard with Admin and Player Portals',
    description: 'Admin and player dashboard experience for match tracking, bet management, pot visibility, live score updates, and payout handling.',
    tags: ['Python', 'Gradio', 'Google Colab', 'Dashboard'],
    image: 'assets/images/projects/project-6.jpg',
    link: 'https://github.com/StMatthew/NBA-Betting-Dashboard-with-Admin-and-Player-Portals'
  }
];

const CREDLY_PROFILE_URL = 'https://www.credly.com/users/matthew-reniva/badges';

const certificationData = [
  {
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy',
    year: '2022–2025',
    description: 'Core Python programming fundamentals including variables, control flow, functions, and beginner-level problem solving.',
    link: CREDLY_PROFILE_URL
  },
  {
    title: 'Python Essentials 2',
    issuer: 'Cisco Networking Academy',
    year: '2022–2025',
    description: 'Expanded Python skills focused on OOP, modules, file handling, exceptions, and more structured application development.',
    link: CREDLY_PROFILE_URL
  },
  {
    title: 'JavaScript Essentials 1',
    issuer: 'Cisco Networking Academy',
    year: '2022–2025',
    description: 'Foundational JavaScript concepts for dynamic front-end behavior, interaction handling, and web scripting basics.',
    link: CREDLY_PROFILE_URL
  },
  {
    title: 'JavaScript Essentials 2',
    issuer: 'Cisco Networking Academy',
    year: '2022–2025',
    description: 'Advanced JavaScript topics including DOM work, asynchronous programming, and modern ES6+ development patterns.',
    link: CREDLY_PROFILE_URL
  },
  {
    title: 'Linux Essentials',
    issuer: 'Linux Professional Institute / Learning Program',
    year: '2025',
    description: 'Foundational Linux command-line, file management, permissions, scripting, and system operations knowledge.',
    link: CREDLY_PROFILE_URL
  },
  {
    title: 'Network and Communications',
    issuer: 'Academic / Technical Training',
    year: '2025',
    description: 'Coverage of networking fundamentals including OSI, TCP/IP, routing, switching, and protocol-level understanding.',
    link: CREDLY_PROFILE_URL
  },
  {
    title: 'AWS APAC Solutions Architecture Virtual Experience Program',
    issuer: 'AWS / Forage',
    year: '2024–2025',
    description: 'Hands-on architecture planning focused on scalable hosting design, cloud trade-offs, and communicating technical design clearly.',
    link: CREDLY_PROFILE_URL
  },
  {
    title: 'Mastercard Cybersecurity Virtual Experience Program',
    issuer: 'Mastercard / Forage',
    year: '2024–2025',
    description: 'Security-awareness oriented work involving threat identification, phishing analysis, and business-facing cybersecurity thinking.',
    link: CREDLY_PROFILE_URL
  },
  {
    title: 'ANZ Australia Cyber Security Management Job Simulation',
    issuer: 'ANZ / Forage',
    year: '2024–2025',
    description: 'Simulation work around suspicious email investigation, packet review, and practical cyber threat analysis.',
    link: CREDLY_PROFILE_URL
  },
  {
    title: 'Cybersecurity Fundamentals IBM',
    issuer: 'IBM',
    year: '2025',
    description: 'Fundamental cybersecurity concepts, digital asset protection, and baseline understanding of practical security principles.',
    link: CREDLY_PROFILE_URL
  },
  {
    title: 'Data Visualization Developer Certification',
    issuer: 'Technical Training Program',
    year: '2024–2025',
    description: 'Data visualization and front-end data presentation work using dynamic browser-based techniques and API-fed datasets.',
    link: CREDLY_PROFILE_URL
  }
];

const testimonialData = [
  {
    name: 'Adrian Lim',
    role: 'Technical Project Manager, Singapore',
    text: 'Backend work was delivered with strong attention to detail. Matthew adapted quickly when requirements shifted and consistently produced clean, production-ready solutions that helped the team move faster.'
  },
  {
    name: 'Samantha Reed',
    role: 'Startup Founder, Australia',
    text: 'Very easy to work with and dependable throughout the project. Matthew turned complex ideas into working features, communicated clearly, and kept looking for practical ways to improve both usability and performance.'
  },
  {
    name: 'Daniel Wong',
    role: 'Product Manager, Hong Kong',
    text: 'Matthew handled backend and integration tasks professionally. His API knowledge, problem-solving approach, and ability to work independently made him a strong contributor from start to finish.'
  },
  {
    name: 'Nicole Bauer',
    role: 'Operations Lead, Germany',
    text: 'Working with Matthew was smooth from the start. He understood the business requirements quickly, delivered quality work on time, and showed ownership through development, testing, and deployment support.'
  },
  {
    name: 'Kevin Ramos',
    role: 'Co-Founder, SaaS Startup',
    text: 'Matthew brought a solid mix of backend, AI, and product thinking. He was proactive, responsive, and able to build solutions that were technically sound while still aligned with business needs.'
  },
  {
    name: 'Angela Tan',
    role: 'Client Success Manager, Malaysia',
    text: 'Communication stayed clear throughout the project and the results were dependable. Matthew adapted well to feedback and made sure the final output met both the technical requirements and client expectations.'
  },
  {
    name: 'Marcus Lee',
    role: 'Engineering Lead, UK',
    text: 'Matthew brought a professional approach to backend delivery. He was effective in debugging, system improvements, and collaborating with teams in a fast-moving environment.'
  },
  {
    name: 'Sophia Martinez',
    role: 'Digital Product Owner, United States',
    text: 'He is the kind of developer you can trust with important work. Matthew learns quickly, keeps his code organized, and stays focused on building systems that are reliable, scalable, and maintainable.'
  },
  {
    name: 'Jasmine Ong',
    role: 'E-commerce Operations Manager, Philippines',
    text: 'Matthew helped improve our system efficiency through well-structured backend solutions and cleaner data handling. He was easy to coordinate with and focused on delivering work we could actually use.'
  },
  {
    name: 'Ethan Clarke',
    role: 'Solutions Consultant, Canada',
    text: 'Matthew combined technical skill with real accountability. He translated requirements into working systems efficiently, and his support during testing and deployment added noticeable value to the project.'
  },
  {
    name: 'Clarissa Teo',
    role: 'Delivery Manager, Singapore',
    text: 'Matthew was reliable under tight timelines and stayed organized even when multiple requests were moving at once. His backend work was clean, practical, and easy for the rest of the team to build on.'
  },
  {
    name: 'Ryan Chua',
    role: 'Solutions Architect, Singapore',
    text: 'He understood integration requirements quickly and was able to turn them into stable backend implementations. Matthew asked the right questions, worked independently, and delivered with good consistency.'
  },
  {
    name: 'Haruto Sakamoto',
    role: 'Technology Consultant, Japan',
    text: 'Matthew approached the work carefully and delivered dependable results. He was especially helpful in backend implementation, issue resolution, and keeping the project moving without unnecessary delays.'
  },
  {
    name: 'Mika Tanaka',
    role: 'Operations Coordinator, Japan',
    text: 'What stood out was Matthew’s consistency. He communicated clearly, handled technical tasks with professionalism, and kept the output aligned with what the project actually needed.'
  },
  {
    name: 'Farah Iskandar',
    role: 'Project Coordinator, Malaysia',
    text: 'Matthew was responsive, easy to work with, and dependable during delivery. He picked up the requirements quickly and helped turn them into features that were stable and practical for day-to-day use.'
  },
  {
    name: 'Hafiz Rahman',
    role: 'Technical Account Manager, Malaysia',
    text: 'He brought good technical judgment to the project and stayed composed when issues came up. Matthew was strong in backend work, clear in communication, and dependable through testing and release support.'
  },
  {
    name: 'Alicia Goh',
    role: 'Product Operations Lead, Malaysia',
    text: 'Matthew contributed with a strong sense of ownership and follow-through. He was able to understand both the business side and the technical side, which made collaboration much easier.'
  }
];

const page = document.body.dataset.page;
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
const navLinks = document.querySelectorAll('.nav-link');
const portraitCard = document.getElementById('portraitCard');
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

const testimonialState = {
  index: 0,
  intervalId: null,
  delay: 5200,
  touchStartX: 0,
  touchEndX: 0,
  reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
};

const applyTheme = (theme) => {
  html.setAttribute('data-theme', theme);
  localStorage.setItem('portfolio-theme', theme);
  if (themeToggle) {
    themeToggle.querySelector('.theme-toggle-text')?.replaceChildren(theme === 'light' ? document.createTextNode('Light') : document.createTextNode('Dark'));
    themeToggle.querySelector('.theme-toggle-icon')?.replaceChildren(theme === 'light' ? document.createTextNode('☀') : document.createTextNode('☾'));
  }
};

const initTheme = () => {
  const savedTheme = localStorage.getItem('portfolio-theme');
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  applyTheme(savedTheme || (systemPrefersLight ? 'light' : 'dark'));
};

const toggleTheme = () => {
  const current = html.getAttribute('data-theme') || 'dark';
  applyTheme(current === 'dark' ? 'light' : 'dark');
};

const createTagMarkup = (tags = []) => tags.map(tag => `<span>${tag}</span>`).join('');

const renderProjects = (targetId, limit = null) => {
  const target = document.getElementById(targetId);
  if (!target) return;

  const items = limit ? projectData.slice(0, limit) : projectData;
  target.innerHTML = items.map(project => `
    <article class="project-card glass-card reveal">
      <img src="${project.image}" alt="${project.title}" class="project-image" />
      <div class="project-body">
        <div class="tags">${createTagMarkup(project.tags)}</div>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-actions">
          <a href="${project.link}" target="_blank" rel="noopener" class="btn btn-small" aria-label="Open ${project.title} in a new tab">GitHub</a>
        </div>
      </div>
    </article>
  `).join('');
};

const renderCertifications = (targetId, limit = null) => {
  const target = document.getElementById(targetId);
  if (!target) return;

  const items = limit ? certificationData.slice(0, limit) : certificationData;
  target.innerHTML = items.map(cert => `
    <article class="cert-card glass-card reveal">
      <div class="cert-header">
        <h3>${cert.title}</h3>
        <span class="cert-meta">${cert.year}</span>
      </div>
      <span class="cert-source">${cert.issuer}</span>
      <p>${cert.description}</p>
      <div class="cert-actions">
        <a href="${cert.link}" target="_blank" rel="noopener" class="btn btn-small btn-inline" aria-label="Verify ${cert.title} on Credly">View Credential</a>
      </div>
    </article>
  `).join('');
};

const updateTestimonialSlider = () => {
  const track = document.getElementById('testimonialsTrack');
  const dots = document.querySelectorAll('.testimonial-dot');
  if (!track) return;

  track.style.transform = `translateX(-${testimonialState.index * 100}%)`;

  dots.forEach((dot, index) => {
    const isActive = index === testimonialState.index;
    dot.classList.toggle('active', isActive);
    dot.setAttribute('aria-current', isActive ? 'true' : 'false');
  });
};

const goToTestimonial = (index) => {
  testimonialState.index = (index + testimonialData.length) % testimonialData.length;
  updateTestimonialSlider();
};

const nextTestimonial = () => goToTestimonial(testimonialState.index + 1);
const prevTestimonial = () => goToTestimonial(testimonialState.index - 1);

const stopTestimonialAutoplay = () => {
  if (testimonialState.intervalId) {
    window.clearInterval(testimonialState.intervalId);
    testimonialState.intervalId = null;
  }
};

const startTestimonialAutoplay = () => {
  if (testimonialData.length <= 1 || testimonialState.reducedMotion) return;
  stopTestimonialAutoplay();
  testimonialState.intervalId = window.setInterval(nextTestimonial, testimonialState.delay);
};

const renderTestimonials = () => {
  const track = document.getElementById('testimonialsTrack');
  const dots = document.getElementById('testimonialDots');
  const prevButton = document.getElementById('testimonialPrev');
  const nextButton = document.getElementById('testimonialNext');
  const carousel = document.querySelector('.testimonials-carousel');

  if (!track || !dots || !carousel) return;

  track.innerHTML = testimonialData.map(item => `
    <article class="testimonial-slide">
      <div class="testimonial-card glass-card">
        <div class="testimonial-copy-wrap">
          <span class="testimonial-quote-mark" aria-hidden="true">“</span>
          <p>${item.text}</p>
        </div>
        <div class="testimonial-footer">
          <span class="testimonial-name">${item.name}</span>
          <span class="testimonial-role">${item.role}</span>
        </div>
      </div>
    </article>
  `).join('');

  dots.innerHTML = testimonialData.map((item, index) => `
    <button
      class="testimonial-dot${index === 0 ? ' active' : ''}"
      type="button"
      aria-label="Show client review from ${item.name}"
      aria-current="${index === 0 ? 'true' : 'false'}"
      data-index="${index}">
    </button>
  `).join('');

  dots.querySelectorAll('.testimonial-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      goToTestimonial(Number(dot.dataset.index));
      startTestimonialAutoplay();
    });
  });

  prevButton?.addEventListener('click', () => {
    prevTestimonial();
    startTestimonialAutoplay();
  });

  nextButton?.addEventListener('click', () => {
    nextTestimonial();
    startTestimonialAutoplay();
  });

  carousel.addEventListener('mouseenter', stopTestimonialAutoplay);
  carousel.addEventListener('mouseleave', startTestimonialAutoplay);
  carousel.addEventListener('focusin', stopTestimonialAutoplay);
  carousel.addEventListener('focusout', startTestimonialAutoplay);
  carousel.addEventListener('pointerdown', stopTestimonialAutoplay);
  carousel.addEventListener('pointerup', startTestimonialAutoplay);
  carousel.addEventListener('touchstart', (event) => {
    testimonialState.touchStartX = event.changedTouches[0].clientX;
    stopTestimonialAutoplay();
  }, { passive: true });
  carousel.addEventListener('touchend', (event) => {
    testimonialState.touchEndX = event.changedTouches[0].clientX;
    const delta = testimonialState.touchEndX - testimonialState.touchStartX;

    if (Math.abs(delta) > 40) {
      if (delta < 0) {
        nextTestimonial();
      } else {
        prevTestimonial();
      }
    }

    startTestimonialAutoplay();
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopTestimonialAutoplay();
    } else {
      startTestimonialAutoplay();
    }
  });

  updateTestimonialSlider();
  startTestimonialAutoplay();
};

const bindNav = () => {
  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      siteNav.classList.toggle('open');
      const expanded = siteNav.classList.contains('open');
      menuToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      siteNav?.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });
};

const setActiveNav = () => {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const currentHash = window.location.hash;

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    const isProjectsPage = currentPath.includes('projects') && href === 'projects.html';
    const isCertificationsPage = currentPath.includes('certifications') && href === 'certifications.html';
    const isHomeAnchor = currentPath === 'index.html' && href === (currentHash || 'index.html#home');

    link.classList.remove('active');

    if (isProjectsPage || isCertificationsPage || isHomeAnchor) {
      link.classList.add('active');
    }
  });

  if (page !== 'home') return;

  const sections = document.querySelectorAll('main section[id]');
  let current = 'home';

  sections.forEach(section => {
    const top = window.scrollY;
    const offset = section.offsetTop - 140;
    const height = section.offsetHeight;
    if (top >= offset && top < offset + height) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    const matchesAnchor = href === `index.html#${current}` || (current === 'projects' && href === 'projects.html') || (current === 'certifications' && href === 'certifications.html');
    if (matchesAnchor) {
      navLinks.forEach(item => item.classList.remove('active'));
      link.classList.add('active');
    }
  });
};

const initReveal = () => {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
};

const initPortraitTilt = () => {
  if (!portraitCard) return;

  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  if (isTouch) return;

  portraitCard.addEventListener('mousemove', (e) => {
    const rect = portraitCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((y / rect.height) - 0.5) * -10;

    portraitCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });

  portraitCard.addEventListener('mouseleave', () => {
    portraitCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
  });
};

const initPageContent = () => {
  renderProjects('recentProjects', 6);
  renderProjects('allProjects');
  renderCertifications('recentCertifications', 6);
  renderCertifications('allCertifications');
  renderTestimonials();
};

window.addEventListener('DOMContentLoaded', () => {
  initTheme();
  themeToggle?.addEventListener('click', toggleTheme);
  bindNav();
  initPageContent();
  initReveal();
  initPortraitTilt();
  setActiveNav();
});

window.addEventListener('scroll', setActiveNav);
window.addEventListener('load', setActiveNav);
window.addEventListener('hashchange', setActiveNav);
