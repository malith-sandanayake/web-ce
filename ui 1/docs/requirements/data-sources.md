# Data Sources & Integrity Register

This document provides a complete audit trail of every data element used in the CE.PDN website redesign, detailing verified live sources and cataloging what requires authentic content from the department.

---

## 1. Verified Data Items (Directly from Live Site & Documents)

All verified items include a `dataStatus: "verified"` property and reference an authoritative source.

### 1.1 Academic Staff
*Source: `https://people.ce.pdn.ac.lk/staff/academic/` (Crawled 2026-09-30)*
- **Dr. Asitha Bandaranayake:** Head of Department, Senior Lecturer
- **Prof. Kamalanath Samarakoon:** Professor
- **Prof. Manjula Sandirigama:** Associate Professor
- **Prof. Roshan G. Ragel:** Professor
- **Dr. Damayanthi Herath:** Senior Lecturer
- **Dr. Isuru Nawinne:** Senior Lecturer
- **Dr. Sampath Deegalla:** Senior Lecturer
- **Dr. Suneth Namal Karunarathna:** Senior Lecturer
- **Dr. Swarnalatha Radhakrishnan:** Senior Lecturer
- **Dr. Upul Jayasinghe:** Senior Lecturer
- **Mr. Biswajith Dissanayake:** Lecturer (Probationary)
- **Mrs. Mathiyalagan Mathusha:** Lecturer (Probationary)
- **Mr. Thilina Gunarathne:** Lecturer (Probationary)
- **Ms. Yasodha Vimukthi:** Lecturer (Probationary)

### 1.2 Student Batches
*Source: `https://people.ce.pdn.ac.lk/` and `https://projects.ce.pdn.ac.lk/`*
- Current active batches: **E24, E23, E22, E21, E20**
- Graduated batches: **E19, E18, E17, E16, E15 down to E96**

### 1.3 Recent Competitions & Victories
*Source: `https://www.ce.pdn.ac.lk/` (News & Events section, crawled 2026-09-30)*
- **Team OrthoPAR:** Wins Agentic AI Challenge at IDEALIZE 2026 (2026-09-29)
  - *URL:* `https://www.ce.pdn.ac.lk/news/2026-09-29-IDEALIZE-2026.html`
- **PeraCom Team:** Secures Second Runner-Up at OctWave 3.0 (2026-09-28)
  - *URL:* `https://www.ce.pdn.ac.lk/news/2026-09-28-OctWave-3.0-econd-Runner-Up.html`
- **PeraCom Teams:** Shine at SLIIT CODEFEST 2026 (2026-09-25)
  - *URL:* `https://www.ce.pdn.ac.lk/news/2026-09-25-SLIIT-CODEFEST-2026.html`
- **Team Smart IV:** Secures 1st Runner-Up at NetX IoT Challenge 2026 (2026-09-15)
  - *URL:* `https://www.ce.pdn.ac.lk/news/2026-09-15-NetX-2026.html`
- **Nenathambara Line Quest 1.0:** Line-Following Robot Competition (2025-10-28)
- **ACES Coders V11.0:** Annual Competitive Programming Contest (2025-10-28)

### 1.4 Student & Department Projects
*Source: `https://projects.ce.pdn.ac.lk/` (Crawled 2026-09-30)*
- **Course-Specific Projects (CO2060 Software Systems Design Project):**
  - School Van Management System (E22, 2026-09-27; Supervisor: Faculty Advisor Pending Record)
  - wedaklk (E23, 2026-09-27)
  - Blood Banking Management System (E23, 2026-09-27)
  - PeraWave (E23, 2026-09-27)
  - TransitPro (E23, 2026-09-27)
  - Hotel Management System (E23, 2026-09-27)
  - NagroMS (E22, 2026-09-26)
  - travel plan assistant (E22, 2026-09-26)
- **Undergraduate Research & Capstone Projects:**
  - Neuromorphic NoC Architecture for SNNs (4YP, E17; Supervisor: Faculty Advisor Pending Record)
  - Smart Waste Management System (3YP, E19; Supervisor: Faculty Advisor Pending Record)
  - Food Recommendation System Using Machine Learning for Diabetic Patients (4YP, E16)
  - RV32IM Pipeline Implementation Group 1 (CO502, E16)
- **Flagship Department Initiatives:**
  - Pera Swarm (Verified Leads: Dr. Isuru Nawinne & Prof. Roshan Ragel, per `projects.ce.pdn.ac.lk/pera-swarm/`)
  - Pera Ride
  - PeraMorphIQ
  - Smart Greenhouse Automation (Supervisor: Faculty Advisor Pending Record)

### 1.5 Undergraduate Curriculum (Revision 2022 / Effective from E22)
*Source: `https://www.ce.pdn.ac.lk/courses/undergraduate/rev-2022/`*
- **Semester 2:** CO1020 (Computer Systems Programming - 5C), CO1030 (Data Structures & Algorithms I - 2C), CO2010 (Digital Circuits Design - 4C), EE1810, EM1030, EM1050.
- **Semester 3:** CO2020 (Computer Networking - 3C), CO2030 (Data Structures & Algorithms II - 3C), CO2040 (Software Design and Development - 2C), CO2060 (Software Systems Design Project - 2C), EM2020, EM2060.
- **Semester 4:** CO2050 (Database Systems - 2C), CO2070 (Computer Architecture - 4C), CO2080 (Network Design Principles - 3C), EE2820, EM2010.
- **Semester 5:** CO3010 (Embedded Systems - 4C), CO3040 (Cloud Computing Systems - 3C), CO3060 (Computer Systems Design Project - 6C), EF1020.
- **Semester 6:** CO3020 (Operating Systems - 3C), CO3030 (Computer Systems Security - 2C).

### 1.6 Official Contact Information & Location
*Source: `https://www.ce.pdn.ac.lk/`*
- Department of Computer Engineering, Faculty of Engineering, University of Peradeniya, Peradeniya, 20400 Sri Lanka
- Email: `headce@eng.pdn.ac.lk`
- Telephone: `+94 81 2393470`, `+94 81 2393914`

---

## 2. Items Requiring Authentic Content from the Department

To comply with Data Integrity Rules (never invent details, quotes, awards, or statistics for real entities), the following items are configured as **clearly marked placeholders** with `dataStatus: "placeholder"` and amber visual badges:

1. **Hero Persona Spotlight:**
   - *Status:* Placeholder.
   - *Need:* High-resolution portrait and consented quote from a designated student or faculty researcher.
2. **Alumni Hub Stories & Startups:**
   - *Status:* Placeholders ("Sample Alumnus A", "Sample Alumnus B").
   - *Need:* Real alumni profiles, startup venture names, founders, and career journey quotes.
3. **"By the Numbers" Quantitative Statistics:**
   - *Status:* Placeholders for values not explicitly published on the live site (e.g., exact total graduates since 1985, exact active research grant funding).
   - *Need:* Official statistics verified by Department Administration.
4. **Official Crest Vector Asset:**
   - *Status:* Placeholder slot.
   - *Need:* SVG or high-resolution PNG of the official University of Peradeniya crest with brand usage guidelines.
5. **Advanced Curriculum Details for Semesters 7 & 8:**
   - *Status:* Incomplete on live site.
   - *Need:* Official course catalog for Technical Electives in final year.

---

## 3. Items Removed from Visual UI per User Condition 1

To maintain absolute data integrity, all factual items on the homepage that could not be explicitly sourced from the live crawl or official documents were removed:

1. **"100% Graduate Employment" Metric:**
   - *Reason for Removal:* While mentioned casually in old meeting suggestions, no official published institutional census or audit link exists in current records. Removed from numeric stat displays.
2. **"350+ Undergraduates" Metric:**
   - *Reason for Removal:* Current enrolled student census was not explicitly published on the live site. Removed from numeric displays.
3. **"4 Active Labs" Quantitative Count:**
   - *Reason for Removal:* Replaced with factual core curricula tracks (Embedded Hardware, Network Engineering, Software Systems) rather than an unsubstantiated count.
4. **"25+ Years of Leadership" Slogan:**
   - *Reason for Removal:* Exact founding year is not explicitly verified in the crawl logs. Replaced with plain factual statement of what the department is and does.
5. **Hero Persona Spotlight Card:**
   - *Reason for Removal:* Contained mock placeholder text and artificial badges. Replaced with an authentic `ImageSlot` illustrative hardware architecture diagram.
6. **Date Standard Enforcement:**
   - All competition victory dates are verified from crawl news URLs and rendered strictly in `DD.MM.YYYY` (`29.09.2026`, `28.09.2026`, `25.09.2026`, `15.09.2026`).
7. **Developer Debug Overlay Safeguard:**
   - All `DataStatusBadge` components are hidden by default from end users and accessible only via `?debug=1` or the footer debug switch.
   - Enforced by `npm run check:placeholders` in build workflows.

