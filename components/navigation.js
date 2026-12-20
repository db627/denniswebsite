import { Letters, Sun } from "./motion";
import { useEffect, useState } from "react";

import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";

const sections = [
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["about", "About"],
];

export default function Navigation({ home = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(home ? "hero" : "");
  const base = home ? "" : "/";

  useEffect(() => {
    if (!home) return;
    const targets = [
      ...sections.map(([id]) => document.getElementById(id)),
      document.getElementById("contact"),
    ];
    const byline = document.querySelector(".byline");
    const header = document.querySelector(".site-header");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function onScroll() {
      setScrolled(
        reduced.matches
          ? window.scrollY > 20
          : byline.getBoundingClientRect().top <= header.offsetHeight + 32,
      );
      const current = targets.findLast(
        (el) => el.getBoundingClientRect().top <= innerHeight * 0.35,
      );
      const atBottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(atBottom && location.hash === "#contact" ? "contact" : current?.id || "hero");
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [home]);

  return (
    <header
      className={home && !scrolled && !open ? "site-header clear" : "site-header"}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          document.getElementById("menu-trigger").focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap header-inner">
        <a
          className="logo"
          href={base + "#hero"}
          aria-label="Dennis Boguslavskiy home"
          onClick={() => setOpen(false)}
        >
          <span className="initials" aria-hidden="true">
            <i>D</i>
            <b>B</b>
          </span>
          <Sun />
        </a>
        <button
          id="menu-trigger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav id="menu" aria-label="Main" className={open ? "is-open" : ""}>
          {sections.map(([id, label]) => (
            <a
              key={id}
              aria-label={label}
              href={base + "#" + id}
              onClick={() => setOpen(false)}
              aria-current={active === id ? "location" : undefined}
            >
              <Letters>{label}</Letters>
            </a>
          ))}
        </nav>
        <a className="contact-link" href={base + "#contact"} onClick={() => setOpen(false)}>
          Get in touch <FiArrowUpRight />
        </a>
      </div>
    </header>
  );
}
