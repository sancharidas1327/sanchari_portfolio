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
      "AI / ML & Data Analytics Engineer",
      "Dynamic Graph Systems Builder (C++17)",
      "Full-Stack Web Developer",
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
    pathforge: {
      title: "PathForge — Witness-Guarded Dynamic Shortest Path Maintenance",
      category: "Algorithms, C++17 & Full-Stack Analytics",
      stack: ["C++17", "Python (ASGI/Starlette)", "React 18", "TypeScript", "Recharts", "Docker", "REST APIs"],
      overview: "Research-motivated algorithmic extension and empirical benchmarking platform supporting five live dynamic graph edge operations (INSERT, DECREASE, INCREASE, CLOSE, REOPEN) over directed weighted graphs.",
      features: [
        "Native C++17 engine maintaining exact shortest-path distances and witness trees with Euler-tour [tin, tout] indexing",
        "O(1) witness-guarded skipping for non-tree edge increases/closures and localized Subtree(T,e) boundary repair",
        "100% exact distance and witness-path equality against a stateless Dijkstra oracle across 11 test suites (362 sequential checks)",
        "4.3x – 19.0x measured speedups over full Dijkstra recomputation on mixed dynamic workloads",
        "Dockerized Python ASGI/Starlette REST API and React/TypeScript workspace with interactive simulator, 13-step visualizer, and Recharts benchmark lab"
      ],
      github: "https://github.com/sancharidas1327/PathForge-Dynamic-Shortest-Paths",
      status: "Verified (11/11 Oracle Suites)"
    },
    churn: {
      title: "Customer Churn Prediction & Retention Analysis System",
      category: "AI / ML & Data Analytics",
      stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "SMOTE (imbalanced-learn)", "Streamlit", "Matplotlib", "Seaborn"],
      overview: "End-to-end leakage-free machine learning and customer retention analytics system built on the IBM Telco dataset (7,043 accounts, 21 attributes) to detect churn risk and recommend targeted retention actions.",
      features: [
        "Engineered 7 business-oriented features without target leakage (average monthly revenue, tenure cohorts, service count, contract risk scores)",
        "Benchmarked Class-Weighted Logistic Regression, SVC, Random Forest (SMOTE), and Gradient Boosting on a stratified 80/20 split",
        "Selected Class-Weighted Logistic Regression achieving 79.4% Recall and 0.8413 ROC-AUC to minimize costly high-LTV false negatives",
        "Executed threshold tuning (0.10–0.90), finding optimal boundary at 0.58 (0.6317 F1-Score at 74.1% Recall)",
        "Deployed a multi-tab Streamlit dashboard with real-time risk scoring, churn drivers, retention recommendations, and automated unit tests"
      ],
      github: "https://github.com/sancharidas1327/customer-churn-prediction-retention-analysis",
      status: "Production Pipeline / Tested"
    },
    creditrisk: {
      title: "Credit Risk Prediction System",
      category: "Financial ML & Predictive Analytics",
      stack: ["Python", "XGBoost", "Scikit-learn", "Pandas", "NumPy", "imbalanced-learn", "Streamlit", "Jupyter Notebook"],
      overview: "Leakage-free financial risk classification pipeline trained on 20,000 loan applicant records (36 features) using realistic application-time attributes to classify High Risk vs. Low Risk applicants.",
      features: [
        "Unified ColumnTransformer & imblearn Pipeline with median/mode imputation, StandardScaler, OneHotEncoder, IQR outlier analysis, and engineered TotalObligationRatio & AgeGroup features",
        "Tuned Logistic Regression, Random Forest, Gradient Boosting, and XGBoost via 5-fold StratifiedKFold RandomizedSearchCV",
        "Tuned Gradient Boosting achieved 95.05% Accuracy, 95.18% Recall, 0.9514 F1-Score, and 0.9907 ROC-AUC on the held-out test set",
        "Analyzed top risk predictors (DebtToIncomeRatio, NetWorth, AnnualIncome, CreditScore) and deployed an interactive Streamlit scoring app"
      ],
      github: "https://github.com/sancharidas1327/credit-risk-prediction",
      status: "Completed / Streamlit App"
    },
    notezy: {
      title: "Notezy — AI-Ready Student Notes Sharing Platform",
      category: "Full-Stack & Generative AI",
      stack: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "Tailwind CSS", "JWT Auth", "Vercel", "Render"],
      overview: "Built and deployed a full-stack academic note-sharing ecosystem enabling students to upload, organize, and discover study materials with role-based access control and JWT authentication.",
      features: [
        "Gamified credit system rewarding quality study material contributions with offline-first support",
        "Role-based access control (RBAC) and secure JWT authentication",
        "RESTful CRUD APIs backed by MongoDB Atlas cloud database",
        "LLM feature roadmap for automated note summarization, quiz generation, and personalized study recommendations",
        "Deployed on Vercel (Frontend) and Render (Node/Express API)"
      ],
      github: "https://github.com/sancharidas1327/notez",
      status: "Production Ready / Deployed"
    },
    purchase: {
      title: "Customer Purchase Prediction Web Dashboard",
      category: "AI / ML & Live Web App",
      stack: ["Python", "Flask", "Scikit-learn", "SQLite", "HTML5/CSS3", "JavaScript", "Vercel"],
      overview: "End-to-end classification workflow predicting customer purchase intent from demographic and behavioral features, backed by SQLite persistence and a live dark-mode web dashboard.",
      features: [
        "Trained and compared Logistic Regression, Decision Tree, Random Forest, and KNN classifiers across Accuracy, Precision, Recall, F1, and ROC-AUC",
        "Automated visual EDA plot generation (heatmaps, distributions, confusion matrices, ROC curves)",
        "SQLite database persistence for customer dataset and real-time prediction logs",
        "Live interactive inference dashboard deployed on Vercel (customer-purchase-prediction-three.vercel.app)"
      ],
      github: "https://github.com/sancharidas1327/customer-purchase-prediction",
      status: "Live on Vercel"
    },
    healthcare: {
      title: "Healthcare Patient Management System",
      category: "Full-Stack Web Engineering",
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "CSS3", "JWT"],
      overview: "Comprehensive healthcare portal utilizing MongoDB's flexible document schema to manage complex patient profiles, registration, clinical notes, and administrative analytics dashboards.",
      features: [
        "Secure registration and login with JWT middleware authentication",
        "Doctor and Admin role-based access controls for viewing and updating patient records",
        "Interactive analytics dashboards built with modular React components",
        "RESTful API backend for seamless medical record CRUD operations"
      ],
      github: "https://github.com/sancharidas1327/Healthcare-Patient-Management-System",
      status: "Completed / Full-Stack"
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
