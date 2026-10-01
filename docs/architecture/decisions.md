# Project Architectural and Design Decisions

This document records the foundational architecture, UX, and operational decisions agreed upon for the Department of Computer Engineering (CE.PDN) website redesign. Each decision links directly to the Head of Department's (HOD) requirements outlined in `PROJECT_CONTEXT.md`.

---

### Decision 1: Tech Stack Architecture (Production vs. Prototype)
- **Status:** **Pending HOD/IT confirmation**
- **Decision:** Production will use a Headless CMS (Payload CMS or Strapi) paired with Next.js (SSG/ISR). The initial prototype will be implemented using React + Vite with mock JSON datasets (no CMS backend).
- **Rationale:** Decouples content authoring from frontend delivery to provide non-technical staff an intuitive admin panel while maintaining superior speed, SEO, and static hosting resilience; prototype enables rapid UX/UI validation without infrastructure overhead.
- **HOD Requirement Served:** *Update Mechanism (Admin Panel / CMS)* & *Dynamic & Live Experience*.

---

### Decision 2: Subdomain Consolidation & Single Domain Routing
- **Status:** **Pending HOD/IT confirmation**
- **Decision:** Consolidate isolated subdomains (`projects.ce.pdn.ac.lk` and `people.ce.pdn.ac.lk`) under the primary domain with unified navigation (`/projects`, `/people`).
- **Rationale:** Eliminates fragmented navigation headers, prevents visual jarring between sub-sites, and unifies departmental brand identity under a single crawlable domain.
- **HOD Requirement Served:** *Navigation Structure / Information Architecture* & *Dynamic & Live Experience*.

---

### Decision 3: Navigation Model (Functional Core + Audience Gateways)
- **Status:** Approved
- **Decision:** Adopt a hybrid navigation model featuring a clean functional top navigation (*Academics*, *Research*, *Projects*, *People*, *About*, *Intranet*) paired with high-impact audience gateways on the homepage (*Prospective Students*, *Current Students*, *Alumni*, *Industry & Partners*).
- **Rationale:** Preserves standard institutional discoverability while providing fast, friction-free targeted landing paths for distinct constituent groups.
- **HOD Requirement Served:** *Navigation Structure / Information Architecture* & *Identity & Visuals*.

---

### Decision 4: Phased Scope for Alumni Hub
- **Status:** **Pending HOD/IT confirmation**
- **Decision:** Alumni Hub Phase 1 will focus exclusively on a public showcase of alumni success stories, founded startups, and major career/academic milestones. An authenticated private networking and mentorship portal is deferred to Phase 2.
- **Rationale:** Delivers immediate reputational and PR value without the security, authentication, GDPR/privacy compliance, and user-database maintenance burdens of a closed portal.
- **HOD Requirement Served:** *Alumni Hub* & *Alumni Achievements*.

---

### Decision 5: Content Pipeline for "Weekly Articles" & News
- **Status:** Approved
- **Decision:** Articles and news updates will follow a structured workflow where students, batch ambassadors, and faculty submit drafts via standardized CMS forms/templates, requiring approval by a designated editor (e.g., ACES Editor or Staff Webmaster) before publishing. Curated social media/LinkedIn embeds are permitted, but automated scraping is excluded.
- **Rationale:** Ensures high editorial quality and brand compliance while keeping maintenance feasible and decentralized across student batches.
- **HOD Requirement Served:** *Weekly Articles* & *Dynamic & Live Experience*.

---

### Decision 6: Projects Recommendation System Mechanism
- **Status:** Approved
- **Decision:** Phase 1 project discovery will utilize multifaceted tag-based filtering (by track, technology, batch, course) plus a heuristic "Related Projects" engine matching shared taxonomy tags and research areas. Machine Learning (ML)-based recommendation algorithms are documented as a future extension.
- **Rationale:** Provides instant, deterministic, and highly relevant recommendations without requiring user-tracking cookies, complex training pipelines, or heavy backend runtime dependencies.
- **HOD Requirement Served:** *Recommendation System* & *Project Highlights*.

---

### Decision 7: Project Thumbnail Management
- **Status:** Approved
- **Decision:** Implement standardized CMS media handling enforcing strict fixed aspect ratios (16:9 for cards/banners, 1:1 for avatars/icons) with manual focal-point positioning and automated WebP/AVIF compression on upload.
- **Rationale:** Directly solves the historical failure where students uploaded irregular/heavy cover images, ensuring consistent card grids and fast page loading without manual developer intervention.
- **HOD Requirement Served:** *Project Thumbnail Management* & *Identity & Visuals*.

---

### Decision 8: Handling of Legacy Curricula
- **Status:** Approved
- **Decision:** Legacy curricula (e.g., "Effective till E21" / 2013 revision) will be consolidated and archived as downloadable PDFs on a dedicated "Curriculum Archive" page. Only active curricula (e.g., "Effective from E22" / 2022 revision) will be modeled as structured, interactive database entities.
- **Rationale:** Eliminates cognitive overload and clutter for prospective/active students while preventing wasted database modeling and migration effort on obsolete courses.
- **HOD Requirement Served:** *Navigation Structure / Information Architecture* & *Course Details (Carried Over)*.

---

### Decision 9: Department Floor Plan & Spatial Wayfinding
- **Status:** Approved
- **Decision:** Implement the department layout as a lightweight, responsive, interactive 2D SVG map featuring clickable rooms, labs, and faculty offices linked to their respective directory profiles. 3D spatial models are explicitly excluded.
- **Rationale:** Ensures instantaneous mobile loading, high accessibility, and simple ongoing SVG maintenance when room allocations shift, avoiding bloated 3D WebGL assets.
- **HOD Requirement Served:** *Interactive Map (Carried Over)* & *Non-functional Requirements (Mobile & Performance)*.

---

### Decision 10: Student Competitions & Permanent Achievements Architecture
- **Status:** Approved
- **Decision:** Feature a dynamic "Recent Achievements" banner/strip on the homepage for recent victories (hackathons, robotics, coding contests), coupled with a permanent, filterable "Hall of Fame / Achievements Archive" page organized chronologically.
- **Rationale:** Solves the ephemeral news problem by offering immediate homepage excitement while permanently capturing institutional legacy and student pride.
- **HOD Requirement Served:** *Student Competitions* & *Identity & Visuals*.
