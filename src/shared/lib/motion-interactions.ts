import { animate, hover, press } from "motion";

const SPRING_SNAPPY = { type: "spring" as const, stiffness: 500, damping: 28 };
const SPRING_SMOOTH = { type: "spring" as const, stiffness: 360, damping: 26 };

export function initMotionInteractions() {
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (prefersReduced) return;

  // кнопки
  document.querySelectorAll<HTMLElement>("[data-motion-btn]").forEach((el) => {
    if (el.dataset.motionBound === "true") return;
    el.dataset.motionBound = "true";

    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--bx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--by", `${e.clientY - rect.top}px`);
    });

    const arrow = el.querySelector<HTMLElement>("[data-arrow]");

    hover(el, () => {
      el.classList.add("is-hovered");
      if (arrow) {
        animate(arrow, { x: 3, y: -2 }, SPRING_SMOOTH);
      }

      return () => {
        el.classList.remove("is-hovered");
        if (arrow) {
          animate(arrow, { x: 0, y: 0 }, SPRING_SMOOTH);
        }
      };
    });

    press(el, () => {
      animate(el, { scale: 0.96 }, SPRING_SNAPPY);
      return () => {
        animate(el, { scale: 1 }, SPRING_SNAPPY);
      };
    });
  });

  // текстовые ссылки
  document
    .querySelectorAll<HTMLElement>("[data-motion-link]")
    .forEach((link) => {
      if (link.dataset.motionBound === "true") return;
      link.dataset.motionBound = "true";

      const line = document.createElement("span");
      line.className = "motion-underline";
      line.setAttribute("aria-hidden", "true");
      link.appendChild(line);

      const arrow = link.querySelector<HTMLElement>("[data-arrow]");

      hover(link, () => {
        line.style.transformOrigin = "left center";
        animate(line, { scaleX: 1, opacity: 1 }, SPRING_SMOOTH);
        if (arrow) animate(arrow, { x: 2, y: -2 }, SPRING_SMOOTH);

        return () => {
          line.style.transformOrigin = "right center";
          animate(
            line,
            { scaleX: 0, opacity: 0 },
            { duration: 0.22, ease: "easeOut" },
          );
          if (arrow) animate(arrow, { x: 0, y: 0 }, SPRING_SMOOTH);
        };
      });

      press(link, () => {
        animate(link, { scale: 0.97 }, SPRING_SNAPPY);
        return () => animate(link, { scale: 1 }, SPRING_SNAPPY);
      });
    });
}
