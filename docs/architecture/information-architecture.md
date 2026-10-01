# Information Architecture & System Specification

This document details the unified Information Architecture (IA), sitemap, navigation schemas, page templates, content models, and requirement coverage matrices for the Department of Computer Engineering (CE.PDN) website redesign.

---

## 1. Unified Sitemap & URL Hierarchy

All sub-entities are consolidated under the single domain root, establishing canonical, search-engine-friendly, and predictable URL paths.

```
/ (Homepage)
├── /about
│   ├── /about/overview
│   ├── /about/history                    [CMU SCS Milestone Timeline]
│   ├── /about/facilities                 [Interactive 2D Floor Plan & Labs]
│   ├── /about/opportunities-vacancies
│   └── /about/contact
├── /academics
│   ├── /academics/undergraduate          [Curriculum 2022, Interactive Prerequisite Graph]
│   ├── /academics/postgraduate           [MSc, MPhil, PhD Degree Tracks]
│   ├── /academics/curriculum-archive     [PDF Archive for 2013 and Prior Curricula]
│   └── /academics/faq
├── /research
│   ├── /research                         [Overarching Research Tracks: AI, Systems, Networks]
│   ├── /research/groups/[slug]           [Dedicated Research Group Pages]
│   └── /research/publications            [Filterable Publications Repository]
├── /projects
│   ├── /projects                         [Curated Highlights, Tag & Course Filters, Search]
│   └── /projects/[slug]                  [Rich Project Showcase with Related Recommendations]
├── /people
│   ├── /people                           [Filterable Directory: Faculty, Scholars, Staff]
│   ├── /people/[slug]                    [Standardized Markdown Person Profile]
│   └── /people/batches/[batch]           [Batch Cohort Directory with Portfolio Links]
├── /alumni
│   ├── /alumni                           [Alumni Hub: Startups, Milestones, Batch Directory]
│   └── /alumni/stories/[slug]            [Alumni Feature Story & Impact Profile]
├── /achievements
│   ├── /achievements                     [Permanent Hall of Fame: Hackathons, Contests, Awards]
│   └── /achievements/[slug]              [Detailed Contest Victory & Team Breakdown]
├── /news-events
│   ├── /news-events                      [Unified Feed: Weekly Articles, News, Seminars]
│   ├── /news-events/articles/[slug]      [Weekly Article / Feature Story View]
│   ├── /news-events/peracom-seminars     [Seminar Archive with Slides & Video Embeds]
│   └── /news-events/calendar             [Filterable Events & Academic Calendar]
└── /intranet                             [Secured Internal Gateway for Staff/Students]
```

---

## 2. Navigation Architecture & Audience Gateways

### 2.1 Primary Global Navigation (Header)
A sticky, accessible, high-contrast navigation bar with clear keyboard focus indicators and mobile drawer support.
- **Brand Element:** Official University Crest + Clean "Department of Computer Engineering" Wordmark.
- **Top-Level Navigation Items:**
  1. **Academics** (Undergraduate, Postgraduate, Prerequisite Trees, Archive)
  2. **Research** (Research Tracks, Groups & Labs, Publications)
  3. **Projects** (Curated Highlights, Browse by Course/Tech, Innovation)
  4. **People** (Faculty, Staff, Students by Batch)
  5. **Alumni** (Alumni Hub, Startup Showcase, Milestones)
  6. **Achievements** (Competition Wins, Hall of Fame)
  7. **News & Events** (Weekly Articles, News, PeraCom Seminars)
  8. **About** (Overview, History, Interactive Floor Plan, Contact)
- **Utility Actions:** Quick Search (`Cmd+K` / Modal), **Intranet** (High-visibility action button).

### 2.2 Homepage Audience Gateways
Positioned immediately below the primary hero section to eliminate navigational friction for specific visitor personas *(Inspired by UW Allen School & UC Berkeley)*:
- **Prospective Students:** Degree roadmaps, entrance requirements, student life, career placement data.
- **Current Undergrads:** Course timetables (Intranet), exam schedules, student repos, lab access guidelines.
- **Alumni & Donors:** Giving/support initiatives, startup showcases, mentoring channels, alumni profiles.
- **Industry & Research Partners:** Research lab collaboration, capstone sponsorship, career fair & hiring pipelines.

### 2.3 Comprehensive Global Footer
- **Column 1 (Identity & Accreditation):** University of Peradeniya Crest, IESL / Washington Accord accreditation notes, social links (GitHub, LinkedIn, YouTube).
- **Column 2 (Academics & Research):** Direct links to active curricula, research labs, course plans, publications.
- **Column 3 (Student Life & Community):** ACES association, hackathons, weekly articles, Hall of Fame.
- **Column 4 (Contact & Legal):** Postal address, direct telephone, departmental email, emergency lines, site map, privacy statement.
- **Sub-Footer Strip:** Copyright notice, version stamp, and clear "Intranet Login" link.

---

## 3. Benchmark Inspirations by Major Section

| Section | Benchmark Source | Applied Concept / Borrowed Feature |
| :--- | :--- | :--- |
| **Homepage Hero** | **Stanford CS** & **ETH Zurich** | Discarded automatic sliders in favor of an impactful "Hero Persona" (student/faculty quote + authentic high-res lab visual) and zero-delay loading *(Stanford CS / ETH Zurich)*. |
| **Audience Routing** | **UW Allen School** | Homepage quick-action cards for 4 key demographics (*Prospective*, *Current*, *Alumni*, *Industry*) *(UW Allen)*. |
| **Metrics & Trust** | **CMU SCS** | "By the Numbers" stat bar directly below hero (#1 in Sri Lanka, 100% employment at graduation, active research grants) *(CMU SCS)*. |
| **Academics** | **MIT EECS** | Visual prerequisite graphs and detailed public syllabus breakdowns rather than hidden PDF tables *(MIT EECS)*. |
| **Research** | **IIT Madras CSE** | Grouped into 3-4 distinct departmental "Tracks" (Systems, AI/Data Science, Networks & Security) with scholar/faculty counts *(IIT Madras)*. |
| **Projects** | **NUS Computing** | Curated project highlights tagged with societal impact, tech stacks, and team members, with related project suggestions *(NUS Computing)*. |
| **Alumni Hub** | **NUS Computing** | Startup incubator showcase, entrepreneur profiles, and alumni career milestones replacing raw graduation year lists *(NUS Computing)*. |
| **Achievements** | **UoM CSE** & **IIT Madras** | Permanent Hall of Fame with granular records of hackathons (team name, supervisor, title, date) *(UoM CSE / IIT Madras)*. |
| **News & Articles** | **UC Berkeley EECS** | Strict card layout with category tags (`#Research`, `#Hackathons`, `#StudentLife`) and structured weekly cadence *(UC Berkeley)*. |
| **Facilities & Map** | **Cambridge CST** | Boundary-driven layout separating public maps (2D SVG interactive plan) from internal logistics *(Cambridge CST)*. |

---

## 4. Page Template Specifications

### 4.1 Homepage Template
1. **Header & Global Nav:** Sticky header with search and intranet link.
2. **Intentional Hero Section:** Single static hero featuring a curated student/faculty researcher portrait, bold headline, brief quote on their active project, and primary CTA ("Explore Degree Programs" / "Our Research Impact").
3. **Audience Gateway Cards:** 4 interactive gateway tiles directing users into personalized pathways.
4. **"By the Numbers" Impact Bar:** 4 quantified metric counters (e.g., Employment Rate, Active Projects, Alumni Worldwide, Hackathon Victories).
5. **Project Highlights & Recommendation Strip:** Curated cards showing featured projects with thumbnail, tags, and summary.
6. **Recent Achievements Strip:** Highlights from the latest student competition victories with link to Hall of Fame.
7. **Latest News & Weekly Articles:** 3-column responsive card grid featuring the latest approved articles and press items.
8. **Upcoming Events & PeraCom Seminars:** Compact calendar list with dates, speaker names, and topics.
9. **Industry Partners & Collaboration Banner:** Grayscale logos of corporate and research partners.
10. **Global Footer.**

### 4.2 Project Detail Template (`/projects/[slug]`)
1. **Header:** Project title, academic batch, course code (e.g., CO2060, Final Year Capstone), completion date.
2. **Media Gallery:** Fixed 16:9 hero image/video embed with support for supplementary architectural diagrams.
3. **Executive Summary & Impact:** High-level problem statement and solution.
4. **Technical Architecture:** In-depth breakdown, tech stack badges (e.g., `PyTorch`, `RISC-V`, `Next.js`), and repository links (GitHub, live demo, project paper).
5. **Team & Mentors:** Student names with LinkedIn/GitHub links and faculty supervisor cards.
6. **"Related Projects" Engine:** 3 recommended projects matching shared tags or research areas.

### 4.3 Person Profile Template (`/people/[slug]`)
1. **Hero Header:** Standard 1:1 portrait, full name, formal designation, departmental email, office room number (linked to 2D Floor Plan), phone extension.
2. **Biography:** Research focus summary and academic credentials.
3. **Teaching & Courses:** List of undergraduate and postgraduate courses currently taught.
4. **Research Groups & Labs:** Associated lab memberships.
5. **Key Publications:** Curated list with DOI links, citations, and download links.
6. **Student Supervision:** Current PhD/MPhil/Undergraduate research opportunities.

### 4.4 News & Weekly Article Template (`/news-events/articles/[slug]`)
1. **Article Header:** Title, author (student/staff contributor), publication date, category pill (`#WeeklyFeature`, `#ResearchNews`), reading time.
2. **Featured Media:** Primary article banner (16:9).
3. **Article Body:** Rich markdown supporting code snippets, quotes, callouts, and curated social media embeds (LinkedIn/YouTube).
4. **Author Bio Box:** Contributor profile and batch information.
5. **Next / Previous Articles & Share Links.**

### 4.5 Achievement / Hall of Fame Template (`/achievements/[slug]`)
1. **Hero Banner:** Contest title (e.g., "IDEALIZE 2026", "ACES Coders V11"), position secured (e.g., "Champions", "1st Runner Up").
2. **Victory Metadata:** Date, competition level (National / International), organizing body.
3. **Winning Project Details:** Title of submitted solution, summary, and link to project repository.
4. **Roster:** Team member names, batch numbers, and faculty mentors.
5. **Media Showcase:** High-resolution award ceremony photography.

### 4.6 Program & Curriculum Template (`/academics/undergraduate`)
1. **Program Overview:** Degree title (BScEng Hons in Computer Engineering), accreditation statement (IESL / Washington Accord), learning objectives.
2. **Interactive Semester Navigator:** Tabbed or step-by-step layout for Semesters 1 through 8.
3. **Interactive Prerequisite Graph:** Visual nodes depicting core technical dependencies (e.g., CO1020 -> CO2030 -> CO3020).
4. **Course Catalog Cards:** Expandable cards displaying Course Code, Title, Credits, ILOs, Recommended Books, and Exam format.
5. **Technical Elective (TE) Pathways:** Curated specialization guides (e.g., Embedded Systems, AI & Intelligent Systems, Cloud Architecture).

### 4.7 Alumni Feature Story Template (`/alumni/stories/[slug]`)
1. **Hero Header:** Alumni portrait, full name, graduation batch (e.g., E14), current position & organization (e.g., "Founder @ TechVenture, Silicon Valley").
2. **Impact Narrative:** Career path from Peradeniya to industry leadership, key lessons, and reflections.
3. **Startup / Enterprise Showcase:** Description of founded company, products built, or academic honors.
4. **Advice to Undergraduates:** Direct pull-quotes highlighting essential skills.

---

## 5. Content Schema Definitions (Future CMS Specifications)

These entity models define the data structure for the production Headless CMS (Payload/Strapi) and local mock JSON datasets.

### `Project` Content Type
```json
{
  "id": "uuid",
  "title": "string",
  "slug": "string",
  "tagline": "string",
  "description_markdown": "string",
  "category": "enum ['undergraduate_research', 'capstone', 'course_specific', 'industry_collab']",
  "course_code": "string (optional, e.g., 'CO2060')",
  "batch": "string (e.g., 'E22')",
  "academic_year": "number",
  "thumbnail": {
    "url": "string",
    "focal_point": { "x": "float", "y": "float" },
    "alt": "string"
  },
  "cover_image": "string",
  "tags": ["array of strings (e.g., 'IoT', 'AI', 'FPGA')"],
  "team_members": [
    { "name": "string", "reg_no": "string", "github": "string", "linkedin": "string" }
  ],
  "supervisors": ["array of Person references"],
  "github_url": "string (optional)",
  "demo_url": "string (optional)",
  "is_highlight": "boolean",
  "published_at": "date"
}
```

### `Person` Content Type
```json
{
  "id": "uuid",
  "full_name": "string",
  "slug": "string",
  "designation": "enum ['Head of Department', 'Professor', 'Senior Lecturer', 'Lecturer (Prob)', 'Instructor', 'Academic Support']",
  "email": "string",
  "phone_extension": "string",
  "room_number": "string (linked to 2D Floor Plan)",
  "avatar": { "url": "string", "alt": "string" },
  "bio_markdown": "string",
  "research_tracks": ["array of enum ['AI_ML', 'Systems_Hardware', 'Networks_Security', 'Software_Bio']"],
  "associated_labs": ["array of ResearchGroup references"],
  "google_scholar_url": "string",
  "linkedin_url": "string",
  "github_url": "string",
  "order": "number"
}
```

### `Article` Content Type (News & Weekly Features)
```json
{
  "id": "uuid",
  "title": "string",
  "slug": "string",
  "is_weekly_article": "boolean",
  "category": "enum ['student_project_feature', 'faculty_research', 'hackathon_victory', 'department_announcement']",
  "author_name": "string",
  "author_role": "string (e.g., 'E22 Student Ambassador' or 'Staff Editor')",
  "published_date": "date",
  "thumbnail": { "url": "string", "alt": "string" },
  "excerpt": "string (max 160 chars)",
  "body_markdown": "string",
  "curated_embeds": [
    { "platform": "enum ['linkedin', 'youtube']", "embed_code": "string" }
  ],
  "status": "enum ['draft', 'pending_approval', 'published']"
}
```

### `Achievement` Content Type
```json
{
  "id": "uuid",
  "title": "string",
  "slug": "string",
  "competition_name": "string (e.g., 'IDEALIZE 2026', 'SLIIT Codefest')",
  "position_tier": "enum ['Champions / 1st', '1st Runner-Up', '2nd Runner-Up', 'Finalist', 'Special Award']",
  "date_awarded": "date",
  "project_title": "string",
  "team_name": "string",
  "team_members": ["array of strings with batch info"],
  "mentors": ["array of Person references"],
  "thumbnail": { "url": "string", "alt": "string" },
  "summary_markdown": "string",
  "external_press_url": "string (optional)"
}
```

### `AlumniStory` Content Type
```json
{
  "id": "uuid",
  "alumni_name": "string",
  "slug": "string",
  "batch": "string (e.g., 'E12')",
  "graduation_year": "number",
  "current_title": "string",
  "company_name": "string",
  "company_url": "string",
  "is_startup_founder": "boolean",
  "featured_quote": "string",
  "narrative_markdown": "string",
  "photo": { "url": "string", "alt": "string" },
  "linkedin_url": "string"
}
```

### `Course` Content Type
```json
{
  "course_code": "string (e.g., 'CO2060')",
  "title": "string",
  "credits": "number",
  "semester": "number (1-8)",
  "curriculum_version": "string (e.g., 'rev-2022')",
  "is_core": "boolean",
  "ilos": ["array of strings"],
  "description_markdown": "string",
  "prerequisite_codes": ["array of course_codes"],
  "suggested_books": [
    { "title": "string", "authors": "string", "library_link": "string" }
  ],
  "past_paper_urls": [
    { "year": "number", "exam_type": "string", "pdf_url": "string" }
  ]
}
```

---

## 6. HOD Requirement Coverage Table

Every requirement from `new_req_HOD.pdf` (and carried-over requirements documented in `PROJECT_CONTEXT.md`) is mapped to its implementing page, component, or system capability.

| Requirement & Mandate | Priority | Implementing Page / Feature / Component | Benchmark Precedent | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Transition from static to dynamic hub** | **Must** | Next.js dynamic routing, live event feeds, and weekly article streams. | CMU SCS / UC Berkeley | **Covered** |
| **Authentic identity & visual assets** | **Must** | Discarded stock carousels; implemented student/lab "Hero Persona" cards and research video showcases. | Stanford CS / ETH Zurich | **Covered** |
| **Information architecture restructure** | **Must** | Unified domain routing (`/projects`, `/people`), clean top nav, and 4 audience gateways. | UW Allen School | **Covered** |
| **Alumni Hub & Networking** | **Must** | `/alumni` public showcase of startup ventures, milestones, and batch stories (Phase 1). | NUS Computing | **Covered** |
| **Alumni Achievements Showcase** | **Must** | Dedicated startup founder and executive cards within `/alumni` and `/alumni/stories/[slug]`. | NUS Computing | **Covered** |
| **Student Competitions Showcase** | **Must** | Homepage "Recent Achievements" banner + permanent `/achievements` Hall of Fame page. | IIT Madras / UoM CSE | **Covered** |
| **Project Highlights Section** | **Must** | Featured curated project cards on `/` and `/projects` with video/thumbnail media. | NUS Computing | **Covered** |
| **Weekly Articles Stream** | **Must** | `/news-events/articles` with student ambassador submission pipeline and editorial gatekeeping. | UC Berkeley / Stanford | **Covered** |
| **Project Recommendation System** | **Must** | Tag-based and research-area heuristic matching on `/projects/[slug]` ("Related Projects"). | NUS Computing | **Covered** |
| **Admin Panel / CMS Mechanism** | **Must** | Headless CMS (Payload/Strapi) schema with role-based access for students and editors. | Harvard SEAS | **Covered** |
| **Project Thumbnail Management** | **Must** | Enforced 16:9 crop, focal-point selection, and automated compression in CMS media uploads. | Modern CMS standards | **Covered** |
| **Course Details (ILOs, Books, Plans)** | **Must** | `/academics/undergraduate` course drawer/cards with prerequisites and reference materials. | MIT EECS | **Covered** |
| **Past Examination Papers** | **Should** | Downloadable PDF links embedded directly within each course module card. | CE.PDN survey baseline | **Covered** |
| **Interactive 2D Floor Plan** | **Should** | `/about/facilities` 2D interactive SVG map with clickable rooms linked to staff profiles. | Cambridge CST baseline | **Covered** |
| **Batch-Centric Directories** | **Should** | `/people/batches/[batch]` retaining cohort pride while upgrading to portfolio & GitHub links. | CE.PDN baseline | **Covered** |
| **PeraCom Seminar Archive** | **Should** | `/news-events/peracom-seminars` rich media listing with presentation slides and YouTube embeds. | Oxford Strachey / CE.PDN | **Covered** |
| **Intranet Segregation** | **Should** | Routine administrative timetables, internal notices, and FEeLS moved to `/intranet`. | Cambridge CST | **Covered** |
| **Legacy Curricula Handling** | **Must** | `/academics/curriculum-archive` preserving E21/2013 syllabi as static PDFs without database clutter. | Clean archival practice | **Covered** |

*Note: All HOD requirements and carried-over expectations are 100% accounted for in this architecture. There are no unaddressed functional requirements.*
