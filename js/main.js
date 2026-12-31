(() => {
  "use strict";

  const root = document.documentElement;
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  /* 1. Theme Toggle */
  const themeToggle = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      const isDark = theme === "dark";
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute("aria-label", isDark ? "Switch to atelier light mode" : "Switch to midnight mode");
    }
  }

  const savedTheme = (() => {
    try {
      return localStorage.getItem("mrt-theme");
    } catch {
      return null;
    }
  })();

  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
  }

  function toggleTheme() {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("mrt-theme", next);
    } catch {
      // Ignore storage failures
    }
    showToast(next === "dark" ? "Midnight Studio theme enabled" : "Atelier Paper theme enabled");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }

  /* 2. Live Kochi IST Clock */
  const istClockEl = document.getElementById("ist-clock");
  function updateIstClock() {
    if (!istClockEl) return;
    try {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).format(now);
      istClockEl.textContent = `Kochi · ${formatted}`;
    } catch {
      istClockEl.textContent = "Kochi · IST";
    }
  }
  updateIstClock();
  window.setInterval(updateIstClock, 30000);

  /* 3. Kinetic Hero Rotating Phrase */
  const rotatingWordEl = document.getElementById("rotating-word");
  const phrases = [
    "web interfaces.",
    "single-page apps.",
    "SQL-backed systems.",
    "scalable software."
  ];
  let phraseIdx = 0;

  if (rotatingWordEl && !reducedMotion) {
    window.setInterval(() => {
      rotatingWordEl.classList.add("is-swapping");
      window.setTimeout(() => {
        phraseIdx = (phraseIdx + 1) % phrases.length;
        rotatingWordEl.textContent = phrases[phraseIdx];
        rotatingWordEl.classList.remove("is-swapping");
      }, 240);
    }, 3200);
  }

  /* 4. Hero Dossier Layer Tabs + Subtle 3D Tilt */
  const dTabs = Array.from(document.querySelectorAll(".d-tab"));
  const layerPanels = Array.from(document.querySelectorAll("[data-layer-panel]"));

  dTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-layer");
      dTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      layerPanels.forEach((panel) => {
        const match = panel.getAttribute("data-layer-panel") === target;
        panel.hidden = !match;
      });
    });
  });

  const tiltCard = document.getElementById("tilt-dossier");
  if (tiltCard && finePointer && !reducedMotion) {
    tiltCard.addEventListener("mousemove", (event) => {
      const rect = tiltCard.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      const rotateY = (x * 7).toFixed(2);
      const rotateX = (-y * 7).toFixed(2);
      tiltCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    tiltCard.addEventListener("mouseleave", () => {
      tiltCard.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  /* 5. Interactive Skills Workbench */
  const wbTabs = Array.from(document.querySelectorAll(".wb-tab"));
  const wbTiles = Array.from(document.querySelectorAll(".wb-skill-tile"));
  const wbStageKicker = document.getElementById("wb-stage-kicker");
  const wbStageTitle = document.getElementById("wb-stage-title");
  const wbContextPill = document.getElementById("wb-context-pill");

  const categoryMeta = {
    all: {
      kicker: "ALL CATEGORIES // RESUME STACK",
      title: "Complete Technical Toolkit",
      context: "Applied across BCA, MCA & Frontend Internship"
    },
    languages: {
      kicker: "01 // PROGRAMMING LANGUAGES",
      title: "Java, Python & VB.NET",
      context: "Core programming & Disaster Management System"
    },
    web: {
      kicker: "02 // WEB TECHNOLOGIES",
      title: "Angular, TypeScript, HTML, CSS & Tailwind CSS",
      context: "Used in Frontend Internship & Full-Stack Web Application"
    },
    database: {
      kicker: "03 // DATABASE",
      title: "SQL Server, SQL & Database Management",
      context: "Used in Disaster Management System & coursework"
    },
    concepts: {
      kicker: "04 // DEVELOPMENT CONCEPTS",
      title: "OOP, Data Structures, APIs, SDLC & Cloud Fundamentals",
      context: "Architectural & engineering foundations"
    },
    other: {
      kicker: "05 // OTHER SKILLS",
      title: "Responsive UI, Debugging & Version Control",
      context: "Everyday development & performance workflow"
    },
    mobile: {
      kicker: "06 // MOBILE & CLOUD (PETBUDDY)",
      title: "Kotlin, XML, Android Studio & Firebase",
      context: "Applied in PetBuddy – Pet Care Management Application"
    }
  };

  wbTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const cat = tab.getAttribute("data-cat") || "all";
      const meta = categoryMeta[cat] || categoryMeta.all;

      wbTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });

      if (wbStageKicker) wbStageKicker.textContent = meta.kicker;
      if (wbStageTitle) wbStageTitle.textContent = meta.title;
      if (wbContextPill) wbContextPill.textContent = meta.context;

      wbTiles.forEach((tile) => {
        const match = cat === "all" || tile.getAttribute("data-cat") === cat;
        tile.classList.toggle("is-hidden", !match);
      });
    });
  });

  wbTiles.forEach((tile) => {
    tile.addEventListener("mouseenter", () => {
      const ctx = tile.getAttribute("data-context");
      if (ctx && wbContextPill) {
        wbContextPill.textContent = ctx;
      }
    });
  });

  /* 6. Slide-Over Project Case Study Drawer */
  const projectDrawer = document.getElementById("project-drawer");
  const drawerKicker = document.getElementById("drawer-kicker");
  const drawerTitle = document.getElementById("drawer-title");
  const drawerBody = document.getElementById("drawer-body");
  const drawerCloseBtn = document.getElementById("drawer-close");
  const drawerSwitchBtn = document.getElementById("drawer-switch-btn");
  const openDrawerButtons = Array.from(document.querySelectorAll(".open-project-drawer"));

  const projectData = {
    disaster: {
      kicker: "01 // COLLEGE PROJECT (2024–25)",
      title: "Disaster Management System",
      summary: "Web-based platform built with ASP.NET Web Forms (VB.NET), HTML/CSS/Bootstrap, and SQL Server to enhance disaster response, reporting, preparedness, and citizen-admin coordination.",
      stack: ["ASP.NET", "VB.NET", "SQL Server", "HTML / CSS / Bootstrap", "Visual Studio 2022"],
      layers: [
        "Role-Based Access Control: Separate Citizen & Admin authentication and dashboards.",
        "Disaster Reporting & Incident History: Citizens report disasters with type, location, severity, description, and optional images.",
        "Real-Time Disaster Alerts & Notifications: Admins verify reports, broadcast emergency alerts, and send targeted notifications.",
        "Helping Affected People & Preparedness Resources: Request/offer help for food, shelter, medical aid, and clothing alongside emergency contacts and safety guides."
      ],
      gallery: [
        { src: "assets/projects/disaster-alerts.jpg", caption: "Manage Disaster Alerts" },
        { src: "assets/projects/disaster-citizen-dashboard.jpg", caption: "Citizen Dashboard & Emergency Contacts" },
        { src: "assets/projects/disaster-admin-dashboard.jpg", caption: "Admin Dashboard Metrics" },
        { src: "assets/projects/disaster-report.jpg", caption: "Report a Disaster Form" },
        { src: "assets/projects/disaster-resources.jpg", caption: "Manage Preparedness Resources" }
      ],
      githubUrl: "https://github.com/megha-tom/disaster-management-system",
      placeholders: [],
      nextKey: "fullstack"
    },
    fullstack: {
      kicker: "02 // INTERNSHIP PROJECT (JUNE – JULY 2025)",
      title: "Full-Stack Web Application (QVault)",
      summary: "QVault — Previous Year Question Paper Repository developed at Kristu Jayanti Software Development Center (KJU SDC). A centralized digital archive enabling students and faculty to browse, filter, upload, and download examination question papers.",
      stack: ["Angular", "TypeScript", "HTML", "Tailwind CSS", "Figma (UI/UX)", "REST APIs"],
      layers: [
        "Frontend Development (Team Contribution): Converted Figma UI/UX prototypes into responsive, component-based Angular & Tailwind CSS pages across desktop and mobile.",
        "Student & Faculty Portals: Dedicated dashboards to browse/download papers by department, course, subject, and year or upload/manage new papers.",
        "Authentication & API Integration: Collaborated with the backend team on login, registration, email-token password reset, and API integration via GitHub."
      ],
      gallery: [
        { src: "assets/projects/qvault-student-portal.jpg", caption: "Student Portal & Department Categories" },
        { src: "assets/projects/qvault-papers-grid.jpg", caption: "Question Paper Repository & Filters" },
        { src: "assets/projects/qvault-teacher-dashboard.jpg", caption: "Teacher Dashboard & Management" },
        { src: "assets/projects/qvault-login.jpg", caption: "Authentication & Login Interface" }
      ],
      githubUrl: "https://github.com/amal-k-a/QVault",
      placeholders: [],
      nextKey: "petbuddy"
    },
    petbuddy: {
      kicker: "03 // ACADEMIC PROJECT (2025–26)",
      title: "PetBuddy – Pet Care Management Application",
      summary: "Android mobile application developed to help pet owners organize and manage their pets and daily care activities from a single platform.",
      stack: ["Kotlin", "XML", "Android Studio", "Firebase", "Firebase Firestore"],
      mobileGallery: true,
      layers: [
        "Developed an Android application designed to help pet owners manage their pets and daily care activities.",
        "Implemented features for pet profile management (multi-pet profiles with name, breed, age, gender, and photo), health tracking (vaccinations, medications, vet visits, grooming), reminders and notifications, and expense tracking.",
        "Used Firebase Firestore and Firebase services for authentication, real-time synchronization, and storing pet-related information."
      ],
      gallery: [
        { src: "assets/projects/petbuddy-dashboard.jpg", caption: "Home Dashboard" },
        { src: "assets/projects/petbuddy-my-pets.jpg", caption: "My Pets Profiles" },
        { src: "assets/projects/petbuddy-health-tracker.jpg", caption: "Health Tracker" },
        { src: "assets/projects/petbuddy-reminders.jpg", caption: "Reminders & Alerts" },
        { src: "assets/projects/petbuddy-expenses.jpg", caption: "Expense Tracker" }
      ],
      githubUrl: "https://github.com/megha-tom/PetBuddy",
      placeholders: [],
      nextKey: "disaster"
    }
  };

  let activeProjectKey = "disaster";
  let lastTriggerEl = null;

  function renderProjectDrawer(key) {
    const data = projectData[key];
    if (!data || !drawerBody || !drawerKicker || !drawerTitle) return;
    activeProjectKey = key;
    drawerKicker.textContent = data.kicker;
    drawerTitle.textContent = data.title;

    const stackHtml = data.stack
      .map((item) => `<span class="soft-pill" style="padding:5px 11px;font-size:0.8rem">${item}</span>`)
      .join("");
    const layersHtml = data.layers.map((item) => `<li>${item}</li>`).join("");

    const galleryClass = data.mobileGallery ? "drawer-gallery drawer-gallery-mobile" : "drawer-gallery";
    const galleryHtml = (data.gallery || [])
      .map(
        (shot, idx) => `
          <figure class="drawer-shot">
            <button type="button" class="drawer-shot-btn" data-zoom-index="${idx}" aria-label="Zoom ${shot.caption}">
              <img src="${shot.src}" alt="${data.title} — ${shot.caption}" loading="lazy">
            </button>
            <figcaption>${shot.caption}</figcaption>
          </figure>
        `
      )
      .join("");

    const repoBlockHtml = data.githubUrl
      ? `
        <div class="drawer-block">
          <h3>Source Repository</h3>
          <a
            href="${data.githubUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-accent btn-sm github-btn"
          >
            <span>Open on GitHub &#8599;</span>
          </a>
        </div>
      `
      : `
        <div class="drawer-block" style="border-style:dashed">
          <h3>Optional Links &amp; Artifacts</h3>
          ${data.placeholders.map((item) => `<span class="placeholder-inline" style="display:block;margin-top:4px">${item}</span>`).join("")}
        </div>
      `;

    drawerBody.innerHTML = `
      <div class="drawer-block">
        <h3>Overview</h3>
        <p style="margin:0;color:var(--ink-soft)">${data.summary}</p>
      </div>
      <div class="drawer-block">
        <h3>Project Screenshots</h3>
        <div class="${galleryClass}">${galleryHtml}</div>
      </div>
      <div class="drawer-block">
        <h3>Technologies Used</h3>
        <div class="pill-cluster">${stackHtml}</div>
      </div>
      <div class="drawer-block">
        <h3>Key Features &amp; Architecture</h3>
        <ul>${layersHtml}</ul>
      </div>
      ${repoBlockHtml}
    `;

    drawerBody.querySelectorAll(".drawer-shot-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-zoom-index") || "0");
        openLightbox(key, idx);
      });
    });
  }

  /* Lightbox Zoom with Prev / Next Navigation */
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxPrevBtn = document.getElementById("lightbox-prev");
  const lightboxNextBtn = document.getElementById("lightbox-next");
  const closeLightboxBtn = document.getElementById("close-lightbox");

  let activeGallery = [];
  let activeGalleryTitle = "";
  let activeShotIndex = 0;

  function renderLightboxShot() {
    if (!lightboxImg || activeGallery.length === 0) return;
    const shot = activeGallery[activeShotIndex];
    const fullCaption = `${activeGalleryTitle} — ${shot.caption}`;
    lightboxImg.src = shot.src;
    lightboxImg.alt = fullCaption;
    if (lightboxCaption) lightboxCaption.textContent = shot.caption;
    if (lightboxCounter) lightboxCounter.textContent = `${activeShotIndex + 1} / ${activeGallery.length}`;
  }

  function openLightbox(projectKey, index = 0) {
    const data = projectData[projectKey];
    if (!lightboxModal || !data || !data.gallery || data.gallery.length === 0) return;
    activeGallery = data.gallery;
    activeGalleryTitle = data.title;
    activeShotIndex = Math.max(0, Math.min(index, activeGallery.length - 1));
    renderLightboxShot();
    lightboxModal.hidden = false;
    if (closeLightboxBtn) closeLightboxBtn.focus();
  }

  function stepLightbox(delta) {
    if (!lightboxModal || lightboxModal.hidden || activeGallery.length === 0) return;
    activeShotIndex = (activeShotIndex + delta + activeGallery.length) % activeGallery.length;
    renderLightboxShot();
  }

  function closeLightbox() {
    if (!lightboxModal || lightboxModal.hidden) return;
    lightboxModal.hidden = true;
    if (lightboxImg) lightboxImg.src = "";
  }

  if (lightboxPrevBtn) lightboxPrevBtn.addEventListener("click", () => stepLightbox(-1));
  if (lightboxNextBtn) lightboxNextBtn.addEventListener("click", () => stepLightbox(1));
  if (closeLightboxBtn) closeLightboxBtn.addEventListener("click", closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener("click", (event) => {
      if (event.target === lightboxModal) closeLightbox();
    });
  }

  function openProjectDrawer(key, triggerEl) {
    if (!projectDrawer) return;
    lastTriggerEl = triggerEl || document.activeElement;
    renderProjectDrawer(key);
    projectDrawer.hidden = false;
    document.body.style.overflow = "hidden";
    if (drawerCloseBtn) drawerCloseBtn.focus();
  }

  function closeProjectDrawer() {
    if (!projectDrawer || projectDrawer.hidden) return;
    projectDrawer.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  openDrawerButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-project") || "disaster";
      openProjectDrawer(key, btn);
    });
  });

  if (drawerSwitchBtn) {
    drawerSwitchBtn.addEventListener("click", () => {
      const next = projectData[activeProjectKey]?.nextKey || "disaster";
      renderProjectDrawer(next);
    });
  }

  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener("click", closeProjectDrawer);
  }

  if (projectDrawer) {
    projectDrawer.addEventListener("click", (event) => {
      if (event.target === projectDrawer) closeProjectDrawer();
    });
  }

  /* 7. Horizontal Journey Rail Controls */
  const journeyRail = document.getElementById("journey-rail");
  const railPrev = document.getElementById("rail-prev");
  const railNext = document.getElementById("rail-next");

  if (journeyRail && railPrev && railNext) {
    railPrev.addEventListener("click", () => {
      journeyRail.scrollBy({ left: -320, behavior: reducedMotion ? "auto" : "smooth" });
    });
    railNext.addEventListener("click", () => {
      journeyRail.scrollBy({ left: 320, behavior: reducedMotion ? "auto" : "smooth" });
    });
  }

  /* 8. Scroll Progress, Active Chapter Dock & Scroll Reveal */
  const progressBar = document.getElementById("scroll-progress-bar");
  const dockChapterLabel = document.getElementById("dock-chapter-label");
  const topLinks = Array.from(document.querySelectorAll(".top-link"));
  const chapterSections = Array.from(document.querySelectorAll("[data-chapter]"));

  function updateScrollProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;
    progressBar.style.width = `${pct.toFixed(1)}%`;
  }

  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  if ("IntersectionObserver" in window && chapterSections.length > 0) {
    const chapterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const chapter = entry.target.getAttribute("data-chapter");
          const id = entry.target.id;
          if (chapter && dockChapterLabel) {
            dockChapterLabel.textContent = chapter;
          }
          topLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("data-section") === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );
    chapterSections.forEach((sec) => chapterObserver.observe(sec));
  }

  const revealEls = Array.from(document.querySelectorAll(".reveal-up"));
  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          obs.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -60px 0px", threshold: 0.06 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  /* 9. Custom Pointer Aura, Project Pill Morph & Magnetic Buttons */
  const cursorRing = document.getElementById("cursor-ring");
  const cursorDot = document.getElementById("cursor-dot");
  const cursorLabel = document.getElementById("cursor-label");

  if (cursorRing && cursorDot && finePointer && !reducedMotion) {
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    document.addEventListener("mousemove", (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      cursorRing.classList.add("is-visible");
      cursorDot.classList.add("is-visible");
      cursorDot.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;
    });

    document.addEventListener("mouseleave", () => {
      cursorRing.classList.remove("is-visible");
      cursorDot.classList.remove("is-visible");
    });

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      const isProject = cursorRing.classList.contains("is-project");
      const isActive = cursorRing.classList.contains("is-active");
      const offsetX = isProject ? 36 : isActive ? 24 : 17;
      const offsetY = isProject ? 15 : isActive ? 24 : 17;
      cursorRing.style.transform = `translate3d(${ringX - offsetX}px, ${ringY - offsetY}px, 0)`;
      window.requestAnimationFrame(animateCursor);
    }
    window.requestAnimationFrame(animateCursor);

    const projectTriggers = document.querySelectorAll(".showcase-visual-trigger");
    projectTriggers.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursorRing.classList.add("is-project");
        if (cursorLabel) cursorLabel.textContent = "VIEW";
      });
      el.addEventListener("mouseleave", () => {
        cursorRing.classList.remove("is-project");
        if (cursorLabel) cursorLabel.textContent = "";
      });
    });

    const interactiveTargets = document.querySelectorAll("a, button, .wb-skill-tile");
    interactiveTargets.forEach((el) => {
      if (el.classList.contains("showcase-visual-trigger")) return;
      el.addEventListener("mouseenter", () => cursorRing.classList.add("is-active"));
      el.addEventListener("mouseleave", () => cursorRing.classList.remove("is-active"));
    });

    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("mousemove", (event) => {
        const rect = el.getBoundingClientRect();
        const dx = (event.clientX - rect.left - rect.width / 2) * 0.16;
        const dy = (event.clientY - rect.top - rect.height / 2) * 0.16;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });
  }

  /* 10. Resume PDF Modal */
  const resumeModal = document.getElementById("resume-modal");
  const closeResumeModalBtn = document.getElementById("close-resume-modal");
  const modalTriggers = [
    document.getElementById("open-resume-modal"),
    document.getElementById("connect-preview-btn"),
    document.getElementById("mobile-preview-btn")
  ].filter(Boolean);

  function openResumeModal(triggerEl) {
    if (!resumeModal) return;
    lastTriggerEl = triggerEl || document.activeElement;
    resumeModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeResumeModalBtn) closeResumeModalBtn.focus();
  }

  function closeResumeModal() {
    if (!resumeModal || resumeModal.hidden) return;
    resumeModal.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  modalTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      closeMobileSheet();
      openResumeModal(btn);
    });
  });

  if (closeResumeModalBtn) {
    closeResumeModalBtn.addEventListener("click", closeResumeModal);
  }

  if (resumeModal) {
    resumeModal.addEventListener("click", (event) => {
      if (event.target === resumeModal) closeResumeModal();
    });
  }

  /* 11. Mobile Sheet Navigation */
  const mobileNavToggle = document.getElementById("mobile-nav-toggle");
  const mobileSheet = document.getElementById("mobile-sheet");
  const mobileSheetClose = document.getElementById("mobile-sheet-close");
  const mobileLinks = Array.from(document.querySelectorAll(".m-link"));

  function openMobileSheet() {
    if (!mobileSheet) return;
    mobileSheet.hidden = false;
    mobileSheet.setAttribute("aria-hidden", "false");
    if (mobileNavToggle) mobileNavToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMobileSheet() {
    if (!mobileSheet || mobileSheet.hidden) return;
    mobileSheet.hidden = true;
    mobileSheet.setAttribute("aria-hidden", "true");
    if (mobileNavToggle) mobileNavToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (mobileNavToggle) mobileNavToggle.addEventListener("click", openMobileSheet);
  if (mobileSheetClose) mobileSheetClose.addEventListener("click", closeMobileSheet);
  mobileLinks.forEach((link) => link.addEventListener("click", closeMobileSheet));

  /* 12. Quick Command Palette (Ctrl+K / Cmd+K) */
  const cmdPalette = document.getElementById("cmd-palette");
  const cmdOpenBtn = document.getElementById("cmd-open-btn");
  const cmdInput = document.getElementById("cmd-input");
  const cmdList = document.getElementById("cmd-list");

  const commands = [
    { label: "Jump to Professional Summary (Story)", meta: "SECTION", action: () => { window.location.hash = "#story"; } },
    { label: "Open Interactive Skills Workbench", meta: "SECTION", action: () => { window.location.hash = "#workbench"; } },
    { label: "View Frontend Internship Experience", meta: "SECTION", action: () => { window.location.hash = "#internship"; } },
    { label: "Inspect Disaster Management System (ASP.NET / VB.NET)", meta: "PROJECT", action: () => openProjectDrawer("disaster") },
    { label: "Inspect Full-Stack Web Application (QVault / Angular)", meta: "PROJECT", action: () => openProjectDrawer("fullstack") },
    { label: "Inspect PetBuddy – Pet Care Management Application (Kotlin / Firebase)", meta: "PROJECT", action: () => openProjectDrawer("petbuddy") },
    { label: "Explore Academic & Certification Journey", meta: "SECTION", action: () => { window.location.hash = "#timeline"; } },
    { label: "Preview Resume PDF", meta: "RESUME", action: () => openResumeModal() },
    {
      label: "Download Resume (Megha_Rose_Tom_Resume.pdf)",
      meta: "DOWNLOAD",
      action: () => {
        const a = document.createElement("a");
        a.href = "assets/Megha_Rose_Tom_Resume.pdf";
        a.download = "Megha_Rose_Tom_Resume.pdf";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
    },
    { label: "Copy Email (megharosetom@gmail.com)", meta: "ACTION", action: () => copyText("megharosetom@gmail.com") },
    { label: "Copy Phone (+91 7012543287)", meta: "ACTION", action: () => copyText("+917012543287") },
    { label: "Toggle Atelier / Midnight Theme", meta: "THEME", action: toggleTheme }
  ];

  function renderCommands(query = "") {
    if (!cmdList) return;
    const q = query.trim().toLowerCase();
    const filtered = commands.filter((cmd) => cmd.label.toLowerCase().includes(q) || cmd.meta.toLowerCase().includes(q));
    cmdList.innerHTML = "";

    if (filtered.length === 0) {
      const empty = document.createElement("li");
      empty.style.padding = "14px 12px";
      empty.style.color = "var(--ink-muted)";
      empty.textContent = "No matching commands found.";
      cmdList.appendChild(empty);
      return;
    }

    filtered.forEach((cmd) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "palette-item";
      btn.innerHTML = `<span>${cmd.label}</span><small>${cmd.meta}</small>`;
      btn.addEventListener("click", () => {
        closeCommandPalette();
        cmd.action();
      });
      li.appendChild(btn);
      cmdList.appendChild(li);
    });
  }

  function openCommandPalette() {
    if (!cmdPalette) return;
    lastTriggerEl = document.activeElement;
    cmdPalette.hidden = false;
    document.body.style.overflow = "hidden";
    renderCommands("");
    if (cmdInput) {
      cmdInput.value = "";
      cmdInput.focus();
    }
  }

  function closeCommandPalette() {
    if (!cmdPalette || cmdPalette.hidden) return;
    cmdPalette.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  if (cmdOpenBtn) cmdOpenBtn.addEventListener("click", openCommandPalette);
  if (cmdInput) {
    cmdInput.addEventListener("input", (event) => renderCommands(event.target.value));
  }
  if (cmdPalette) {
    cmdPalette.addEventListener("click", (event) => {
      if (event.target === cmdPalette) closeCommandPalette();
    });
  }

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (cmdPalette && cmdPalette.hidden) openCommandPalette();
      else closeCommandPalette();
    } else if (event.key === "ArrowLeft" && lightboxModal && !lightboxModal.hidden) {
      event.preventDefault();
      stepLightbox(-1);
    } else if (event.key === "ArrowRight" && lightboxModal && !lightboxModal.hidden) {
      event.preventDefault();
      stepLightbox(1);
    } else if (event.key === "Escape") {
      if (lightboxModal && !lightboxModal.hidden) {
        closeLightbox();
        return;
      }
      closeCommandPalette();
      closeProjectDrawer();
      closeResumeModal();
      closeMobileSheet();
    }
  });

  /* 13. Copy to Clipboard & Mailto Composer */
  async function copyText(value) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const temp = document.createElement("input");
        temp.value = value;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      showToast(`Copied ${value}`);
    } catch {
      showToast("Unable to copy automatically");
    }
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-copy");
      if (value) copyText(value);
    });
  });

  const mailtoForm = document.getElementById("mailto-form");
  const copyDraftBtn = document.getElementById("copy-draft-btn");

  if (copyDraftBtn) {
    copyDraftBtn.addEventListener("click", () => {
      const name = (document.getElementById("sender-name")?.value || "").trim();
      const subject = (document.getElementById("email-subject")?.value || "").trim() || "Portfolio Inquiry";
      const message = (document.getElementById("email-message")?.value || "").trim();
      const formatted = [
        "To: megharosetom@gmail.com",
        `Subject: ${subject}`,
        "",
        message || "(Write your message here)",
        name ? `\nFrom: ${name}` : ""
      ].filter(Boolean).join("\n");
      copyText(formatted);
    });
  }

  if (mailtoForm) {
    mailtoForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = (document.getElementById("sender-name")?.value || "").trim();
      const subject = (document.getElementById("email-subject")?.value || "").trim();
      const message = (document.getElementById("email-message")?.value || "").trim();
      const body = [message, "", name ? `From: ${name}` : ""].filter(Boolean).join("\n");
      window.location.href = `mailto:megharosetom@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showToast("Opening your email client...");
    });
  }
})();
