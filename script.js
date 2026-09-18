document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Custom Glowing Mouse Follower ---
  const cursorGlow = document.getElementById('cursor-glow');
  if (cursorGlow) {
    window.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
  }

  // --- 2. Interactive Canvas Neural / Particle Constellation ---
  const canvas = document.getElementById('neural-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(width / 18), 70);
    const mouse = { x: null, y: null, radius: 150 };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.radius = Math.random() * 2 + 1;
        this.color = Math.random() > 0.4 ? '#6366f1' : '#00f0ff';
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Mouse interaction physics
        if (mouse.x && mouse.y) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            const angle = Math.atan2(dy, dx);
            this.x -= Math.cos(angle) * force * 3;
            this.y -= Math.sin(angle) * force * 3;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animateNeural() {
      ctx.clearRect(0, 0, width, height);

      // Connect nearby particles
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 140;

          if (dist < maxDist) {
            const opacity = (1 - dist / maxDist) * 0.25;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      particles.forEach(p => {
        p.update();
        p.draw();
      });

      requestAnimationFrame(animateNeural);
    }

    animateNeural();
  }

  // --- 3. Dynamic Typewriter Banner Effect ---
  const typeTextElement = document.getElementById('typewriter-roles');
  if (typeTextElement) {
    const roles = [
      "AI & Machine Learning Specialist",
      "Full-Stack Web Developer",
      "Agentic AI & LLM Enthusiast",
      "GSSoC '26 Open Source Contributor"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
      const currentRole = roles[roleIndex];
      
      if (isDeleting) {
        typeTextElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
      } else {
        typeTextElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
      }

      if (!isDeleting && charIndex === currentRole.length) {
        typingSpeed = 2000; // Pause at full word
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500;
      }

      setTimeout(typeEffect, typingSpeed);
    }

    typeEffect();
  }

  // --- 4. Interactive Hero Terminal Tabs ---
  const terminalTabs = document.querySelectorAll('.term-tab');
  const terminalContents = document.querySelectorAll('.term-code');

  terminalTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('data-term');

      terminalTabs.forEach(t => t.classList.remove('bg-slate-800', 'text-brand-400', 'border-brand-500'));
      terminalTabs.forEach(t => t.classList.add('text-slate-400'));
      
      tab.classList.remove('text-slate-400');
      tab.classList.add('bg-slate-800', 'text-brand-400');

      terminalContents.forEach(content => {
        if (content.id === `code-${targetId}`) {
          content.classList.remove('hidden');
        } else {
          content.classList.add('hidden');
        }
      });
    });
  });

  // --- 5. Mobile Menu Drawer ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // --- 6. Active Scroll Link Highlight ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        current = sectionId;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('text-white', 'border-b-2', 'border-brand-500');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('text-white', 'border-b-2', 'border-brand-500');
      }
    });
  });

  // --- 7. Project Filter Tabs & Quick View Modal ---
  const filterTabs = document.querySelectorAll('.cyber-tab');
  const projectWrappers = document.querySelectorAll('.project-card-wrapper');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      projectWrappers.forEach(wrapper => {
        if (filter === 'all' || wrapper.classList.contains(filter)) {
          wrapper.classList.remove('hide-card');
        } else {
          wrapper.classList.add('hide-card');
        }
      });
    });
  });

  // --- 8. Project Details Modal Handler ---
  const modal = document.getElementById('project-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const inspectBtns = document.querySelectorAll('.inspect-btn');

  const projectDetails = {
    notezy: {
      title: "Notezy — AI-Ready Student Notes Sharing Platform",
      category: "Full-Stack & Generative AI",
      stack: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "Tailwind CSS", "JWT Auth", "LLMs"],
      overview: "Built and deployed a full-stack academic note sharing ecosystem enabling students to upload, organize, and discover study materials with role-based access control and JWT authentication.",
      features: [
        "Gamified credit system rewarding quality content contributions",
        "Role-based access control (Admin, Student, Moderator)",
        "RESTful CRUD APIs with MongoDB Atlas cloud database integration",
        "Product roadmap for AI features: Automated note summarization, quiz generation, and personalized LLM recommendations",
        "Deployed on Vercel (Frontend UI) and Render (Node/Express API)"
      ],
      github: "https://github.com/sancharidas1327",
      status: "Production Ready / Deployed"
    },
    healthcare: {
      title: "Healthcare Patient Management System",
      category: "Full-Stack Web Engineering",
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "CSS3", "JWT"],
      overview: "Comprehensive healthcare portal for managing patient health records, registration, clinical notes, doctor schedules, and operational administrative dashboards.",
      features: [
        "Secure registration and login with JWT middleware authentication",
        "Doctor and Admin access controls for viewing/updating sensitive patient records",
        "Interactive analytics dashboards built with modular React components",
        "RESTful API backend for seamless data CRUD operations"
      ],
      github: "https://github.com/sancharidas1327",
      status: "Completed / Full-Stack"
    },
    qnn: {
      title: "Quantum Neural Network — Bandgap Estimation",
      category: "AI / ML & Computational Physics",
      stack: ["Python", "PyTorch / Qiskit Concepts", "Machine Learning", "Quantum Computing", "Scientific Computing"],
      overview: "A specialized Python-based quantum machine learning model for estimating material bandgaps, combining artificial neural networks with quantum physics simulations.",
      features: [
        "Quantum-classical hybrid neural network architecture",
        "High-accuracy bandgap prediction for semiconductor research",
        "Integrated computational physics metrics and model evaluation"
      ],
      github: "https://github.com/sancharidas1327",
      status: "Research / Open Source"
    },
    coursereg: {
      title: "Student Course Registration & DBMS Portal",
      category: "Database & Web Development",
      stack: ["HTML5", "JavaScript", "Node.js", "MySQL", "Express", "Relational Database"],
      overview: "Full-stack university course management application built with Node.js and MySQL, allowing students to browse course catalogs, enroll, and track academic fee records.",
      features: [
        "Structured relational database schema design in MySQL",
        "Server-side transaction management and validation in Node.js",
        "Dynamic course availability checking and fee record updates"
      ],
      github: "https://github.com/sancharidas1327",
      status: "Completed"
    },
    netflix: {
      title: "Netflix Landing Page UI Clone",
      category: "Frontend Design",
      stack: ["HTML5", "CSS3 (Grid/Flexbox)", "Responsive Design", "JavaScript"],
      overview: "Pixel-perfect clone of Netflix's landing page showcasing responsive design mastery, sleek media grids, CSS animations, and semantic HTML structure.",
      features: [
        "Fully responsive layout across all device viewports",
        "Custom accordion FAQ components and interactive input fields",
        "Optimized asset loading and high-fidelity visual styling"
      ],
      github: "https://github.com/sancharidas1327",
      status: "Completed UI Clone"
    }
  };

  inspectBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const projId = btn.getAttribute('data-project');
      const data = projectDetails[projId];

      if (data && modal) {
        document.getElementById('modal-title').textContent = data.title;
        document.getElementById('modal-category').textContent = data.category;
        document.getElementById('modal-overview').textContent = data.overview;
        document.getElementById('modal-status').textContent = data.status;
        document.getElementById('modal-github').href = data.github;

        // Populate Stack Badges
        const stackContainer = document.getElementById('modal-stack');
        stackContainer.innerHTML = '';
        data.stack.forEach(tech => {
          const badge = document.createElement('span');
          badge.className = 'px-3 py-1 text-xs rounded-md bg-brand-500/10 text-brand-400 border border-brand-500/20 font-mono';
          badge.textContent = tech;
          stackContainer.appendChild(badge);
        });

        // Populate Features
        const featuresContainer = document.getElementById('modal-features');
        featuresContainer.innerHTML = '';
        data.features.forEach(feat => {
          const li = document.createElement('li');
          li.className = 'flex items-start gap-2 text-slate-300 text-sm';
          li.innerHTML = `<i data-lucide="check-circle" class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"></i> <span>${feat}</span>`;
          featuresContainer.appendChild(li);
        });

        lucide.createIcons();
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }
    });
  });

  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    });
  }

  // --- 9. Contact Form Feedback ---
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = document.getElementById('submit-btn');
      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const subject = document.getElementById('form-subject').value;
      const message = document.getElementById('form-message').value;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i> Dispatching Message...`;
      lucide.createIcons();

      setTimeout(() => {
        const mailtoUri = `mailto:dassanchari.1327@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Sender: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
        window.location.href = mailtoUri;

        submitBtn.disabled = false;
        submitBtn.innerHTML = `<i data-lucide="check-circle" class="w-4 h-4 text-emerald-400"></i> Opened Email Client!`;
        lucide.createIcons();

        setTimeout(() => {
          submitBtn.innerHTML = `<i data-lucide="send" class="w-4 h-4"></i> Send Message`;
          lucide.createIcons();
          contactForm.reset();
        }, 3000);
      }, 600);
    });
  }

});

// --- Clipboard Copy Helper ---
function copyText(text, btnElement) {
  navigator.clipboard.writeText(text).then(() => {
    const originalText = btnElement.innerHTML;
    btnElement.innerHTML = `<i data-lucide="check" class="w-4 h-4 text-emerald-400"></i> Copied!`;
    lucide.createIcons();
    setTimeout(() => {
      btnElement.innerHTML = originalText;
      lucide.createIcons();
    }, 2000);
  });
}
