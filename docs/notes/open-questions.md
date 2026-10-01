# Open Questions & Confirmation Register

This document tracks all architectural, operational, and institutional questions requiring formal confirmation from the Head of Department (HOD), University IT Center, or Department Staff before production implementation.

---

### 1. Domain & Subdomain Consolidation (Pending University IT & HOD Confirmation)
- **Context:** The information architecture consolidates `projects.ce.pdn.ac.lk` and `people.ce.pdn.ac.lk` directly into `ce.pdn.ac.lk/projects` and `ce.pdn.ac.lk/people`.
- **Questions for IT / HOD:**
  1. Does University IT permit reverse proxying or single-origin routing for `ce.pdn.ac.lk` to serve both the main application and any existing micro-services?
  2. Are there active external services, student build pipelines, or legacy integrations strictly bound to `projects.ce.pdn.ac.lk` or `people.ce.pdn.ac.lk` that require persistent HTTP 301 permanent redirects indefinitely?
  3. *(Inferred)* Is SSL termination managed via University IT's central Cloudflare/NGINX edge, or will the department maintain its own Let's Encrypt / custom certificates?

---

### 2. Production Hosting Infrastructure (Pending University IT & HOD Confirmation)
- **Context:** Transitioning to a headless CMS (Payload or Strapi) and Next.js requires a Node.js runtime and database server (e.g., PostgreSQL or MongoDB), departing from purely static GitHub Pages.
- **Questions for IT / HOD:**
  1. What production compute infrastructure is allocated for the department? Options include:
     - On-premise VM / Docker host in the departmental/faculty server room.
     - University central data center VM (managed by Learn / UoP IT).
     - External cloud deployment (e.g., Vercel / Render / AWS / DigitalOcean).
  2. Who will manage OS patching, database backups, and uptime monitoring for the CMS database?
  3. If external cloud hosting is preferred, are there university policies prohibiting hosting student and staff directory data outside Sri Lankan institutional boundaries? *(Inferred)*

---

### 3. Content Ownership & Editorial Workflow for "Weekly Articles"
- **Context:** The HOD mandates a dynamic platform featuring "Weekly Articles" covering ongoing student and faculty initiatives.
- **Questions for HOD & Staff:**
  1. Who is officially designated as the Managing Editor with publishing authority (e.g., a specific Senior Lecturer, the ACES Editor, or a permanent webmaster)?
  2. Will student contributors (such as designated "Cohort Digital Ambassadors") be granted CMS accounts with "Draft" author permissions, or will submissions flow through a standardized Google Form / markdown repository?
  3. If weeks occur without new submissions (e.g., during study leaves or exam periods), should the CMS automatically rotate evergreen spotlights, or display curated external press/LinkedIn updates?

---

### 4. Alumni Hub Scope & Contact Governance (Pending HOD Confirmation)
- **Context:** Decision 4 restricts Phase 1 to a public showcase of alumni success stories, founded startups, and major milestones.
- **Questions for HOD & Alumni Liaison:**
  1. Does the department hold an existing database or consented roster of notable alumni entrepreneurs, founders, and international academics, or must a fresh outreach campaign be initiated?
  2. For the public directory, should alumni personal emails or phone numbers be withheld by default, displaying only public LinkedIn / portfolio URLs to safeguard privacy?
  3. What is the formal intake pipeline for alumni who wish to submit their startups or career achievements for inclusion?

---

### 5. Department Branding & Logo Guidelines
- **Context:** The HOD and project requirements mandate an authentic visual identity that represents academic rigor.
- **Questions for HOD:**
  1. Please provide the official University of Peradeniya crest vector/high-res file and brand guidelines so the Engineering Maroon accent (`#8B1E2D`) can be formally verified against official color values.
  2. Until the official vector asset and brand usage rules are received, a typographic wordmark ("Department of Computer Engineering, University of Peradeniya") with a reserved crest slot will be displayed.
  3. Are modern accessible web fonts (Inter, Source Serif 4, JetBrains Mono) approved to replace legacy Arial? *(Inferred)*

---

### 6. Real Content Sources & Migration Scope
- **Context:** Populating the prototype and production database requires authoritative initial content.
- **Questions for Department Staff:**
  1. **Course Data:** Who will provide the final, accredited course modules, ILOs, and suggested reading lists for the E22 2022 curriculum?
  2. **Past Papers:** Are past exam papers legally permitted to be published on the open public web, or does Faculty of Engineering regulation require them to be restricted to the Intranet / FEeLS (LMS)?
  3. **Research Groups:** Are the 7 proposed research groups from earlier notes (Smart Systems, HPC, Secure Systems, Computer Systems/ESCAL, NextGen Ed, Computational Bio, NextGen Networks) formally active, or should the current list be pruned/updated to reflect existing faculty allocations?

---

### 7. Intranet Authentication & Boundaries
- **Context:** Administrative clutter (timetables, exam schedules, work allocations) is segregated into `/intranet`.
- **Questions for University IT & Staff:**
  1. Should `/intranet` integrate with the university's Google Workspace / GSuite OAuth (e.g., `@eng.pdn.ac.lk` accounts) or LDAP?
  2. If Single Sign-On (SSO) integration requires lengthy IT approvals, is an embedded Google Drive / Sheets portal restricted to department Google domain users acceptable as an interim solution?

---

### 8. Hero Persona Consent & Real Student/Researcher Spotlights
- **Context:** The Stanford-style "Hero Persona" requires a high-resolution portrait and direct quote from an authentic researcher or student.
- **Questions for HOD & Staff:**
  1. Which student or faculty member is designated to appear in the inaugural hero spotlight?
  2. Can written consent and a high-resolution laboratory portrait (featuring active hardware/robotics/research environments) be provided?
  3. *Note:* Until this consented source is provided, the prototype strictly renders a clearly marked placeholder with a neutral vector icon and placeholder text.

---

### 9. Photography & Media Asset Inventory Needed for Image Slot System
- **Context:** An image slot system with fixed aspect ratios (16:9, 4:3, 1:1, 3:2), captions, and credits is implemented. To replace illustrative diagrams with real department photography without layout disruption, the following authentic assets are required from the department:
  1. **Flagship Hardware & Systems Specimen (Hero Slot):**
     - *Subject:* ESCAL testbench showing FPGA boards (e.g. Xilinx Artix/ZedBoard), logic analyzers, and synthesizable processor testbeds.
     - *Format & Specs:* 4:3 or 16:9 ratio, min 1600×1200px, JPEG/WebP.
  2. **Pera Swarm Autonomous Robotics Rovers (Flagship Showcase):**
     - *Subject:* Close-up and arena action photos of the physical Pera Swarm robotic units on their test grid.
     - *Format & Specs:* 16:9 ratio, min 1920×1080px.
  3. **Undergraduate Laboratories & Student Collaboration:**
     - *Subject:* Students working in the Embedded Systems Lab, Network Engineering Lab, and Computer Architecture Lab. Candid academic work; no posed stock photography.
     - *Format & Specs:* 16:9 ratio, min 1920×1080px.
  4. **Student Competition & Hackathon Presentations:**
     - *Subject:* Team OrthoPAR (IDEALIZE 2026), PeraCom Team (OctWave 3.0), and SLIIT Codefest teams receiving awards or pitching.
     - *Format & Specs:* 16:9 or 3:2 ratio.
  5. **Official University Crest Vector Asset:**
     - *Subject:* Official SVG vector or high-resolution transparent PNG of the University of Peradeniya crest with brand guidelines.

