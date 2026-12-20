import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiChevronDown, FiX } from "react-icons/fi";

const projects = [
  {
    title: "ByRaph",
    image: "/byraph.webp",
    summary: "A consignment platform for tracking inventory, sales, and payouts.",
    detail:
      "I built separate views for consignors and staff using role-based access in Firebase. From one dashboard, staff can track items in real time, process payments, review sales analytics, and export records.",
    tags: ["Next.js", "Firebase", "Tailwind CSS"],
    link: "https://byraph.vercel.app",
    action: "Visit ByRaph",
  },
  {
    title: "Urban Heat Islands",
    image: "/heat.webp",
    summary: "A machine learning model that maps heat risk across New York City.",
    detail:
      "For the 2025 EY Data Science Challenge, a teammate and I used GeoPandas to map temperature patterns across neighborhoods. We cleaned the location data, engineered features, and tuned a model to identify areas at higher risk of extreme heat.",
    tags: ["Python", "GeoPandas", "scikit-learn"],
  },
  {
    title: "Stock Predictor",
    image: "/markets.webp",
    summary: "An experiment in predicting stock prices with live market data.",
    detail:
      "I used Yahoo Finance to bring market data into Python and scikit-learn to make predictions. This was a way to explore what a model can learn from price history in a constantly changing market.",
    tags: ["Python", "scikit-learn", "Yahoo Finance"],
    link: "https://github.com/db627/machinelearning-stockticker",
    action: "View on GitHub",
  },
  {
    title: "RobinPy",
    summary: "A stock monitor that sends daily text updates.",
    detail:
      "I automated the process of following stocks by connecting RobinStocks to Twilio. The script checks moving averages and sends the daily update by SMS.",
    tags: ["Python", "RobinStocks", "Twilio"],
    link: "https://github.com/db627/Robinpy",
    action: "View on GitHub",
  },
  {
    title: "Diet App",
    summary: "Personalized meal planning and macronutrient calculations.",
    detail:
      "I built a Flask app that calculates macronutrient targets from fitness goals and uses the OpenAI API to generate meal plans. A SQL database supports user accounts and sign-in.",
    tags: ["Flask", "OpenAI API", "SQL"],
  },
  {
    title: "Banking Database",
    summary: "A relational model of everyday banking operations.",
    detail:
      "At NJIT, I designed a normalized schema connecting branches, staff, customers, accounts, and loans. I used multi-table joins and subqueries to retrieve transactions and generate reports across those relationships.",
    tags: ["MySQL", "SQL", "Data modeling"],
  },
];

function Tags({ tags }) {
  return (
    <ul className="tags">
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}

export default function Projects() {
  const [selected, select] = useState(null);
  const [expanded, expand] = useState(false);
  const dialog = useRef(null);
  useEffect(() => {
    if (selected) dialog.current.showModal();
  }, [selected]);
  return (
    <section className="section wrap" id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">
        Selected projects<span>.</span>
      </h2>
      <div className="cards">
        {projects
          .filter((p) => p.image)
          .map((project) => (
            <article className="card" key={project.title}>
              <div className="cover">
                <Image src={project.image} alt="" fill unoptimized />
              </div>
              <div className="card-body">
                <h3>
                  <button onClick={() => select(project)}>
                    {project.title} <FiArrowUpRight />
                  </button>
                </h3>
                <p>{project.summary}</p>
                <Tags tags={project.tags} />
              </div>
            </article>
          ))}
      </div>
      <div id="more-projects" hidden={!expanded}>
        {projects
          .filter((p) => !p.image)
          .map((project) => (
            <button className="project-row" key={project.title} onClick={() => select(project)}>
              <strong>{project.title}</strong>
              <span>{project.summary}</span>
              <FiArrowUpRight />
            </button>
          ))}
      </div>
      <button
        className="more"
        aria-controls="more-projects"
        aria-expanded={expanded}
        onClick={() => expand(!expanded)}
      >
        {expanded ? "Show fewer projects" : "More projects"} <FiChevronDown />
      </button>
      <dialog
        aria-labelledby="project-title"
        ref={dialog}
        onClose={() => select(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
      >
        {selected && (
          <div className="dialog-inner">
            <button
              className="close"
              aria-label="Close project"
              onClick={() => dialog.current.close()}
            >
              <FiX />
            </button>
            {selected.image && (
              <div className="cover">
                <Image src={selected.image} alt="" fill unoptimized />
              </div>
            )}
            <div className="description">
              <h3 id="project-title">{selected.title}</h3>
              <p>{selected.detail}</p>
              <Tags tags={selected.tags} />
              {selected.link && (
                <a
                  className="button primary"
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {selected.action} <FiArrowUpRight />
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
