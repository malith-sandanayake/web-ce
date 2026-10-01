import re

with open('docs/BENCHMARK.md', 'r') as f:
    content = f.read()

# 1. Add Gaps and Methodology conflicts section at the beginning
gaps_section = """
## Gaps and Source Conflicts
- **Source Conflict (Accessibility)**: The `CS Department Website Benchmark.pdf` reported that NTU, University of Moratuwa CSE, IIT Bombay CSE, and UM FCSIT were inaccessible during data collection. However, `search_result/BENCHMARK.md` successfully includes profiles for NTU and Moratuwa. We have kept these profiles as they appear reliable and we also successfully crawled them in our live audit.
- **Unverified Claim**: The PDF mentions a "Fast feedback hotline" for Cambridge. This is present in the PDF but not prominently listed in `search_result/BENCHMARK.md`. We flag it as an unverified idea requiring further review.
- **Gaps**: IIT Bombay CSE and Universiti Malaya (UM FCSIT) were not fully profiled in the provided search results. We list them as gaps.
"""
content = content.replace("## A. Per-Site Profiles", gaps_section + "\n## A. Per-Site Profiles")

# 2. Modify Prioritized Ideas to tie to HOD requirements
# Let's replace the Quick Wins section
replacements = {
    '1. **Add "Latest News" feed to homepage**': '1. **Add "Latest News" feed to homepage** *(Ties to HOD Requirement: Dynamic & Live Experience, Weekly Articles)*',
    '2. **Create "By the Numbers" stat bar**': '2. **Create "By the Numbers" stat bar** *(Ties to HOD Requirement: Identity & Visuals)*',
    '3. **Add upcoming events section**': '3. **Add upcoming events section** *(Ties to HOD Requirement: Dynamic & Live Experience)*',
    '4. **Create dedicated "Achievements" page**': '4. **Create dedicated "Achievements" page** *(Ties to HOD Requirement: Student Competitions)*',
    '5. **Add category tags to news**': '5. **Add category tags to news** *(Ties to HOD Requirement: Information Architecture)*',
    '6. **Add "In the Media" section**': '6. **Add "In the Media" section** *(Ties to HOD Requirement: Identity & Visuals)*',
    '7. **Create faculty directory page**': '7. **Create faculty directory page** *(Ties to HOD Requirement: Information Architecture)*',
    '8. **Add industry partner logos**': '8. **Add industry partner logos** *(Ties to HOD Requirement: Alumni Achievements / Industry Engagement)*',
    '9. **Create student spotlight section**': '9. **Create student spotlight section** *(Ties to HOD Requirement: Weekly Articles / Identity)*',
    '10. **Add clear CTAs for key audiences**': '10. **Add clear CTAs for key audiences** *(Ties to HOD Requirement: Information Architecture)*',
    '11. **Create interactive department timeline**': '11. **Create interactive department timeline** *(Ties to HOD Requirement: Identity & Visuals)*',
    '12. **Launch department newsletter**': '12. **Launch department newsletter** *(Ties to HOD Requirement: Weekly Articles)*',
    '13. **Create research groups page**': '13. **Create research groups page** *(Ties to HOD Requirement: Project Highlights)*',
    '14. **Add PhD thesis awards page**': '14. **Add PhD thesis awards page** *(Ties to HOD Requirement: Student Competitions/Achievements)*',
    '15. **Create video series**': '15. **Create video series** *(Ties to HOD Requirement: Identity & Visuals)*',
    '16. **Add accreditation badges**': '16. **Add accreditation badges** *(Ties to HOD Requirement: Identity & Visuals)*',
    '17. **Create outreach program page**': '17. **Create outreach program page** *(Ties to HOD Requirement: Alumni Hub)*',
    '18. **Redesign homepage with audience segmentation cards**': '18. **Redesign homepage with audience segmentation cards** *(Ties to HOD Requirement: Information Architecture)*',
    '19. **Create "Stories & Voices" section**': '19. **Create "Stories & Voices" section** *(Ties to HOD Requirement: Weekly Articles / Visuals)*',
    '20. **Build comprehensive event calendar**': '20. **Build comprehensive event calendar** *(Ties to HOD Requirement: Dynamic & Live Experience)*'
}

for old, new in replacements.items():
    content = content.replace(old, new)

with open('docs/BENCHMARK.md', 'w') as f:
    f.write(content)

