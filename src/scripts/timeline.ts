import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initTimeline(): void {
  const timeline = document.querySelector<HTMLElement>("[data-timeline]");
  if (!timeline) return;

  const fill = timeline.querySelector<HTMLElement>("[data-timeline-fill]");
  const items = [
    ...timeline.querySelectorAll<HTMLElement>("[data-timeline-item]"),
  ];
  if (items.length === 0) return;

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    if (fill) {
      gsap.fromTo(
        fill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timeline,
            start: "top 75%",
            end: "bottom 65%",
            scrub: 0.4,
          },
        },
      );
    }

    items.forEach((item) => {
      gsap.from(item, {
        y: 18,
        opacity: 0,
        duration: 0.55,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: item,
          start: "top 86%",
          once: true,
          onEnter: () => item.classList.add("is-active"),
        },
      });
    });
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    items.forEach((item) => item.classList.add("is-active"));
  });
}
