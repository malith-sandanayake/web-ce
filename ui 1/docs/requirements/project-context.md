# Project Context: CE Department Website Redesign

## 1. Project overview and goals
The Department of Computer Engineering (CE) at the University of Peradeniya is redesigning its website to transition from a basic, static site into a dynamic, engaging digital platform. The primary goal is to build an elegant, modern, best-in-class department website that authentically showcases the department's academic rigor, research culture, identity, and achievements, serving as an active digital hub rather than a static repository.

## 2. Stakeholders and target users
- **Current Undergraduates & 1st-Year Students**: Primary consumers of course details, materials, schedules, and student information.
- **Alumni**: For networking, engagement, and showcasing industry achievements.
- **Prospective Students (Inferred)**: To understand the degree program, specializations, and departmental strengths.
- **Staff**: For managing content, news, events, and research group profiles.
- **Industry & Well-wishers**: Seeking collaborative projects, hiring opportunities, and general updates.
- **Researchers (Inferred)**: Looking into research groups, publications, and lab facilities.

## 3. HOD's requirements, recommendations and expectations (highest priority)
- **Dynamic & Live Experience**: Move away from a strictly static site to an active, continuously updated platform.
- **Identity & Visuals**: Shift away from generic static pictures to high-quality visual media that authentically represent academic rigor, research culture, and department identity.
- **Information Architecture**: Significantly restructure navigation to enhance accessibility, responsiveness, and overall user experience.
- **New/Prominent Content Sections**:
  - *Alumni Hub*: Dedicated section for engagement and networking.
  - *Alumni Achievements*: Highlight professional, entrepreneurial, and academic milestones.
  - *Student Competitions*: Feature and celebrate hackathons, robotics, and coding contest victories.
  - *Project Highlights*: Curated showcase of undergraduate and postgraduate research projects.
  - *Weekly Articles*: A structured stream of updates on student and faculty projects.
- **Technical Mandates**:
  - *Recommendation System*: Intelligent engine specifically for the Projects section to suggest relevant initiatives.
  - *Admin Panel / CMS*: Intuitive, secure administrative system for authorized staff and students to update content easily.
  - *Project Thumbnail Management*: Dedicated system to upload, format, and display project visuals.

## 4. Requirements carried over from earlier documents, and which were dropped or changed, with reasons
- **Kept**:
  - *Course Details*: Ranked as the most important feature in surveys. Retained need for detailed modules, ILOs, past papers, reference materials, and graphical course representations.
  - *Performance/Mobile optimization*: Retained to address specific survey complaints about slow loading and poor mobile experience.
  - *Research Groups & Facilities*: Highlight achievements, journal ranks, and physical/virtual lab resources.
  - *Interactive Map (Floor plan)*: Kept as a useful addition for locating staff rooms and labs.
- **Changed**:
  - *Content Management Approach*: Earlier suggestions proposed relying purely on GitHub Pages. **Change**: The HOD explicitly mandates a dedicated Admin Panel/CMS and a Project Thumbnail Management system.
  - *Project Scope*: Earlier feedback stated course-specific projects aren't important for external visitors. **Change**: HOD resolved this by prioritizing "undergraduate and postgraduate research projects" via a dedicated Project Highlights section and Recommendation System.
- **Dropped**:
  - *Design Constraints*: Earlier notes suggested strict adherence to the "Arial" font and relying heavily on Faculty colors. **Dropped**: Given the HOD's mandate for an "authentic", "best-in-class", "dynamic" identity, these strict legacy styling constraints are dropped in favor of achieving a modern look and feel.

## 5. Conflicts, ambiguities and open questions
- **CMS vs. Legacy Architecture**: Earlier notes propose an API Gateway with SSO/LDAP alongside GitHub Pages hosting. The HOD mandates an "Admin Panel / CMS". *Open Question*: Should this be implemented as a Headless CMS integrated with a static site generator (to maintain GitHub pages deployment) or as a full dynamic backend?
- **Content Ownership**: Who will be responsible for consistently producing the mandated "Weekly Articles"? Earlier notes mention assigning staff and an "ACES Editor" for events, but a sustainable operational model needs confirmation for weekly content.
- **Legacy Systems Integration**: Should timetables and exam schedules be embedded as Google Sheets (as suggested in older notes for simplicity), or natively built into the new CMS?

## 6. Functional requirements
- **Must Have**:
  - Admin Panel / CMS with secure access control.
  - Dedicated Project Thumbnail Management system.
  - Comprehensive course information repository (modules, objectives, ILOs, past papers, syllabus).
  - Sections for Alumni (Hub & Achievements), Student Competitions, News, and Weekly Articles.
  - HTTPS configuration and "www" redirection.
- **Should Have**:
  - Intelligent Recommendation System for projects.
  - Interactive map (2D or 3D) of the department (staff rooms, labs, emergency plans).
  - Staff directory with attractive visual biographies.
  - Research Groups directory with active maintainers and publication highlights.
- **Could Have**:
  - Student technical blog.
  - Online library/links for PDF textbooks.
  - Integration with a Publications API (noted as an ongoing project).
  - Donation option (if legally permissible).

## 7. Non-functional requirements
- **Performance**: High priority. Must resolve legacy issues with slow-loading elements (like the top image carousel) and ensure fast page loads.
- **Mobile Responsiveness**: Must be heavily optimized for mobile devices (a major complaint in legacy surveys).
- **Accessibility**: Explicitly mandated by the HOD for the new navigation structure.
- **Maintainability**: The CMS and Thumbnail Manager must be extremely intuitive to ensure non-technical staff and students can update content without complex instructions.
- **SEO (Inferred)**: Essential for a best-in-class university department to ensure programs, research, and project highlights are highly discoverable.

## 8. Content inventory and information architecture implied by the documents
- **Home/Landing**: Dynamic news, weekly articles, top achievements, statistics, high-quality visual media reflecting department values.
- **Academics**: 
  - Undergraduate (Graphical course plans, technical electives, detailed course info).
  - Postgraduate (Up-to-date program information).
- **Research & Projects**:
  - Research Groups (Smart & Intelligent Systems, HPC, Secure Systems, etc.).
  - Project Highlights (Curated research/industry projects powered by a recommendation engine).
- **People**:
  - Staff (Visual bios, contact info, room numbers).
  - Alumni Hub (Network, milestones).
- **Student Life**: Student Competitions, ACES events, technical blog, opportunities.
- **Department**: Vision, facilities/labs, interactive map, contact, FAQ.

## 9. Design principles and tone
- **Tone**: Academic rigor, innovative, dynamic, professional, yet highly engaging.
- **Visuals**: Authentic representation of the culture (active research, lab environments, department life) rather than generic individual headshots or static stock photos.
- **Look and Feel**: Modern, responsive, and clean. Faculty colors should be integrated tastefully to align with the university, but the overall design must transcend legacy layouts. Requires a unified, standard department branding/logo across all subdomains.

## 10. Constraints
- **Tech Stack**: Historically tied to GitHub Pages/Repositories. The new requirements for a CMS, thumbnail manager, and recommendation system necessitate a modernized architecture (e.g., Headless CMS + Frontend framework).
- **Team & Maintenance**: Content generation relies on voluntary staff/student time. The technical systems (CMS) must minimize friction to remain sustainable.
- **Hosting / Organization**: Needs a final decision on whether to host the repository in the current GitHub organization or move to a separate one for stricter content control (as discussed in older tech notes).

## 11. Source map
- **HOD Requirements (`new_req_HOD.pdf`)**: Core objective, dynamic experience, navigation restructure, key sections (Alumni, Competitions, Projects, Weekly Articles), CMS, Recommendation System, Thumbnail Management.
- **Earlier Suggestions / Dr. Rajitha Meeting (`Department Website- Suggestions_old.pdf`)**: Target audiences, HTTPS/www redirects, design preferences (Arial, colors), extensive course information needs, specific Research Group names, interactive map idea, issues with previous image management, API gateway architecture, GitHub pages hosting concept.
- **Survey Responses (`Survey Summary_old.pdf`)**: High priority of course details, complaints about mobile performance and carousel load times, requests for past papers, syllabi, and floor plans.
