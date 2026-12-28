const PROJECTS = [
  {
    id: "pathforge",
    title: "PathForge — Witness-Guarded Dynamic Shortest Path Maintenance",
    domainLabel: "Algorithms & Full-Stack",
    categories: ["systems", "fullstack"],
    featured: true,
    summary:
      "Native C++17 dynamic SSSP engine with Euler-tour subtree indexing and O(1) witness-guarded skipping, bridged to a Python ASGI API and React/TypeScript analytics workspace.",
    metrics: ["11/11 Oracle Suites (362 checks)", "4.3x–19.0x Speedup", "5 Live Edge Ops"],
    stack: ["C++17", "Python (ASGI/Starlette)", "React 18", "TypeScript", "Recharts", "Docker"],
    github: "https://github.com/sancharidas1327/PathForge-Dynamic-Shortest-Paths",
    demo: null,
    details: {
      overview:
        "Inspired by Yang P. Liu (arXiv:2506.19207v1), PathForge investigates witness-guarded dynamic shortest-path maintenance across five live directed graph operations: INSERT, DECREASE, INCREASE, CLOSE, and REOPEN.",
      highlights: [
        "Maintains an exact shortest-path witness tree T with Euler-tour [tin, tout] indexing for O(1) skip on non-tree edge increases/closures.",
        "Performs localized Subtree(T, e) boundary repair for tree-edge degradations and budget-controlled full rebuilds with parallel edge compaction.",
        "Verified 100% exact distance and witness-path equality against an independent stateless Dijkstra oracle across 11 automated C++ test suites (362 sequential checks).",
        "Full-stack visual lab with an interactive SVG graph editor, 13-step algorithm trace visualizer, and Recharts benchmark analytics containerized with Docker."
      ],
      table: {
        headers: ["Dimension", "Verified Result"],
        rows: [
          { cells: ["Oracle Parity", "100% exact match across 11 suites (362 checks)"], highlight: true },
          { cells: ["Measured Speedup vs Full Dijkstra (B0)", "4.3x – 19.0x on mixed dynamic workloads"], highlight: true },
          { cells: ["Supported Dynamic Operations", "INSERT, DECREASE, INCREASE, CLOSE, REOPEN"] },
          { cells: ["Architecture", "C++17 Engine → Python Starlette API → React 18 / TS UI"] }
        ]
      }
    }
  },
  {
    id: "churn",
    title: "Customer Churn Prediction & Retention Analysis System",
    domainLabel: "AI / ML & Data Analytics",
    categories: ["ml"],
    featured: true,
    summary:
      "End-to-end leakage-free ML and customer retention pipeline on 7,043 Telco accounts featuring 7 engineered business features, threshold tuning, and a multi-tab Streamlit dashboard.",
    metrics: ["7,043 Accounts", "79.4% Recall", "0.8413 ROC-AUC", "0.58 Tuned Cutoff"],
    stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "SMOTE", "Streamlit", "Seaborn"],
    github: "https://github.com/sancharidas1327/customer-churn-prediction-retention-analysis",
    demo: null,
    details: {
      overview:
        "Production-structured churn prediction and retention analytics platform built on the IBM Telco Customer Churn dataset (7,043 rows, 21 attributes). Prioritizes Recall to minimize high-LTV false negatives while providing actionable retention playbooks.",
      highlights: [
        "Engineered 7 leakage-free business risk features: average monthly revenue, tenure cohorts, active service count, contract risk score, high-charge short-tenure flag, and unprotected fiber indicator.",
        "Evaluated Class-Weighted Logistic Regression, SVC, Random Forest (SMOTE), and Gradient Boosting on an independent stratified 20% test split.",
        "Performed decision threshold sweeps (0.10–0.90), identifying 0.58 as the optimal balance (0.6317 F1-Score at 74.1% Recall).",
        "Deployed an interactive multi-tab Streamlit dashboard with real-time customer risk scoring, churn-driver insights, and automated unit tests."
      ],
      table: {
        headers: ["Model", "Accuracy", "Precision", "Recall", "F1-Score", "ROC-AUC"],
        rows: [
          { cells: ["Logistic Regression (Class-Weighted)", "0.7339", "0.4992", "0.7941", "0.6130", "0.8413"], highlight: true },
          { cells: ["Support Vector Machine (SVC)", "0.7580", "0.5302", "0.7754", "0.6298", "0.8227"] },
          { cells: ["Random Forest (SMOTE)", "0.7672", "0.5504", "0.6711", "0.6048", "0.8380"] },
          { cells: ["Gradient Boosting", "0.7956", "0.6493", "0.5000", "0.5650", "0.8392"] }
        ]
      }
    }
  },
  {
    id: "credit-risk",
    title: "Credit Risk Prediction System",
    domainLabel: "Financial ML & Analytics",
    categories: ["ml"],
    featured: true,
    summary:
      "Leakage-free financial risk classification pipeline over 20,000 loan applicants with 5-fold StratifiedKFold RandomizedSearchCV tuning, feature importance diagnostics, and Streamlit inference.",
    metrics: ["20,000 Records", "95.05% Accuracy", "0.9514 F1-Score", "0.9907 ROC-AUC"],
    stack: ["Python", "XGBoost", "Scikit-learn", "Pandas", "imbalanced-learn", "Streamlit"],
    github: "https://github.com/sancharidas1327/credit-risk-prediction",
    demo: null,
    details: {
      overview:
        "End-to-end credit risk scoring system trained on 20,000 loan applicant profiles (36 raw attributes) using only realistic application-time features with strict leakage prevention.",
      highlights: [
        "Constructed a unified ColumnTransformer + imblearn Pipeline with median/mode imputation, StandardScaler, OneHotEncoder, IQR outlier analysis, and engineered TotalObligationRatio and AgeGroup features.",
        "Tuned Logistic Regression, Random Forest, Gradient Boosting, and XGBoost via 5-fold StratifiedKFold RandomizedSearchCV optimizing F1-Score.",
        "Selected tuned Gradient Boosting (95.05% Accuracy, 95.18% Recall, 0.9514 F1, 0.9907 ROC-AUC) based purely on held-out test metrics.",
        "Analyzed feature importances (DebtToIncomeRatio, NetWorth, AnnualIncome, CreditScore) and built an interactive Streamlit app computing engineered features automatically."
      ],
      table: {
        headers: ["Tuned Model", "Accuracy", "Precision", "Recall", "F1-Score", "ROC-AUC"],
        rows: [
          { cells: ["Gradient Boosting (Selected)", "0.9505", "0.9509", "0.9518", "0.9514", "0.9907"], highlight: true },
          { cells: ["XGBoost", "0.9495", "0.9486", "0.9523", "0.9504", "0.9914"] },
          { cells: ["Random Forest", "0.9145", "0.9213", "0.9095", "0.9154", "0.9769"] },
          { cells: ["Logistic Regression", "0.8748", "0.8770", "0.8766", "0.8768", "0.9465"] }
        ]
      }
    }
  },
  {
    id: "notezy",
    title: "Notezy — AI-Ready Student Notes Sharing Platform",
    domainLabel: "Full-Stack Web",
    categories: ["fullstack"],
    featured: true,
    summary:
      "Full-stack collaborative notes platform with JWT authentication, RBAC, gamified credit workflows, offline-first support, and an LLM-powered study roadmap deployed on Vercel & Render.",
    metrics: ["JWT + RBAC", "Offline-First", "Vercel + Render"],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "Tailwind CSS", "REST APIs"],
    github: "https://github.com/sancharidas1327/notez",
    demo: null,
    details: {
      overview:
        "A student-focused academic notes-sharing platform designed to make study resources collaborative, structured, and incentivized via a gamified credit architecture.",
      highlights: [
        "Implemented secure JWT authentication, middleware-enforced role-based access control, and RESTful CRUD APIs backed by MongoDB Atlas.",
        "Built a gamified credit/reward mechanism with offline-first client support and responsive Tailwind CSS UI.",
        "Deployed production frontend on Vercel and backend API on Render with clean environment configuration.",
        "Architected the LLM feature roadmap for automated note summarization, quiz generation, and personalized study recommendations."
      ],
      table: null
    }
  },
  {
    id: "purchase-prediction",
    title: "Customer Purchase Prediction Web Dashboard",
    domainLabel: "AI / ML & Live Web App",
    categories: ["ml", "fullstack"],
    featured: false,
    summary:
      "Interactive ML web app comparing 4 classification models on demographic & behavioral data with SQLite persistence, automated EDA charts, and live Vercel deployment.",
    metrics: ["Live on Vercel", "4 Classifiers", "Flask + SQLite"],
    stack: ["Python", "Flask", "Scikit-learn", "SQLite", "JavaScript", "Vercel"],
    github: "https://github.com/sancharidas1327/customer-purchase-prediction",
    demo: "https://customer-purchase-prediction-three.vercel.app",
    details: {
      overview:
        "End-to-end classification workflow predicting customer purchase intent from income, spending score, previous purchases, session duration, and visit frequency, served via a live Flask dashboard.",
      highlights: [
        "Benchmarked Logistic Regression, Decision Tree, Random Forest, and K-Nearest Neighbors across Accuracy, Precision, Recall, F1-Score, and ROC-AUC.",
        "Automated visual EDA plot generation (heatmaps, distributions, confusion matrices, ROC curves) and serialized reusable joblib artifacts.",
        "Persisted customer records and live prediction logs in SQLite and deployed the interactive inference dashboard live on Vercel."
      ],
      table: null
    }
  },
  {
    id: "healthcare",
    title: "Healthcare Patient Management System",
    domainLabel: "Full-Stack Web",
    categories: ["fullstack"],
    featured: false,
    summary:
      "MERN patient records platform featuring JWT authentication, doctor/admin role middleware, clinical CRUD workflows, and an integrated analytics dashboard.",
    metrics: ["MongoDB NoSQL", "Doctor/Admin RBAC", "Analytics View"],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "CSS3"],
    github: "https://github.com/sancharidas1327/Healthcare-Patient-Management-System",
    demo: null,
    details: {
      overview:
        "Full-stack healthcare administration platform leveraging MongoDB's flexible document schema to manage complex patient profiles, registration flows, and clinical analytics.",
      highlights: [
        "Built RESTful CRUD APIs with JWT authentication and middleware-based role access control separating doctor and administrator views.",
        "Created reusable React components for patient registration, search/listing, detail inspection, and analytics reporting."
      ],
      table: null
    }
  }
];

const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("projectModal");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalFoot = document.getElementById("modalFoot");
const closeModalBtn = document.getElementById("closeModalBtn");
const toastEl = document.getElementById("toast");

let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

function renderProjects(filter = "all") {
  const list =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(filter));

  projectsGrid.innerHTML = list
    .map(
      (p) => `
      <article class="project-card ${p.featured ? "featured" : ""}">
        <div class="project-top">
          <span class="project-domain">${p.domainLabel}</span>
          ${p.demo ? `<span class="project-badge-live">● Live Demo</span>` : ""}
        </div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.summary}</p>
        <div class="project-metrics">
          ${p.metrics.map((m) => `<span class="metric-pill">${m}</span>`).join("")}
        </div>
        <div class="project-stack">
          ${p.stack.map((s) => `<span class="stack-tag">${s}</span>`).join("")}
        </div>
        <div class="project-actions">
          <button class="text-link" type="button" data-open-project="${p.id}">
            Inspect Case Study →
          </button>
          <div class="project-links">
            ${
              p.demo
                ? `<a class="text-link" href="${p.demo}" target="_blank" rel="noopener noreferrer">Live App ↗</a>`
                : ""
            }
            <a class="text-link" href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function openProjectModal(projectId) {
  const p = PROJECTS.find((item) => item.id === projectId);
  if (!p) return;

  modalCategory.textContent = p.domainLabel;
  modalTitle.textContent = p.title;

  let tableHtml = "";
  if (p.details.table) {
    tableHtml = `
      <div>
        <h4>Verified Benchmarks &amp; Evaluation</h4>
        <div class="modal-table-wrap">
          <table class="modal-table">
            <thead>
              <tr>${p.details.table.headers.map((h) => `<th>${h}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${p.details.table.rows
                .map(
                  (r) =>
                    `<tr class="${r.highlight ? "highlight-row" : ""}">${r.cells
                      .map((c) => `<td>${c}</td>`)
                      .join("")}</tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  modalBody.innerHTML = `
    <div>
      <h4>Overview</h4>
      <p style="margin:0">${p.details.overview}</p>
    </div>
    <div>
      <h4>Key Engineering Highlights</h4>
      <ul class="bullet-list">
        ${p.details.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>
    </div>
    ${tableHtml}
    <div>
      <h4>Tech Stack</h4>
      <div class="chip-wrap">
        ${p.stack.map((s) => `<span class="chip">${s}</span>`).join("")}
      </div>
    </div>
  `;

  modalFoot.innerHTML = `
    ${
      p.demo
        ? `<a href="${p.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Open Live App ↗</a>`
        : ""
    }
    <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">View GitHub Repository ↗</a>
  `;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  closeModalBtn.focus();
}

function closeProjectModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

// Initial render
renderProjects("all");

// Filter handlers
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderProjects(btn.dataset.filter);
  });
});

// Event delegation for project modal triggers
projectsGrid.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-open-project]");
  if (trigger) {
    openProjectModal(trigger.dataset.openProject);
  }
});

closeModalBtn.addEventListener("click", closeProjectModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeProjectModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeProjectModal();
});

// Theme Toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("sd-theme", next);
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");
mobileMenuBtn.addEventListener("click", () => {
  const isHidden = mobileNav.hidden;
  mobileNav.hidden = !isHidden;
  mobileMenuBtn.setAttribute("aria-expanded", String(isHidden));
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

// Copy-to-clipboard buttons
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const val = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(val);
      showToast(`Copied ${val}`);
    } catch {
      showToast(`Email: ${val}`);
    }
  });
});

// Contact form (opens prefilled mailto cleanly with validation)
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const subject = document.getElementById("senderSubject").value.trim();
  const message = document.getElementById("senderMessage").value.trim();

  if (!name || !email || !subject || !message) {
    formStatus.textContent = "Please fill in all fields before sending.";
    return;
  }

  const body = `Hi Sanchari,\n\n${message}\n\nBest,\n${name} (${email})`;
  const mailtoUrl = `mailto:dassanchari.1327@gmail.com?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  window.location.href = mailtoUrl;
  formStatus.textContent = "Opening your email client with the prefilled message...";
  showToast("Draft opened in your email client");
});

// Active nav highlight on scroll
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { rootMargin: "-30% 0px -60% 0px" }
);

sections.forEach((sec) => observer.observe(sec));
