# Site Audit: www.ce.pdn.ac.lk

This audit was conducted by crawling the current website (`https://www.ce.pdn.ac.lk/`) and its associated subdomains. It evaluates the site against modern web standards and the requirements outlined in `PROJECT_CONTEXT.md`.

## 1. Full sitemap and page inventory
The current site architecture is heavily fragmented across three main subdomains:

**Main Site (`www.ce.pdn.ac.lk`)**
- **Home**: News, Events, Useful Links
- **Study / Academics**:
  - Undergraduate Courses (rev-2013 / Effective till E21)
  - Undergraduate Courses (rev-2022 / Effective from E22)
  - Postgraduate Courses
- **Research**: Research Groups, Publications
- **About Us**: Overview, Vision and Mission, History, Contact Us, Vacancies, Opportunities, Peracom Seminars
- **Intranet**

**Projects Subdomain (`projects.ce.pdn.ac.lk`)**
- **Home**: Project Search, Recent Projects, Course-Specific Projects (CO2060, CO225, etc.), Cyber-Physical Systems
- **Pages**: About, Documentation, Contact

**People Subdomain (`people.ce.pdn.ac.lk`)**
- **Staff**: Academic, Temporary Academic, Academic Support, Past Heads, Past Academic
- **Students**: Batches (E24 down to E19), Postgraduate
- **Alumni**: Batches (E19 down to E96)

## 2. Current information architecture and navigation problems
- **Subdomain Fragmentation**: The navigation completely breaks when moving between `www`, `projects`, and `people`. A user clicking "People" on the main site is taken to a different subdomain with a completely different top navigation bar, creating a disjointed user experience.
- **Inconsistent Terminology**: The main navigation uses the label "Study", but breadcrumbs and footer links refer to the same section as "Academics" (e.g., on `https://www.ce.pdn.ac.lk/courses/undergraduate/rev-2022/`).
- **Internal Jargon Exposed**: Navigation labels like "Effective till E21" or "E22 Batch" expose internal university jargon to prospective students or external visitors who do not know what "E22" means.
- **Deep Nesting & Duplication**: The HTML structure reveals that navigation links are duplicated (likely once for desktop, once for mobile menus), which clutters the DOM.

## 3. Visual design and UX issues (layout, typography, consistency, hierarchy)
- **Inconsistent Layouts**: Because the site relies on fragmented subdomains built with static site generators, the footer and header structures differ. For example, the `projects` and `people` footers include raw "Last Build: DD-MM-YYYY" stamps, which feels unpolished.
- **Text-Heavy Lists**: Pages like the Academic Staff directory (`https://people.ce.pdn.ac.lk/staff/academic/`) and Projects Home (`https://projects.ce.pdn.ac.lk/`) are dominated by massive lists of text links rather than visually appealing cards or grid layouts. 
- **Heading Hierarchy**: The markup shows erratic use of headers (e.g., jumping straight to `#####` tags for project titles and news items), indicating that structural semantics are being used for visual styling rather than document outline.

## 4. Mobile responsiveness and accessibility issues
- **Hidden Mobile Navigation**: The duplication of the navigation menu in the HTML suggests the use of `display: none` toggles for mobile vs. desktop navigation. This can cause screen readers to read the navigation menu twice, severely impacting accessibility.
- **Scroll Fatigue**: The reliance on massive vertical lists (especially on the Alumni and Projects pages) forces extreme scrolling on mobile devices, confirming survey complaints about mobile optimization.

## 5. Performance and technical issues (page weight, broken links, outdated tech, SEO basics)
- **Outdated Tech Stack**: The presence of "Last Build" text confirms the site is still running on a Static Site Generator tied to GitHub pages, which conflicts directly with the HOD's requirement for a dynamic CMS.
- **Broken / Conflicting Links**: On the Research page (`https://www.ce.pdn.ac.lk/research`), there are conflicting links. "Computational Biology Research Group" appears twice—once pointing to `/research/computational-biology/` and again under "Other Research Groups" pointing to `/research/old/computational-biology/`.
- **Mislabeled Links**: Also on the Research page, the text "Complex Reactive Systems" is used twice—one links correctly, but the second one links to `/research/wearable-computing/`.
- **Poor SEO Meta Tags**: The Open Graph (OG) Description for specific pages like the New Undergraduate Curriculum is simply "Department of Computer Engineering". It fails to describe the actual page content, hurting search discoverability.

## 6. Content problems (outdated, missing, duplicated)
- **Bare-bones Alumni Section**: The Alumni page (`https://people.ce.pdn.ac.lk/alumni/`) is literally just a list of batch links from E19 back to E96. There is no content, networking, or achievements.
- **Stale Content**: Links to `/old/` directories indicate content rotation is handled poorly by manually renaming folders rather than using a CMS archive function.

## 7. What works well and should be kept
- **Data Completeness**: The sheer volume of data is excellent. The exhaustive lists of past projects, comprehensive staff profiles, and detailed batch directories provide a strong foundation.
- **Project Categorization**: Organizing projects by course module (e.g., CO2060, CO326) and domain (Cyber-Physical Systems) makes logical sense for internal academic tracking.
- **URL Routing**: The clean URL structure for individual entities (e.g., `/staff/academic/roshan-ragel/`) is SEO-friendly and should be preserved in the redesign.

## 8. Gaps compared with the HOD's requirements in PROJECT_CONTEXT.md
- **Lack of CMS**: The site is undeniably static. There is no Admin Panel or CMS, making updates highly technical and restricted to developers.
- **No Recommendation System**: The Projects site statically lists all projects. There is no intelligent recommendation engine.
- **Missing "Project Highlights"**: Projects are listed generically by course or recency. There is no curated "Highlights" section showcasing the best research.
- **Missing "Student Competitions"**: There is no dedicated section for hackathons or robotics competitions; they are buried in generic news feeds.
- **Missing "Weekly Articles"**: The site only has generic News and Events; it lacks the requested structured stream of articles.
- **Alumni Hub Missing**: The current Alumni section completely fails the HOD's requirement for an engagement hub highlighting professional and entrepreneurial milestones.
- **Project Thumbnails**: The text-heavy project listings indicate a lack of a dedicated project thumbnail management system.

## 9. Re-audit verification
The live site (https://www.ce.pdn.ac.lk/) and sample inner pages were re-checked on 2026-09-30. No new, removed, or updated content was found compared to the initial crawl. The findings in this audit remain current and accurate.
