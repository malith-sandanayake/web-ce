const PERACOM_SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/peracom__/",
  tiktok: "https://www.tiktok.com/@peracom__?_t=ZS-8vF9rsdQG4l&_r=1",
  linkedin: "https://www.linkedin.com/school/university-of-peradeniya/",
  facebook: "https://www.facebook.com/search/top?q=PeraCom",
  youtube: "https://www.youtube.com/channel/UCK3iLe5Mt5eEHTlviEfZVkg",
};

const RESEARCH_AREAS = {
  ai: {
    badge: "Featured Focus",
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
        { keys: ["academic", "degree", "course", "bsc", "msc", "phd"], target: "#academics", label: "Degree Programs" },
        { keys: ["research", "ai", "iot", "embedded", "security", "vision", "lab"], target: "#research", label: "Research & Impact" },
        { keys: ["news", "seminar", "event", "internship", "github"], target: "#news", label: "News & Seminars" },
        { keys: ["voice", "story", "stories", "student", "alumni"], target: "#voices", label: "Stories & Voices" },
        { keys: ["resource", "feels", "faq", "mail", "project"], target: "#resources", label: "PeraCom Resources" },
        { keys: ["contact", "address", "phone", "email", "map"], target: "#footer", label: "Contact & Footer" },
      ];

      const match = sectionMap.find((item) => item.keys.some((k) => query.includes(k)));
      if (match) {
        searchFeedback.textContent = `Jumping to ${match.label}...`;
        document.querySelector(match.target)?.scrollIntoView({ behavior: "smooth" });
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

  // 4. Interactive Research Area Tabs (with Framer-style crossfade)
  const researchTabs = document.querySelectorAll(".research-tab");
  const researchPanel = document.getElementById("research-panel");
  const rBadge = document.getElementById("research-badge");
  const rTitle = document.getElementById("research-title");
  const rText = document.getElementById("research-text");
  const rHighlights = document.getElementById("research-highlights");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
    ".split-intro, .subsection-heading, .section-header, .program-card, .stat-card, .research-layout__intro, .research-panel, .feature-split__card, .news-card, .voices-carousel, .resource-tile"
  );

  revealTargets.forEach((el) => {
    el.setAttribute("data-reveal", "");
    const parent = el.parentElement;
    if (
      parent &&
      (parent.classList.contains("card-grid") ||
        parent.classList.contains("stats-grid") ||
        parent.classList.contains("resource-grid") ||
        parent.classList.contains("feature-split"))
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
});
