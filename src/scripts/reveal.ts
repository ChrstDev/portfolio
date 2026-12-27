export function initReveal(): void {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (
    motion.matches ||
    !("IntersectionObserver" in window) ||
    window.location.hash
  )
    return;

  const elements = [...document.querySelectorAll<HTMLElement>(".reveal")];
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) show(target);
      });
    },
    { threshold: 0, rootMargin: "0px 0px -24px 0px" },
  );

  function show(element: Element): void {
    element.classList.remove("is-waiting");
    observer.unobserve(element);
  }
  function showAll(): void {
    elements.forEach(show);
    observer.disconnect();
  }

  elements.forEach((element) => {
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    observer.observe(element);
    element.classList.add("is-waiting");
    element.addEventListener("focusin", () => show(element), { once: true });
  });
  motion.addEventListener("change", (event) => {
    if (event.matches) showAll();
  });
  window.addEventListener("hashchange", showAll, { once: true });
  window.addEventListener("beforeprint", showAll, { once: true });
}
