const PERACOM_SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/peracom__/",
  tiktok: "https://www.tiktok.com/@peracom__?_t=ZS-8vF9rsdQG4l&_r=1",
  linkedin: "https://www.linkedin.com/school/university-of-peradeniya/",
  facebook: "https://www.facebook.com/search/top?q=PeraCom",
  youtube: "https://www.youtube.com/channel/UCK3iLe5Mt5eEHTlviEfZVkg",
};

const HERO_TRACKS = {
  embedded: {
    tag: "ESCAL & Embedded Lab",
    course: "CO321 · CO502",
    title: "Synthesizable SoC & Edge Sensor Mesh",
    code: `// PeraSwarm & RISC-V Telemetry Node\nnode.init({ arch: "RV32IMAC", clock_mhz: 100 });\nbus.route({ protocol: "MQTT-SN", latency_ms: 4.2 });\ntelemetry.stream("cepdnaclk/swarm-v2");`,
    metricVal: "600+",
    metricLbl: "Open-source builds",
  },
  ai: {
    tag: "AI & Computer Vision",
    course: "CO328 · CO542",
    title: "Interpretable Medical & Edge Vision",
    code: `# Low-Resource Diagnostics & TinyML\nmodel = load_quantized("peracom-vision-v3.tflite")\ninference = model.predict(roi_tensor, device="npu")\nassert inference.confidence >= 0.94`,
    metricVal: "6+",
    metricLbl: "Specialized labs",
  },
  cloud: {
    tag: "Systems & Networking",
    course: "CO324 · CO513",
    title: "Fault-Tolerant Distributed Infrastructure",
    code: `// Software-Defined Network Controller\ncluster.deploy({ replicas: 3, consensus: "Raft" });\nsdn.enforce_sla({ max_jitter_ms: 1.8 });\ncluster.status(); // HEALTHY • 99.98% uptime`,
    metricVal: "100%",
    metricLbl: "Industry placement",
  },
};

const RESEARCH_AREAS = {
  ai: {
    badge: "Featured Focus",
    stack: ["PyTorch", "TinyML", "Bioinformatics"],
    title: "AI & Machine Learning",
    text: "Advancing trustworthy machine learning, natural language processing for low-resource languages, medical image analysis, and computational biology with real-world deployment.",
    highlights: [
      "Deep Learning & Medical Diagnostics",
      "Edge AI & TinyML Optimization",
      "Computational Genomics & Bioinformatics",
    ],
  },
  embedded: {
    badge: "Hardware & Edge",
    stack: ["RISC-V", "FPGA", "MQTT-SN"],
    title: "Embedded Systems & IoT",
    text: "Designing energy-efficient sensor networks, FPGA accelerators, and smart environmental monitoring platforms engineered for Sri Lankan agriculture and industry.",
    highlights: [
      "FPGA & Reconfigurable Hardware",
      "Low-Power Wireless Sensor Networks",
      "Smart Campus & Precision Agriculture IoT",
    ],
  },
  systems: {
    badge: "Infrastructure",
    stack: ["Kubernetes", "SDN", "LLVM"],
    title: "Systems, Cloud & Networks",
    text: "Building fault-tolerant distributed systems, software-defined networking, and high-performance computing architectures for modern cloud-native workloads.",
    highlights: [
      "Distributed & Cloud-Native Systems",
      "Software-Defined Networking (SDN)",
      "Operating Systems & Compiler Toolchains",
    ],
  },
  vision: {
    badge: "Perception & Autonomy",
    stack: ["ROS2", "SLAM", "OpenCV"],
    title: "Computer Vision & Robotics",
    text: "Developing autonomous navigation, SLAM, 3D reconstruction, and real-time visual inspection systems for robotics and assistive technologies.",
    highlights: [
      "Autonomous Rovers & Drone Perception",
      "Real-Time Object Detection & Tracking",
      "Human-Robot Interaction",
    ],
  },
  security: {
    badge: "Trust & Resilience",
    stack: ["Hardware Sec", "TLS 1.3", "Zero-Trust"],
    title: "Cybersecurity & Privacy",
    text: "Strengthening cryptographic protocols, IoT device security, and privacy-preserving data analytics to protect critical digital infrastructure.",
    highlights: [
      "Hardware & Firmware Security",
      "Network Intrusion Detection",
      "Privacy-Preserving Machine Learning",
    ],
  },
};

const VOICES = [
  {
    quote:
      '"Working alongside PeraCom faculty and peers taught me how to take an idea from bare-metal hardware all the way to a scalable cloud platform."',
    name: "Undergraduate Researcher",
    role: "B.Sc.Eng. Computer Engineering, University of Peradeniya",
  },
  {
    quote:
      '"The open-source culture at cepdnaclk and weekly PeraCom Seminars gave me the confidence to collaborate with international researchers and industry engineers."',
    name: "Postgraduate Scholar",
    role: "M.Phil. Candidate, Department of Computer Engineering",
  },
  {
    quote:
      '"Our students consistently bridge theory and practice—building systems that address real societal and industrial challenges from day one."',
    name: "Academic Staff",
    role: "Department of Computer Engineering, Faculty of Engineering",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic copyright year & social link injection
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  Object.entries(PERACOM_SOCIAL_LINKS).forEach(([platform, url]) => {
    const anchor = document.querySelector(`.social-follow__anchor[data-social="${platform}"]`);
    if (anchor && url) {
      anchor.setAttribute("href", url);
    }
  });

  document.querySelectorAll(".site-footer a[href^='http']").forEach((link) => {
    if (!link.getAttribute("target")) {
      link.setAttribute("target", "_blank");
    }
    const tokens = new Set((link.getAttribute("rel") || "").split(/\s+/).filter(Boolean));
    tokens.add("noopener");
    tokens.add("noreferrer");
    link.setAttribute("rel", Array.from(tokens).join(" "));
  });

  // 2. Search drawer toggle & quick jump
  const searchToggle = document.getElementById("search-toggle");
  const searchBar = document.getElementById("site-search-bar");
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const searchFeedback = document.getElementById("search-feedback");

  if (searchToggle && searchBar) {
    searchToggle.addEventListener("click", () => {
      const isHidden = searchBar.hasAttribute("hidden");
      if (isHidden) {
        searchBar.removeAttribute("hidden");
        searchToggle.setAttribute("aria-expanded", "true");
        searchInput?.focus();
      } else {
        searchBar.setAttribute("hidden", "");
        searchToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (searchForm && searchInput && searchFeedback) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = searchInput.value.trim().toLowerCase();
      if (!query) {
        searchFeedback.textContent = "Enter a keyword such as academics, research, projects, or contact.";
        return;
      }

      const sectionMap = [
        { keys: ["academic", "degree", "course", "bsc", "msc", "phd", "program"], target: "#academics", label: "Degree Programs" },
        { keys: ["research", "ai", "iot", "embedded", "security", "vision", "lab"], target: "#research", label: "Research & Impact" },
        { keys: ["news", "seminar", "event", "internship", "oceaneyes", "idealize", "aces coders"], target: "#news", label: "What's Happening" },
        { keys: ["resource", "feels", "faq", "mail", "project", "github", "portal"], target: "#resources", label: "Portals & Tools" },
        { keys: ["faculty", "mentor", "aces", "community", "culture"], target: "#community", label: "Faculty & ACES Community" },
        { keys: ["voice", "story", "stories", "student", "alumni"], target: "#voices", label: "Stories & Voices" },
        { keys: ["about", "mission", "heritage", "overview"], target: "#mission", label: "About PeraCom" },
        { keys: ["contact", "address", "phone", "email", "map"], target: "#footer", label: "Contact & Footer" },
      ];

      const match = sectionMap.find((item) => item.keys.some((k) => query.includes(k)));
      if (match) {
        searchFeedback.textContent = `Jumping to ${match.label}...`;
        const targetEl = document.querySelector(match.target);
        if (targetEl?.classList.contains("accordion-item")) {
          setAccordionState(targetEl, true);
        }
        targetEl?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        searchFeedback.innerHTML = `No local section matched "${query}". Try <a href="https://www.ce.pdn.ac.lk/" target="_blank" rel="noopener noreferrer">ce.pdn.ac.lk</a>.`;
      }
    });
  }

  // 3. Mobile menu toggle
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isHidden = mobileNav.hasAttribute("hidden");
      if (isHidden) {
        mobileNav.removeAttribute("hidden");
        menuToggle.setAttribute("aria-expanded", "true");
      } else {
        mobileNav.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3b. Interactive Hero Stage Tabs
  const heroStageTabs = document.querySelectorAll(".hero-stage__tab");
  const heroStageBody = document.getElementById("hero-stage-body");
  const stageTag = document.getElementById("stage-tag");
  const stageCourse = document.getElementById("stage-course");
  const stageTitle = document.getElementById("stage-title");
  const stageCode = document.getElementById("stage-code");
  const stageMetricVal = document.getElementById("stage-metric-val");
  const stageMetricLbl = document.getElementById("stage-metric-lbl");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let stageSwapTimer = null;

  heroStageTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const trackKey = tab.getAttribute("data-track");
      const data = HERO_TRACKS[trackKey];
      if (!data || tab.classList.contains("is-active")) return;

      heroStageTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      const applyStage = () => {
        if (stageTag) stageTag.textContent = data.tag;
        if (stageCourse) stageCourse.textContent = data.course;
        if (stageTitle) stageTitle.textContent = data.title;
        if (stageCode) stageCode.innerHTML = `<code>${data.code}</code>`;
        if (stageMetricVal) stageMetricVal.textContent = data.metricVal;
        if (stageMetricLbl) stageMetricLbl.textContent = data.metricLbl;
      };

      if (prefersReducedMotion || !heroStageBody) {
        applyStage();
        return;
      }

      clearTimeout(stageSwapTimer);
      heroStageBody.classList.add("is-swapping");
      stageSwapTimer = setTimeout(() => {
        applyStage();
        requestAnimationFrame(() => {
          heroStageBody.classList.remove("is-swapping");
        });
      }, 130);
    });
  });

  // 4. Interactive Research Area Tabs (with Framer-style crossfade)
  const researchTabs = document.querySelectorAll(".research-tab");
  const researchPanel = document.getElementById("research-panel");
  const rBadge = document.getElementById("research-badge");
  const rStack = document.getElementById("research-stack");
  const rTitle = document.getElementById("research-title");
  const rText = document.getElementById("research-text");
  const rHighlights = document.getElementById("research-highlights");
  let researchSwapTimer = null;

  researchTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const areaKey = tab.getAttribute("data-area");
      const data = RESEARCH_AREAS[areaKey];
      if (!data || tab.classList.contains("is-active")) return;

      researchTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      const applyContent = () => {
        if (rBadge) rBadge.textContent = data.badge;
        if (rStack && data.stack) {
          rStack.innerHTML = data.stack.map((item) => `<span>${item}</span>`).join("");
        }
        if (rTitle) rTitle.textContent = data.title;
        if (rText) rText.textContent = data.text;
        if (rHighlights) {
          rHighlights.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join("");
        }
      };

      if (prefersReducedMotion || !researchPanel) {
        applyContent();
        return;
      }

      clearTimeout(researchSwapTimer);
      researchPanel.classList.add("is-transitioning");
      researchSwapTimer = setTimeout(() => {
        applyContent();
        requestAnimationFrame(() => {
          researchPanel.classList.remove("is-transitioning");
        });
      }, 150);
    });
  });

  // 5. Stories & Voices Carousel (with directional slide transition)
  const voiceBody = document.getElementById("voice-body");
  const voiceQuote = document.getElementById("voice-quote");
  const voiceName = document.getElementById("voice-name");
  const voiceRole = document.getElementById("voice-role");
  const voiceDots = document.getElementById("voice-dots");
  const voicePrev = document.getElementById("voice-prev");
  const voiceNext = document.getElementById("voice-next");
  let currentVoice = 0;
  let voiceSwapTimer = null;

  function renderVoice(index, direction = 1) {
    const nextIndex = (index + VOICES.length) % VOICES.length;
    if (nextIndex === currentVoice && voiceQuote?.textContent.trim()) return;
    currentVoice = nextIndex;
    const item = VOICES[currentVoice];

    if (voiceDots) {
      voiceDots.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
        dot.classList.toggle("is-active", idx === currentVoice);
        dot.setAttribute("aria-selected", String(idx === currentVoice));
      });
    }

    const applyVoice = () => {
      if (voiceQuote) voiceQuote.textContent = item.quote;
      if (voiceName) voiceName.textContent = item.name;
      if (voiceRole) voiceRole.textContent = item.role;
    };

    if (prefersReducedMotion || !voiceBody) {
      applyVoice();
      return;
    }

    clearTimeout(voiceSwapTimer);
    const exitClass = direction >= 0 ? "is-exiting-next" : "is-exiting-prev";
    voiceBody.classList.remove("is-exiting-next", "is-exiting-prev");
    voiceBody.classList.add(exitClass);

    voiceSwapTimer = setTimeout(() => {
      applyVoice();
      voiceBody.classList.remove(exitClass);
    }, 170);
  }

  if (voiceDots) {
    VOICES.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `carousel-dot${idx === 0 ? " is-active" : ""}`;
      dot.setAttribute("aria-label", `Story ${idx + 1}`);
      dot.setAttribute("aria-selected", String(idx === 0));
      dot.addEventListener("click", () => renderVoice(idx, idx > currentVoice ? 1 : -1));
      voiceDots.appendChild(dot);
    });
  }

  voicePrev?.addEventListener("click", () => renderVoice(currentVoice - 1, -1));
  voiceNext?.addEventListener("click", () => renderVoice(currentVoice + 1, 1));

  // 6. Framer-style Scroll Progress, Header Elevation & Hero Parallax
  const siteHeader = document.getElementById("site-header");
  const scrollProgress = document.getElementById("scroll-progress");
  const heroOverlay = document.querySelector(".hero__overlay");
  let scrollTicking = false;

  function updateScrollEffects() {
    scrollTicking = false;
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${progress})`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollY > 36);
    }
    if (heroOverlay && !prefersReducedMotion && scrollY < 750) {
      heroOverlay.style.setProperty("--hero-parallax", `${(scrollY * 0.14).toFixed(1)}px`);
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        requestAnimationFrame(updateScrollEffects);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  updateScrollEffects();

  // 7. Scroll-Triggered Staggered Reveal Choreography
  const revealTargets = document.querySelectorAll(
    ".section-header, .program-card, .stat-card, .research-layout__intro, .research-panel, .accordion-hub__header, .accordion-item"
  );

  revealTargets.forEach((el) => {
    el.setAttribute("data-reveal", "");
    const parent = el.parentElement;
    if (
      parent &&
      (parent.classList.contains("card-grid") ||
        parent.classList.contains("stats-grid") ||
        parent.classList.contains("accordion-stack"))
    ) {
      const siblingIndex = Array.from(parent.children).indexOf(el);
      if (siblingIndex > 0) {
        el.style.setProperty("--reveal-delay", `${Math.min(siblingIndex, 5) * 75}ms`);
      }
    }
  });

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  // 8. Animated Stat Counters (on viewport entry)
  const statNumbers = document.querySelectorAll(".stat-card__number[data-count]");
  function animateCounter(el) {
    const target = Number(el.getAttribute("data-count"));
    if (!Number.isFinite(target)) return;
    const rawText = el.textContent.trim();
    const suffix = rawText.replace(/[\d.,\s]/g, "");

    if (prefersReducedMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1100;
    const start = performance.now();
    function tick(now) {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (elapsed < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    }
    requestAnimationFrame(tick);
  }

  if (statNumbers.length) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      statNumbers.forEach(animateCounter);
    } else {
      const counterObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );
      statNumbers.forEach((el) => counterObserver.observe(el));
    }
  }

  // 9. Cursor-Tracked Radial Spotlight & Subtle 3D Micro-Tilt on Cards
  const interactiveCards = document.querySelectorAll(
    ".program-card, .news-card, .resource-tile, .feature-split__card, .stat-card"
  );

  if (!prefersReducedMotion) {
    interactiveCards.forEach((card) => {
      const supportsTilt =
        card.classList.contains("program-card") ||
        card.classList.contains("news-card") ||
        card.classList.contains("resource-tile");

      card.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);

        if (supportsTilt) {
          const rotateY = ((x / rect.width) - 0.5) * 4;
          const rotateX = (0.5 - (y / rect.height)) * 4;
          card.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
          card.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
        }
      });

      card.addEventListener("pointerleave", () => {
        if (supportsTilt) {
          card.style.setProperty("--tilt-x", "0deg");
          card.style.setProperty("--tilt-y", "0deg");
        }
      });
    });
  }

  // 9b. Order-of-Operations Accordions (Accessible Expand/Collapse + Deep-Link Auto-Open)
  const accordionItems = Array.from(document.querySelectorAll(".accordion-item"));
  const accordionToggleAll = document.getElementById("accordion-toggle-all");

  function syncToggleAllButton() {
    if (!accordionToggleAll || accordionItems.length === 0) return;
    const allOpen = accordionItems.every((item) => item.classList.contains("is-open"));
    accordionToggleAll.textContent = allOpen ? "Collapse all" : "Expand all";
    accordionToggleAll.setAttribute("aria-pressed", String(allOpen));
  }

  function setAccordionState(item, shouldOpen) {
    const trigger = item.querySelector(".accordion-trigger");
    const panel = item.querySelector(".accordion-panel");
    if (!trigger || !panel) return;

    item.classList.toggle("is-open", shouldOpen);
    trigger.setAttribute("aria-expanded", String(shouldOpen));
    panel.setAttribute("aria-hidden", String(!shouldOpen));
    if (shouldOpen) {
      panel.removeAttribute("inert");
    } else {
      panel.setAttribute("inert", "");
    }
    syncToggleAllButton();
  }

  accordionItems.forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");
    trigger?.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      setAccordionState(item, !isOpen);
    });
  });

  accordionToggleAll?.addEventListener("click", () => {
    const allOpen = accordionItems.every((item) => item.classList.contains("is-open"));
    accordionItems.forEach((item) => setAccordionState(item, !allOpen));
  });

  function openAccordionForHash(hash) {
    if (!hash || hash.length < 2) return;
    const target = document.getElementById(hash.slice(1));
    if (target?.classList.contains("accordion-item")) {
      setAccordionState(target, true);
    }
  }

  window.addEventListener("hashchange", () => openAccordionForHash(window.location.hash));
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", () => {
      const href = anchor.getAttribute("href");
      if (href) openAccordionForHash(href);
    });
  });
  openAccordionForHash(window.location.hash);

  // 10. PeraCom "See the latest from PeraCom." SqueezyImagesCanvas Carousel
  const squeezyCanvas = document.getElementById("squeezy-carousel-canvas");
  const squeezyDetailsContainer = document.getElementById("squeezy-details-container");
  const squeezyPrevBtn = document.getElementById("squeezy-prev-btn");
  const squeezyNextBtn = document.getElementById("squeezy-next-btn");
  const squeezyLiveStatus = document.getElementById("squeezy-live-status");

  if (squeezyCanvas && squeezyDetailsContainer) {
    const PERACOM_SQUEEZY_ITEMS = [
      {
        title: "PeraCom sweeps 2026 national engineering podiums.",
        imgSrc: "assets/carousel-0-highlights-desktop.jpg",
        collapsedOffsetX: 0,
      },
      {
        title: "Grok Bot Meetup Kandy hosted at PeraCom.",
        imgSrc: "assets/grokbots.jpeg",
        collapsedOffsetX: 60,
      },
      {
        title: "Peradeniya coders shine in IEEEXtreme global challenge.",
        imgSrc: "assets/carousel-9-ieeextreme-desktop.jpg",
        collapsedOffsetX: -30,
      },
      {
        title: "600+ open-source projects power PeraCom Smart City.",
        imgSrc: "assets/carousel-1-smart-city-desktop.jpg",
        collapsedOffsetX: -4,
      },
      {
        title: "OceanEyes wins 1st place at IEEE Code with WIE 2025.",
        imgSrc: "assets/carousel-2-oceaneyes-desktop.jpg",
        collapsedOffsetX: 120,
      },
      {
        title: "Global researchers & alumni join PeraCom Seminars.",
        imgSrc: "assets/carousel-3-seminars-desktop.jpg",
        collapsedOffsetX: -20,
      },
      {
        title: "Team Smart IV wins 1st Runner-Up at NetX IoT 2026.",
        imgSrc: "assets/carousel-4-smart-iv-desktop.jpg",
        collapsedOffsetX: 0,
      },
      {
        title: "Pera Swarm & Team ResQ advance embedded robotics.",
        imgSrc: "assets/carousel-5-pera-swarm-desktop.jpg",
        collapsedOffsetX: 80,
      },
      {
        title: "OrthoPAR wins Agentic AI Challenge at IDEALIZE 2026.",
        imgSrc: "assets/carousel-6-orthopar-desktop.jpg",
        collapsedOffsetX: 0,
      },
      {
        title: "ACES Coders & Xcellerate unite 267 competitors.",
        imgSrc: "assets/carousel-7-aces-coders-desktop.jpg",
        collapsedOffsetX: 0,
      },
    ];

    const clamp = (val, min, max) => Math.max(Math.min(val, max), min);
    const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

    const CFG = {
      smallCardGap: 8,
      largeCardGap: 16,
      smallCardWidth: 8,
      columnOneFlexFraction: -0.06,
      columnOneSqueezedFlexFraction: -0.12,
      columnOneStretchedFlexFraction: 0,
      columnTwoFlexFraction: 0.61,
      columnTwoSqueezedFlexFraction: 0.59,
      columnTwoStretchedFlexFraction: 0.71,
      columnThreeFlexFraction: 0.3,
      columnThreeSqueezedFlexFraction: 0.28,
      columnThreeStretchedFlexFraction: 0.4,
      columnFourFlexFraction: 0.15,
      columnFourSqueezedFlexFraction: 0.13,
      columnFourStretchedFlexFraction: 0.25,
      smallCardHoverOffset: 3,
      borderRadius: 6,
      blurValue: 4,
    };

    const BASE_FLEX = [
      CFG.columnOneFlexFraction,
      CFG.columnTwoFlexFraction,
      CFG.columnThreeFlexFraction,
      CFG.columnFourFlexFraction,
    ];

    class SqueezyImagesCanvas {
      constructor({ canvasElement, items, onNextColumnClick, prefersReducedMotion }) {
        this.canvasElement = canvasElement;
        this.ctx = canvasElement.getContext("2d");
        this.dpr = window.devicePixelRatio || 1;
        this.prefersReducedMotion = Boolean(prefersReducedMotion);
        this.borderRadius = CFG.borderRadius;
        this.onNextColumnClick = onNextColumnClick;
        this.animationDuration = this.prefersReducedMotion ? 200 : 1000;
        this.canvasImages = [];
        this.itemsCollapsedOffsetX = [];
        this.cards = [];
        this.canvasWidth = 0;
        this.canvasHeight = 0;
        this.colOneBaseWidth = 0;
        this.totalMediumCardWidth = 0;
        this.imageWidth = 0;
        this.columnIndexOffset = 0;
        this.cardsOffsetX = 0;
        this.animationStartCardsOffsetX = 0;
        this.targetCardsOffsetX = 0;
        this.mediumCardsWidthOffset = 0;
        this.animationStartMediumCardsWidthOffset = 0;
        this.targetMediumCardsWidthOffset = 0;
        this.animationStartAt = 0;
        this.animationRequestId = null;
        this.interactiveCardsFlexFraction = [...BASE_FLEX];
        this.hoveredCardIndex = -1;
        this.hasInitializedCards = false;

        this.numSmallCards = clamp(items.length - 4, 1, 3);
        this.visibleCardsCount = 4 + this.numSmallCards;
        this.totalGap = CFG.smallCardGap * this.numSmallCards + 3 * CFG.largeCardGap;

        this.canvasImages = items.map((item) => {
          const img = new Image();
          img.onload = () => this.renderGridCards();
          img._srcUrl = item.imgSrc;
          return img;
        });

        this.itemsCollapsedOffsetX = items.map((item) => item.collapsedOffsetX || 0);
        this.cards = items.map((item, idx) => ({
          itemIndex: idx,
          img: this.canvasImages[idx],
          x: 0,
          collapsedOffsetX: idx === 0 ? 0 : this.itemsCollapsedOffsetX[idx],
          width: this.getCardWidth(idx),
          leftGap: idx < 4 ? CFG.largeCardGap : CFG.smallCardGap,
          blur: idx >= 3 ? CFG.blurValue : 0,
          columnIndex: idx,
        }));

        this.updateHoverIndex = (e) => {
          const rect = this.canvasElement.getBoundingClientRect();
          const offsetX = e.clientX - rect.left;
          const found = this.cards.find((c) => c.x <= offsetX && offsetX <= c.x + c.width);
          const colIdx = found ? found.columnIndex : -1;
          if (colIdx >= 0 && colIdx !== this.hoveredCardIndex) {
            this.hoveredCardIndex = colIdx;
            this.updateCardsFlex();
          }
        };

        this.resetHoverIndex = () => {
          this.hoveredCardIndex = -1;
          this.updateCardsFlex();
        };

        this.onCanvasClick = () => {
          if (this.hoveredCardIndex > 0) {
            this.onNextColumnClick(this.hoveredCardIndex);
          }
        };

        this.canvasElement.addEventListener("mouseenter", this.updateHoverIndex);
        this.canvasElement.addEventListener("mousemove", this.updateHoverIndex);
        this.canvasElement.addEventListener("mouseleave", this.resetHoverIndex);
        this.canvasElement.addEventListener("click", this.onCanvasClick);
        document.addEventListener("visibilitychange", () => this.renderGridCards());

        this.onCanvasResize();
        this.hasInitializedCards = true;
      }

      loadCanvasImages() {
        this.canvasImages.forEach((img) => {
          img.src = img._srcUrl;
        });
      }

      onCanvasResize() {
        const rect = this.canvasElement.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        this.dpr = window.devicePixelRatio || 1;
        this.canvasElement.width = rect.width * this.dpr;
        this.canvasElement.height = rect.height * this.dpr;
        this.canvasWidth = rect.width;
        this.canvasHeight = rect.height;
        this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

        this.colOneBaseWidth = this.canvasHeight * (16 / 9);
        this.totalMediumCardWidth =
          this.canvasWidth - this.colOneBaseWidth - this.totalGap - CFG.smallCardWidth * this.numSmallCards;
        this.imageWidth = this.colOneBaseWidth + this.totalMediumCardWidth * CFG.columnOneStretchedFlexFraction;

        if (this.animationRequestId) cancelAnimationFrame(this.animationRequestId);
        this.cards.forEach((card) => {
          card.width = this.getCardWidth(card.columnIndex);
          card.leftGap = card.columnIndex < 4 ? CFG.largeCardGap : CFG.smallCardGap;
        });
        if (this.hasInitializedCards) {
          this.resetHoverIndex();
        } else {
          this.renderGridCards();
        }
      }

      getCardWidth(colIdx) {
        if (colIdx < 0 || colIdx > 3) {
          const extra = this.hoveredCardIndex === colIdx ? this.targetMediumCardsWidthOffset : 0;
          return CFG.smallCardWidth + extra;
        }
        if (colIdx === 0) {
          return (
            this.colOneBaseWidth +
            (this.totalMediumCardWidth - this.targetMediumCardsWidthOffset) * this.interactiveCardsFlexFraction[0]
          );
        }
        return (this.totalMediumCardWidth - this.targetMediumCardsWidthOffset) * this.interactiveCardsFlexFraction[colIdx];
      }

      updateCardsFlex() {
        if (this.hoveredCardIndex >= 0 && this.hoveredCardIndex <= 3 && !this.prefersReducedMotion) {
          this.interactiveCardsFlexFraction = [
            this.hoveredCardIndex === 0 ? CFG.columnOneStretchedFlexFraction : CFG.columnOneSqueezedFlexFraction,
            this.hoveredCardIndex === 1 ? CFG.columnTwoStretchedFlexFraction : CFG.columnTwoSqueezedFlexFraction,
            this.hoveredCardIndex === 2 ? CFG.columnThreeStretchedFlexFraction : CFG.columnThreeSqueezedFlexFraction,
            this.hoveredCardIndex === 3 ? CFG.columnFourStretchedFlexFraction : CFG.columnFourSqueezedFlexFraction,
          ];
        } else {
          this.interactiveCardsFlexFraction = [...BASE_FLEX];
        }
        this.canvasElement.style.cursor = this.hoveredCardIndex >= 0 ? "pointer" : "default";
        this.startCarouselAnimation();
      }

      setFullHeightRoundedRectClip(x, w) {
        const halfMin = Math.min(w, this.canvasHeight) / 2;
        const r = clamp(this.borderRadius, 0, halfMin);
        const p = new Path2D();
        p.moveTo(x, r);
        p.lineTo(x, this.canvasHeight - r);
        p.lineTo(x + r, this.canvasHeight);
        p.lineTo(x + w - r, this.canvasHeight);
        p.lineTo(x + w, this.canvasHeight - r);
        p.lineTo(x + w, r);
        p.lineTo(x + w - r, 0);
        p.lineTo(x + r, 0);
        p.arc(x + r, r, r, 0, 2 * Math.PI, true);
        p.arc(x + r, this.canvasHeight - r, r, 0, 2 * Math.PI, true);
        p.arc(x + w - r, this.canvasHeight - r, r, 0, 2 * Math.PI, true);
        p.arc(x + w - r, r, r, 0, 2 * Math.PI, true);
        this.ctx.clip(p);
      }

      renderCard({ img, width, x, collapsedOffsetX }) {
        if (width <= 0 || this.canvasHeight <= 0) return;
        this.ctx.save();
        this.setFullHeightRoundedRectClip(x, width);
        if (img && img.complete && img.naturalWidth > 0) {
          const ratio = img.naturalWidth / img.naturalHeight;
          let drawW, drawH, offsetX, offsetY;
          if (ratio > this.imageWidth / this.canvasHeight) {
            drawH = this.canvasHeight;
            drawW = this.canvasHeight * ratio;
            offsetX = (this.imageWidth - drawW) / 2;
            offsetY = 0;
          } else {
            drawW = this.imageWidth;
            drawH = this.imageWidth / ratio;
            offsetX = 0;
            offsetY = (this.canvasHeight - drawH) / 2;
          }
          const dx = offsetX + (x + width / 2 - drawW / 2) - collapsedOffsetX;
          this.ctx.drawImage(img, dx, offsetY, drawW, drawH);
        } else {
          this.ctx.fillStyle = "#f5f6f8";
          this.ctx.fillRect(x, 0, width, this.canvasHeight);
        }
        this.ctx.restore();
      }

      renderGridCards() {
        if (!this.canvasWidth || !this.canvasHeight) return;
        this.cards.forEach((card, idx) => {
          card.x = idx === 0 ? this.cardsOffsetX : this.cards[idx - 1].x + this.cards[idx - 1].width + card.leftGap;
        });
        this.ctx.clearRect(0, 0, this.canvasWidth, this.canvasHeight);
        this.cards.forEach((card) => {
          if (card.x + card.width >= 0 && card.x <= this.canvasWidth) {
            this.renderCard(card);
          }
        });
      }

      completePendingSlide() {
        const zeroIdx = this.cards.findIndex((c) => c.columnIndex === 0);
        if (zeroIdx > 0) {
          this.cards = this.cards.slice(zeroIdx, zeroIdx + this.visibleCardsCount);
        } else if (this.cards.length > this.visibleCardsCount) {
          this.cards = this.cards.slice(0, this.visibleCardsCount);
        }
        this.columnIndexOffset = 0;
        this.cardsOffsetX = 0;
        this.cards.forEach((c, idx) => {
          c.columnIndex = idx;
          c.collapsedOffsetX = idx === 0 ? 0 : this.itemsCollapsedOffsetX[c.itemIndex];
          c.width = this.getCardWidth(idx);
          c.leftGap = idx < 4 ? CFG.largeCardGap : CFG.smallCardGap;
        });
      }

      gotoPrev(steps) {
        if (this.columnIndexOffset !== 0) this.completePendingSlide();
        for (let k = 0; k < steps; k += 1) {
          const prevIdx = (this.cards[0].itemIndex - 1 + this.canvasImages.length) % this.canvasImages.length;
          this.cards.unshift({
            itemIndex: prevIdx,
            img: this.canvasImages[prevIdx],
            x: 0,
            collapsedOffsetX: 0,
            width: CFG.smallCardWidth,
            leftGap: CFG.largeCardGap,
            columnIndex: 0,
          });
        }
        this.cards.forEach((c, idx) => {
          c.columnIndex = idx + this.columnIndexOffset;
        });
        this.startCarouselAnimation(steps);
      }

      gotoNext(steps) {
        if (this.columnIndexOffset !== 0) this.completePendingSlide();
        for (let k = 0; k < steps; k += 1) {
          const nextIdx = (this.cards[this.cards.length - 1].itemIndex + 1) % this.canvasImages.length;
          this.cards.push({
            itemIndex: nextIdx,
            img: this.canvasImages[nextIdx],
            x: 0,
            collapsedOffsetX: this.itemsCollapsedOffsetX[nextIdx],
            width: CFG.smallCardWidth,
            leftGap: CFG.smallCardGap,
            columnIndex: 0,
          });
        }
        this.columnIndexOffset -= steps;
        this.cards.forEach((c, idx) => {
          c.columnIndex = idx + this.columnIndexOffset;
        });
        this.startCarouselAnimation();
      }

      startCarouselAnimation(prevSteps = 0) {
        this.animationStartCardsOffsetX = this.cardsOffsetX - prevSteps * (CFG.smallCardWidth + CFG.largeCardGap);
        this.targetCardsOffsetX = this.columnIndexOffset * (CFG.smallCardWidth + CFG.largeCardGap);
        this.animationStartMediumCardsWidthOffset = this.mediumCardsWidthOffset;
        this.targetMediumCardsWidthOffset =
          !this.prefersReducedMotion && this.hoveredCardIndex > 3 ? CFG.smallCardHoverOffset : 0;

        this.cards.forEach((card) => {
          const col = card.columnIndex;
          card.animationStartCollapsedOffsetX = card.collapsedOffsetX;
          card.animationStartWidth = card.width;
          card.animationStartLeftGap = card.leftGap;
          card.targetCollapsedOffsetX = col === 0 ? 0 : this.itemsCollapsedOffsetX[card.itemIndex];
          card.targetWidth = this.getCardWidth(col);
          card.targetLeftGap = col < 4 ? CFG.largeCardGap : CFG.smallCardGap;
        });

        this.animationStartAt = performance.now();
        if (this.animationRequestId) cancelAnimationFrame(this.animationRequestId);
        this.animationRequestId = requestAnimationFrame((now) => this.animate(now));
      }

      animate(now) {
        const progress = Math.min((now - this.animationStartAt) / this.animationDuration, 1);
        const eased = easeOutExpo(progress);
        this.cardsOffsetX = this.lerp(this.animationStartCardsOffsetX, this.targetCardsOffsetX, eased);
        this.mediumCardsWidthOffset = this.lerp(
          this.animationStartMediumCardsWidthOffset,
          this.targetMediumCardsWidthOffset,
          eased
        );
        this.cards.forEach((card) => {
          card.collapsedOffsetX = this.lerp(
            card.animationStartCollapsedOffsetX ?? card.collapsedOffsetX,
            card.targetCollapsedOffsetX ?? card.collapsedOffsetX,
            eased
          );
          card.width = this.lerp(card.animationStartWidth ?? card.width, card.targetWidth ?? card.width, eased);
          card.leftGap = this.lerp(
            card.animationStartLeftGap ?? card.leftGap,
            card.targetLeftGap ?? card.leftGap,
            eased
          );
        });
        this.renderGridCards();
        if (progress < 1) {
          this.animationRequestId = requestAnimationFrame((t) => this.animate(t));
        } else {
          const zeroIdx = this.cards.findIndex((c) => c.columnIndex === 0);
          if (zeroIdx >= 0) {
            this.cards = this.cards.slice(zeroIdx, zeroIdx + this.visibleCardsCount);
          }
          this.columnIndexOffset = 0;
          this.cardsOffsetX = 0;
          this.renderGridCards();
        }
      }

      lerp(a, b, t) {
        return a + (b - a) * t;
      }
    }

    let activeSqueezyIndex = 0;
    const detailItems = Array.from(squeezyDetailsContainer.querySelectorAll(".squeezy-carousel__item-details"));
    const detailLinks = detailItems.map((el) => el.querySelector("a.hds-button"));

    function syncSqueezyDetails(nextIndex) {
      activeSqueezyIndex = ((nextIndex % PERACOM_SQUEEZY_ITEMS.length) + PERACOM_SQUEEZY_ITEMS.length) % PERACOM_SQUEEZY_ITEMS.length;
      detailItems.forEach((el, idx) => {
        const isCurrent = idx === activeSqueezyIndex;
        el.style.pointerEvents = isCurrent ? "auto" : "none";
        el.style.opacity = isCurrent ? "1" : "0";
        el.setAttribute("aria-hidden", String(!isCurrent));
        if (detailLinks[idx]) {
          detailLinks[idx].setAttribute("tabindex", isCurrent ? "0" : "-1");
        }
      });
      if (squeezyLiveStatus) {
        squeezyLiveStatus.textContent = `Item ${activeSqueezyIndex + 1} of ${PERACOM_SQUEEZY_ITEMS.length}: ${PERACOM_SQUEEZY_ITEMS[activeSqueezyIndex].title}`;
      }
    }

    const squeezyInstance = new SqueezyImagesCanvas({
      canvasElement: squeezyCanvas,
      items: PERACOM_SQUEEZY_ITEMS,
      prefersReducedMotion,
      onNextColumnClick: (steps) => {
        squeezyInstance.gotoNext(steps);
        syncSqueezyDetails(activeSqueezyIndex + steps);
      },
    });
    squeezyInstance.loadCanvasImages();

    const goPrev = () => {
      squeezyInstance.gotoPrev(1);
      syncSqueezyDetails(activeSqueezyIndex - 1);
    };
    const goNext = () => {
      squeezyInstance.gotoNext(1);
      syncSqueezyDetails(activeSqueezyIndex + 1);
    };

    squeezyPrevBtn?.addEventListener("click", goPrev);
    squeezyNextBtn?.addEventListener("click", goNext);
    [squeezyPrevBtn, squeezyNextBtn].forEach((btn) => {
      btn?.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") goPrev();
        else if (e.key === "ArrowRight") goNext();
      });
    });

    detailLinks.forEach((link, idx) => {
      link?.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
          goPrev();
          detailLinks[(idx - 1 + detailLinks.length) % detailLinks.length]?.focus();
        } else if (e.key === "ArrowRight") {
          goNext();
          detailLinks[(idx + 1) % detailLinks.length]?.focus();
        }
      });
    });

    if ("ResizeObserver" in window) {
      let resizeTimer = null;
      const ro = new ResizeObserver(() => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => squeezyInstance.onCanvasResize(), 150);
      });
      ro.observe(squeezyCanvas);
    } else {
      window.addEventListener("resize", () => squeezyInstance.onCanvasResize());
    }
  }
});
