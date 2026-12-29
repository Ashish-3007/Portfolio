// Sections appear when they reach the middle of the screen and fade when they leave it.
const watcher = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      target.classList.toggle("in", isIntersecting);
      target.classList.toggle("past", !isIntersecting && boundingClientRect.top < 0);
    }
  },
  { rootMargin: "-30% 0px -30% 0px" }
);
document.querySelectorAll(".scene").forEach((scene) => watcher.observe(scene));

// Arrows for the sideways row of projects.
const track = document.querySelector(".track");
if (track) {
  const [prev, next] = document.querySelectorAll(".arrows button");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const stops = () => [...track.children].map((card) => card.offsetLeft);
  const go = (left) => left !== undefined && track.scrollTo({ left, behavior: calm.matches ? "auto" : "smooth" });
  const update = () => {
    prev.disabled = track.scrollLeft < 4;
    next.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 4;
  };
  prev.addEventListener("click", () => go(stops().filter((x) => x < track.scrollLeft - 4).pop()));
  next.addEventListener("click", () => go(stops().find((x) => x > track.scrollLeft + 4)));
  track.addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
}
