import Image from "next/image";
import { useRef, useState } from "react";
import { FiArrowUpRight, FiArrowLeft, FiArrowRight, FiPlus } from "react-icons/fi";

const projects = [
  {
    title: "ByRaph",
    image: "/byraph.webp",
    detail:
      "I built separate views for consignors and staff using role-based access in Firebase. From one dashboard, staff can track items in real time, process payments, review sales analytics, and export records.",
    tags: ["Next.js", "Firebase", "Tailwind CSS"],
    link: "https://byraph.vercel.app",
    action: "Visit ByRaph",
  },
  {
    title: "Urban Heat Islands",
    image: "/heat.webp",
    detail:
      "For the 2025 EY Data Science Challenge, a teammate and I used GeoPandas to map temperature patterns across neighborhoods. We cleaned the location data, engineered features, and tuned a model to identify areas at higher risk of extreme heat.",
    tags: ["Python", "GeoPandas", "scikit-learn"],
  },
  {
    title: "Stock Predictor",
    image: "/markets.webp",
    detail:
      "I used Yahoo Finance to bring market data into Python and scikit-learn to make predictions. This was a way to explore what a model can learn from price history in a constantly changing market.",
    tags: ["Python", "scikit-learn", "Yahoo Finance"],
    link: "https://github.com/db627/machinelearning-stockticker",
    action: "View on GitHub",
  },
  {
    title: "RobinPy",
    detail:
      "I automated the process of following stocks by connecting RobinStocks to Twilio. The script checks moving averages and sends the daily update by SMS.",
    tags: ["Python", "RobinStocks", "Twilio"],
    link: "https://github.com/db627/Robinpy",
    action: "View on GitHub",
  },
  {
    title: "Diet App",
    detail:
      "I built a Flask app that calculates macronutrient targets from fitness goals and uses the OpenAI API to generate meal plans. A SQL database supports user accounts and sign-in.",
    tags: ["Flask", "OpenAI API", "SQL"],
  },
  {
    title: "Banking Database",
    detail:
      "At NJIT, I designed a normalized schema connecting branches, staff, customers, accounts, and loans. I used multi-table joins and subqueries to retrieve transactions and generate reports across those relationships.",
    tags: ["MySQL", "SQL", "Data modeling"],
  },
];

const featured = projects.filter((project) => project.image);

function Details({ project }) {
  return (
    <>
      <p>{project.detail}</p>
      <div className="technologies">{project.tags.join("  ·  ")}</div>
      {project.link && (
        <a className="project-link" href={project.link} target="_blank" rel="noopener noreferrer">
          {project.action} <FiArrowUpRight />
        </a>
      )}
    </>
  );
}

export default function Projects() {
  const [index, setIndex] = useState(0);
  const swipe = useRef(null);
  const current = featured[index];
  function step(direction) {
    setIndex((i) => (i + direction + featured.length) % featured.length);
  }
  function onSwipe({ changedTouches }) {
    if (!swipe.current) return;
    const dx = changedTouches[0].clientX - swipe.current.clientX;
    const dy = changedTouches[0].clientY - swipe.current.clientY;
    if (Math.abs(dx) > Math.max(50, Math.abs(dy))) step(dx < 0 ? 1 : -1);
    swipe.current = null;
  }
  return (
    <section className="section wrap" id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">
        Selected projects<span>.</span>
      </h2>
      <div className="project-picker">
        {featured.map((project, i) => (
          <button key={project.title} aria-pressed={i === index} onClick={() => setIndex(i)}>
            <span>0{i + 1}</span> {project.title}
          </button>
        ))}
      </div>
      <div
        className="showcase"
        onTouchStart={(e) => {
          swipe.current = e.touches[0];
        }}
        onTouchEnd={onSwipe}
      >
        <div className="artwork">
          {featured.map((project, i) => (
            <Image
              key={project.title}
              alt=""
              src={project.image}
              fill
              unoptimized
              className={i === index ? "current" : ""}
            />
          ))}
        </div>
        <div className="project-copy" aria-live="polite" aria-atomic="true">
          <article key={current.title}>
            <h3>{current.title}</h3>
            <Details project={current} />
          </article>
        </div>
        <div className="project-controls">
          <button aria-label="Previous project" onClick={() => step(-1)}>
            <FiArrowLeft />
          </button>
          <span>
            0{index + 1} / 0{featured.length}
          </span>
          <button aria-label="Next project" onClick={() => step(1)}>
            <FiArrowRight />
          </button>
        </div>
      </div>
      <details className="archive">
        <summary>
          More projects <FiPlus />
        </summary>
        {projects
          .filter((project) => !project.image)
          .map((project) => (
            <article key={project.title}>
              <h3>{project.title}</h3>
              <div>
                <Details project={project} />
              </div>
            </article>
          ))}
      </details>
    </section>
  );
}
