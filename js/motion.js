"use strict";
/* תנועה באתר (css/motion.css): מילות הכותרת עולות אחת אחרי השנייה, גלים וסירה בתחתית הפתיחה,
   וכל חלק נכנס פעם אחת כשמגיעים אליו. משותף לעברית ולאנגלית. בלי הקובץ הזה האתר נראה ועובד כרגיל. */
(function () {
  document.documentElement.classList.add("motion");
  const WAVE = "M0 40 C 150 10 300 70 450 40 S 750 10 900 40 S 1200 70 1350 40 S 1650 10 1800 40 V100 H0 Z";
  const hero = document.querySelector(".hero");
  if (hero) {
    const title = hero.querySelector(".hero__title");
    if (title && !title.querySelector(".kin")) {
      title.innerHTML = title.textContent.trim().split(/\s+/).map((w) => `<span class="kin"><span>${w}</span></span>`).join(" ");
    }
    const sea = document.createElement("div");
    sea.className = "hero__sea";
    sea.setAttribute("aria-hidden", "true");
    sea.innerHTML = ["far", "mid", "near"].map((k) =>
      `<svg class="hero__wave hero__wave--${k}" viewBox="0 0 1800 100" preserveAspectRatio="none"><path d="${WAVE}"/></svg>`).join("") +
      '<span class="hero__boat">⛵</span>';
    hero.appendChild(sea);
  }
  // once the words are in, the mask is lifted, so that it does not cut the title's shadow
  setTimeout(() => document.querySelectorAll(".kin").forEach((k) => k.classList.add("kin--done")), 2200);
  function watch() {
    const targets = document.querySelectorAll(".about__inner, .chapters__head, .chapter-card");
    targets.forEach((t) => t.setAttribute("data-reveal", ""));
    if (!("IntersectionObserver" in window)) { targets.forEach((t) => t.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    targets.forEach((t) => io.observe(t));
  }
  // the chapter cards are built by js/app.js, which is loaded before this file
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(watch, 0));
  else setTimeout(watch, 0);
})();
