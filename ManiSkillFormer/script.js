const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (reducedMotion.matches)
  document.querySelectorAll("video").forEach((video) => {
    video.autoplay = false;
    video.pause();
  });

// Start each visible excerpt once; native controls allow pausing and seeking.
const started = new WeakSet();
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting && !reducedMotion.matches && !started.has(target)) {
        started.add(target);
        target.play().catch(() => {});
      } else if (!isIntersecting) target.pause();
    });
  },
  { threshold: 0.35 }
);
document.querySelectorAll(".demo-video").forEach((video) => observer.observe(video));

document.querySelector("#copy-citation").addEventListener("click", async () => {
  const citation = document.querySelector("#bibtex");
  const status = document.querySelector("#copy-status");
  try {
    await navigator.clipboard.writeText(citation.textContent);
    status.textContent = "Citation copied.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citation);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = "Citation selected. Press Ctrl+C (or Command+C) to copy.";
  }
});
