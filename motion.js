const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");

if (motion.matches) {
  const progress = document.querySelector(".reading-progress");
  let scheduled = false;

  function updateProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const fraction = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    progress.style.transform = `scaleX(${fraction})`;
    scheduled = false;
  }

  function scheduleProgress() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateProgress);
    }
  }

  window.addEventListener("scroll", scheduleProgress, { passive: true });
  window.addEventListener("resize", scheduleProgress);
  updateProgress();

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= 0.16) {
          entry.target.classList.add("reveal");
        } else if (!entry.isIntersecting) {
          entry.target.classList.remove("reveal");
        }
      }
    }, { threshold: [0, 0.16] });

    document.querySelectorAll("main section:not(.hero) h2, .steps article, .team-names").forEach(
      (element) => observer.observe(element)
    );
  }
}
