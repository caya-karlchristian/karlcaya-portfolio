// Dynamic copyright year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Mobile menu toggle
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.getElementById("primary-nav");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const expanded = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(expanded));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Project category filter
const filterPills = document.querySelectorAll(".filter-pill");
const projectCards = document.querySelectorAll(".project-card");

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    const selectedFilter = pill.dataset.filter;

    filterPills.forEach((btn) => btn.classList.remove("is-active"));
    pill.classList.add("is-active");

    projectCards.forEach((card) => {
      const categories = (card.dataset.category || "").split(/\s+/);
      const isMatch = selectedFilter === "all" || categories.includes(selectedFilter);
      card.style.display = isMatch ? "" : "none";
    });
  });
});

// Copy email / phone buttons
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy || "";
    const originalText = btn.textContent;
    try {
      await navigator.clipboard.writeText(value);
      btn.textContent = "Copied";
    } catch {
      btn.textContent = value;
    }
    setTimeout(() => {
      btn.textContent = originalText;
    }, 1600);
  });
});

// Full Project Case Study Data (from attached documentation)
const PROJECTS_DATA = {
  ris: {
    title: "Registrar Information System (RIS) for PUP Taguig",
    subtitle: "Capstone Project · Team Tech4ward · Polytechnic University of the Philippines – Taguig Campus",
    category: "CAPSTONE · WEB SYSTEM & GOVERNANCE",
    role: "UI/UX Designer, Project Manager & Policy Maker",
    image: "assets/RIS Image.png",
    imageAlt: "Registrar Information System mockup and interface",
    links: [
      {
        label: "Open Live RIS System ↗",
        url: "https://pupt-ris.registrar-information-system-bsit2027.com/",
        style: "coral"
      }
    ],
    overview:
      "A web-based document-request management system built for the PUP Taguig Registrar office using Laravel, React, Tailwind CSS, and MySQL. Designed to streamline student document requests, registrar processing workflows, status tracking, and operational governance.",
    metrics: [
      "Evaluated across 246 functional test cases spanning 17 system modules.",
      "Achieved 67.24%–89.29% faster task completion in timed workflow trials across record lookup, processing updates, and status checks.",
      "Validated through User Acceptance Testing (UAT) with 636 respondents, recording an overall grand mean of 4.69.",
      "Benchmarked with Grafana k6 load testing and verified alongside BCDR and VAPT readiness checks."
    ],
    features: [
      "Student document request submission and live request status tracking.",
      "Registrar queue and processing workflow management across 17 modules.",
      "Role-aware access workflows with structured operational policies and auditability.",
      "Responsive web interface built with React and Tailwind CSS backed by Laravel and MySQL."
    ],
    contributions: [
      "Led project planning, milestone coordination, and team execution as Project Manager.",
      "Authored operational policies and governance rules supporting registrar workflows.",
      "Coordinated testing validation (246 test cases, k6 load testing, BCDR/VAPT, and 636-respondent UAT).",
      "Supported production deployment and live system availability at pupt-ris.registrar-information-system-bsit2027.com."
    ],
    stack: [
      "Laravel",
      "React",
      "Tailwind CSS",
      "MySQL",
      "Figma",
      "Grafana k6",
      "BCDR & VAPT",
      "UAT (n = 636)"
    ]
  },

  pawprotect: {
    title: "PawProtect",
    subtitle: "Human-Computer Interaction Mobile Application Prototype · Group PawPals (July 2025)",
    category: "MOBILE UI/UX · HCI PROTOTYPE",
    role: "UI/UX Designer & Project Manager",
    image: "assets/PawProtect Image.png",
    imageAlt: "PawProtect mobile application prototype screens",
    links: [],
    overview:
      "A mobile application prototype designed in Figma for a Human-Computer Interaction project addressing rabies prevention in the Philippines. Focuses on helping pet owners and communities track vaccinations, locate vaccination drives, and stay informed on local rabies risks.",
    metrics: [
      "Designed end-to-end mobile prototype screens and user flows in Figma (July 2025).",
      "Centered on rabies prevention workflows tailored to pet owners in the Philippines.",
      "Structured around rapid scan-to-verify pet records and location-aware drive discovery."
    ],
    features: [
      "QR-based digital pet vaccination profiles for quick verification and record tracking.",
      "Vaccination drive locator to help users find nearby immunization schedules and venues.",
      "Community rabies heatmaps and risk alerts to raise local awareness and prevention."
    ],
    contributions: [
      "Designed mobile screen layouts, navigation flows, and interactive prototype states in Figma.",
      "Structured clear information hierarchy so pet owners can check vaccination status and alerts effortlessly.",
      "Collaborated with Group PawPals on HCI documentation and prototype walkthroughs."
    ],
    stack: [
      "Figma",
      "Mobile UI/UX",
      "Interactive Prototyping",
      "Human-Computer Interaction (HCI)",
      "QR Profile Concept",
      "Heatmap & Alert Flows"
    ]
  },

  quirx: {
    title: "Quirx",
    subtitle: "Java / JavaFX Desktop Task & Workspace System · Documentation v1.0 (May 2025)",
    category: "DESKTOP SYSTEM · ARCHITECTURE & DOCS",
    role: "UI/UX Designer, Documentation & Front-End Contributor",
    image: "assets/Quirx Image.png",
    imageAlt: "Quirx collaborative task management interface",
    links: [],
    overview:
      "A desktop task and workspace management system built with Java and JavaFX (Documentation Version 1.0, May 2025). Combines structured task tracking and workspace views with clear UI design and formal systems documentation.",
    metrics: [
      "Documented 11 core system use cases and UML class structure in v1.0 documentation.",
      "Engineered around multiple Java data structures and relational persistence.",
      "Paired UI layouts in Figma and Canva with Java/JavaFX desktop screens."
    ],
    features: [
      "Task and workspace management screens with clear status visibility.",
      "11 documented use cases and UML class architecture defining system interactions.",
      "Uses ArrayList/ObservableList, LinkedList, Queue, PriorityQueue, HashMap, graph structures, and a relational database."
    ],
    contributions: [
      "Authored and structured technical documentation as Document Analyst (use cases, UML structure, and schedule).",
      "Created UI layouts and visual assets in Figma and Canva.",
      "Contributed to Java front-end interface components and task status presentation."
    ],
    stack: [
      "Java",
      "JavaFX",
      "Figma",
      "Canva",
      "UML & Use Cases",
      "Collections & Graphs",
      "Relational Database"
    ]
  }
};

// Modal controller
const modal = document.getElementById("project-modal");
const modalDialog = modal ? modal.querySelector(".modal-dialog") : null;
let lastFocusedElement = null;

function renderList(el, items) {
  if (!el) return;
  el.innerHTML = "";
  items.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    el.appendChild(li);
  });
}

function openProjectModal(projectKey, triggerEl = null) {
  const data = PROJECTS_DATA[projectKey];
  if (!data || !modal) return;

  lastFocusedElement = triggerEl || document.activeElement;

  const imgEl = document.getElementById("modal-image");
  const catEl = document.getElementById("modal-category");
  const roleEl = document.getElementById("modal-role");
  const titleEl = document.getElementById("modal-title");
  const subtitleEl = document.getElementById("modal-subtitle");
  const linksEl = document.getElementById("modal-links");
  const overviewEl = document.getElementById("modal-overview");
  const metricsEl = document.getElementById("modal-metrics");
  const featuresEl = document.getElementById("modal-features");
  const contribEl = document.getElementById("modal-contributions");
  const stackEl = document.getElementById("modal-stack");

  if (imgEl) {
    imgEl.src = data.image;
    imgEl.alt = data.imageAlt;
  }
  if (catEl) catEl.textContent = data.category;
  if (roleEl) roleEl.textContent = `Role: ${data.role}`;
  if (titleEl) titleEl.textContent = data.title;
  if (subtitleEl) subtitleEl.textContent = data.subtitle;
  if (overviewEl) overviewEl.textContent = data.overview;

  if (linksEl) {
    linksEl.innerHTML = "";
    data.links.forEach((item) => {
      const a = document.createElement("a");
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = `btn ${item.style === "coral" ? "btn-coral" : "btn-outline-dark"}`;
      a.textContent = item.label;
      linksEl.appendChild(a);
    });
  }

  renderList(metricsEl, data.metrics);
  renderList(featuresEl, data.features);
  renderList(contribEl, data.contributions);

  if (stackEl) {
    stackEl.innerHTML = "";
    data.stack.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "tag-chip";
      span.textContent = tag;
      stackEl.appendChild(span);
    });
  }

  modal.hidden = false;
  document.body.classList.add("modal-open");
  if (modalDialog) {
    modalDialog.scrollTop = 0;
    modalDialog.focus();
  }
}

function closeProjectModal() {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
  lastFocusedElement = null;
}

document.querySelectorAll("[data-open-project]").forEach((trigger) => {
  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const key = trigger.dataset.openProject;
    openProjectModal(key, trigger);
  });
});

// Also allow clicking anywhere on a project card (outside buttons/links) to open its view
projectCards.forEach((card) => {
  card.addEventListener("click", (e) => {
    if (e.target.closest("button, a")) return;
    const key = card.dataset.project;
    if (key) openProjectModal(key, card.querySelector(".project-thumb"));
  });
});

if (modal) {
  modal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeProjectModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeProjectModal();
    }
  });
}