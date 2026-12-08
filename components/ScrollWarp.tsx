"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ScrollWarp() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const aurora = document.querySelector<HTMLElement>(".aurora");
    let warps: HTMLElement[] = [];
    let tops: number[] = [];
    const measure = () => {
      warps.forEach((el) => { el.style.transform = ""; });
      warps = Array.from(document.querySelectorAll<HTMLElement>("[data-warp]"));
      warps.forEach((el) => { el.style.transform = ""; });
      tops = warps.map((el) => el.getBoundingClientRect().top + window.scrollY);
    };
    measure();
    const late = window.setTimeout(measure, 400);
    const resize = new ResizeObserver(measure);
    resize.observe(document.body);

    let last = window.scrollY, v = 0, frame = 0, wasMoving = false;
    const tick = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const dy = y - last;
      // Route changes and back/forward jump the scroll position; only real scrolling should stretch.
      v = Math.abs(dy) > vh * 0.5 ? 0 : v + (dy - v) * 0.12;
      last = y;
      const max = document.documentElement.scrollHeight - vh;
      aurora?.style.setProperty("--p", (max > 0 ? y / max : 0).toFixed(4));
      const s = Math.max(-1, Math.min(1, v / 40));
      const moving = Math.abs(s) > 0.003;
      if (moving || wasMoving) {
        warps.forEach((el, i) => {
          const top = tops[i] - y;
          const t = Math.max(0, Math.min(1, (top - vh * 0.4) / (vh * 0.6)));
          const a = moving && top < vh * 1.15 ? t * t * s : 0;
          el.style.transform = a
            ? `perspective(1200px) rotateX(${(-a * 24).toFixed(2)}deg) scale(${(1 - Math.abs(a) * 0.06).toFixed(4)}, ${(1 + a * 0.5).toFixed(4)})`
            : "";
        });
      }
      wasMoving = moving;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      window.clearTimeout(late);
      resize.disconnect();
      cancelAnimationFrame(frame);
      warps.forEach((el) => { el.style.transform = ""; });
    };
  }, [pathname]);

  return null;
}
