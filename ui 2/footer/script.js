const PERACOM_SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/peracom__/",
  tiktok: "https://www.tiktok.com/@peracom__?_t=ZS-8vF9rsdQG4l&_r=1",
  linkedin: "https://www.linkedin.com/school/university-of-peradeniya/",
  facebook: "https://www.facebook.com/search/top?q=PeraCom",
  youtube: "https://www.youtube.com/channel/UCK3iLe5Mt5eEHTlviEfZVkg",
};

document.addEventListener("DOMContentLoaded", () => {
  // Keep copyright year up to date
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Inject PeraCom social media links into the footer
  Object.entries(PERACOM_SOCIAL_LINKS).forEach(([platform, url]) => {
    const anchor = document.querySelector(`.social-follow__anchor[data-social="${platform}"]`);
    if (anchor && url) {
      anchor.setAttribute("href", url);
    }
  });

  // Ensure external footer links open safely in a new tab
  const footerLinks = document.querySelectorAll(".site-footer a[href^='http']");
  footerLinks.forEach((link) => {
    if (!link.getAttribute("target")) {
      link.setAttribute("target", "_blank");
    }
    const existingRel = link.getAttribute("rel") || "";
    const relTokens = new Set(existingRel.split(/\s+/).filter(Boolean));
    relTokens.add("noopener");
    relTokens.add("noreferrer");
    link.setAttribute("rel", Array.from(relTokens).join(" "));
  });
});
