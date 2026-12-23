import { useRouterState } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

/** Progressive enhancement: content stays visible without JavaScript. */
export function SiteMotion() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup = () => {};

    const setup = () => {
      cleanup();
      if (preference.matches) return;

      const targets = new Set<HTMLElement>();
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("motion-reveal");
          observer.unobserve(entry.target);
        }
      }, { threshold: 0.12 });
      let layers = document.querySelectorAll<HTMLElement>("[data-parallax]");
      const discover = () => {
        document.querySelectorAll<HTMLElement>(
          "main h1, main h2, main blockquote, main ol > li, main dl > div, main [data-motion-tile]",
        ).forEach((target) => {
          if (targets.has(target)) return;
          targets.add(target);
          observer.observe(target);
        });
        layers = document.querySelectorAll<HTMLElement>("[data-parallax]");
      };
      discover();
      const main = document.querySelector("main");
      const mutationObserver = new MutationObserver(discover);
      if (main) mutationObserver.observe(main, { childList: true, subtree: true });
      let frame = 0;
      const update = () => {
        frame = 0;
        const maximum = document.documentElement.scrollHeight - window.innerHeight;
        if (progress.current) {
          progress.current.style.transform = `scaleX(${maximum > 0 ? Math.min(1, Math.max(0, window.scrollY / maximum)) : 0})`;
        }
        layers.forEach((layer) => {
          const bounds = layer.parentElement?.getBoundingClientRect();
          if (!bounds || bounds.bottom < 0 || bounds.top > window.innerHeight) return;
          const distance = Math.max(-70, Math.min(70, -bounds.top * 0.12));
          layer.style.setProperty("--parallax-y", `${distance}px`);
        });
      };
      const schedule = () => {
        if (!frame) frame = window.requestAnimationFrame(update);
      };
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      const resizeObserver = new ResizeObserver(schedule);
      resizeObserver.observe(document.body);
      schedule();

      cleanup = () => {
        observer.disconnect();
        mutationObserver.disconnect();
        resizeObserver.disconnect();
        window.cancelAnimationFrame(frame);
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        targets.forEach((target) => target.classList.remove("motion-reveal"));
        layers.forEach((layer) => layer.style.removeProperty("--parallax-y"));
        if (progress.current) progress.current.style.transform = "scaleX(0)";
      };
    };

    setup();
    preference.addEventListener("change", setup);
    return () => {
      cleanup();
      preference.removeEventListener("change", setup);
    };
  }, [pathname]);

  return <div ref={progress} data-testid="reading-progress" aria-hidden="true" className="reading-progress" />;
}