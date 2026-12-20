import { useEffect } from "react";

const clamp = (v) => Math.max(0, Math.min(1, v));

// Fly the original initials to their matching type in the navigation. Measure
// only on layout changes, using the untransformed letter slots as the source.
export function useMonogram(ref) {
  useEffect(() => {
    const heading = ref.current;
    const hero = heading.closest("#hero");
    const light = hero.querySelector(".film");
    const logo = document.querySelector(".initials");
    const rows = Array.from(heading.children);
    const letters = Array.from(heading.querySelectorAll(".glyph"));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let distance, width, targets, frame, waveFrame;

    function measure() {
      // Leave enough room for the role and links as they scroll up on tall screens.
      const byline = hero.querySelector(".byline").getBoundingClientRect();
      const available = byline.top + window.scrollY - logo.closest("header").offsetHeight;
      distance = Math.min(available - 36, hero.offsetHeight * 0.55);
      width = heading.offsetWidth;
      targets = rows.map((row, i) => {
        const start = row.getBoundingClientRect();
        const end = logo.children[i].getBoundingClientRect();
        return {
          letter: row.firstElementChild,
          dx: end.left - start.left,
          dy: end.top - start.top - window.scrollY,
          scale: end.height / start.height,
        };
      });
      paint();
    }

    function paint() {
      const scroll = window.scrollY;
      const t = reduced.matches ? 0 : clamp(scroll / distance);
      const p = t * t * (3 - 2 * t);
      logo.style.opacity = t === 1 ? 1 : 1 - clamp(t * 6);
      for (const [index, { letter, dx, dy, scale }] of targets.entries()) {
        // The two paths bow out slightly so that the initials don't overlap.
        const arc = Math.sin(p * Math.PI);
        const bend = (index ? 0.175 * arc * arc : -0.05 * arc) * width;
        const x = dx * p + bend;
        const y = dy * p + Math.min(scroll, distance) + (index ? 0 : bend * 0.5);
        letter.style.transform = t
          ? `translate3d(${x}px,${y}px,0) scale(${1 + p * (scale - 1)})`
          : "";
        letter.style.opacity = t === 1 ? 0 : 1;
        letter.parentElement.style.setProperty("--follow", `${y}px`);
      }
      heading.style.setProperty("--exit", t);
    }

    function scroll() {
      cancelAnimationFrame(frame);
      if (window.scrollY > distance && heading.style.getPropertyValue("--exit") === "1") return;
      if (!reduced.matches) frame = requestAnimationFrame(paint);
    }

    function wave(event) {
      if (reduced.matches) return;
      cancelAnimationFrame(waveFrame);
      waveFrame = requestAnimationFrame(() => {
        const radius = width * 0.16;
        const shift = (event.clientX / innerWidth - 0.5) * 7;
        light.style.setProperty("--shift", `${shift}%`);
        const weights = letters.map((letter) => {
          const row = letter.parentElement.getBoundingClientRect();
          const dx = row.left + letter.offsetLeft + letter.offsetWidth / 2 - event.clientX;
          const dy = row.top + row.height / 2 - event.clientY;
          return clamp(1 - Math.hypot(dx, dy) / radius);
        });
        letters.forEach((letter, i) => letter.style.setProperty("--wave", weights[i].toFixed(3)));
      });
    }

    function reset() {
      cancelAnimationFrame(waveFrame);
      letters.forEach((letter) => letter.style.removeProperty("--wave"));
      light.style.removeProperty("--shift");
    }

    const resize = new ResizeObserver(measure);
    resize.observe(hero);
    resize.observe(heading);
    resize.observe(logo);
    measure();
    reduced.addEventListener("change", measure);
    window.addEventListener("scroll", scroll, { passive: true });
    heading.addEventListener("pointermove", wave);
    heading.addEventListener("pointerdown", wave);
    heading.addEventListener("pointerleave", reset);
    heading.addEventListener("pointercancel", reset);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      reset();
      reduced.removeEventListener("change", measure);
      window.removeEventListener("scroll", scroll);
      heading.removeEventListener("pointermove", wave);
      heading.removeEventListener("pointerdown", wave);
      heading.removeEventListener("pointerleave", reset);
      heading.removeEventListener("pointercancel", reset);
    };
  }, [ref]);
}
