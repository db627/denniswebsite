import { useEffect, useRef } from "react";

// Keep the entire text accessible while the individual glyphs move.
export function Letters({ children }) {
  return (
    <span aria-hidden="true" className="letters">
      {Array.from(children).map((letter, index) => (
        <span key={index} style={{ "--i": index }}>
          {letter === " " ? "\u00a0" : letter}
        </span>
      ))}
    </span>
  );
}

export function Heading({ children, id }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.classList.add("in-view");
        else if (entry.boundingClientRect.top > 0) entry.target.classList.remove("in-view");
      }
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <h2 id={id} ref={ref} aria-label={children} className="kinetic">
      <Letters>{children + "."}</Letters>
    </h2>
  );
}

const skills = ["Java", "Python", "Angular", "Spring Boot", "SQL", "React", "JavaScript", "Flask"];

export function Skills() {
  return (
    <div className="skills" aria-label="Technical skills" role="group">
      <div className="skills-track">
        {skills.map((skill) => (
          <span key={skill}>
            {skill}
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <path
                d="M16 0v32M0 16h32M5 5l22 22M5 27 27 5"
                stroke="currentColor"
                strokeWidth="4"
              />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
