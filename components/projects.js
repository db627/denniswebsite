import { useState } from "react";
import { Heading } from "@/components/motion";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";

const projects = [
  {
    title: "Urban Heat Islands",
    detail:
      "For the 2025 EY Data Science Challenge, a teammate and I used GeoPandas to map temperature patterns across New York City neighborhoods. We cleaned the location data, engineered features, and tuned a model to identify areas at higher risk of extreme heat.",
    tags: ["Python", "GeoPandas", "scikit-learn"],
  },
  {
    title: "Stock Predictor",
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

export default function Projects() {
  const [selected, select] = useState(0);
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="projects-heading">
          <Heading id="projects-title">Projects</Heading>
          <a
            className="text-link"
            href="https://github.com/db627"
            target="_blank"
            rel="noopener noreferrer"
          >
            More on GitHub <FiArrowUpRight />
          </a>
        </div>
        <div className="work">
          {projects.map(({ title, detail, tags, link, action }, index) => (
            <article key={title}>
              <h3>
                <button
                  aria-expanded={selected === index}
                  aria-disabled={selected === index}
                  aria-controls={`project-${index}`}
                  onClick={(event) => {
                    if (selected === index) return;
                    select(index);
                    // Collapsing an earlier entry can move this one under the sticky header.
                    const button = event.currentTarget;
                    requestAnimationFrame(() => {
                      if (
                        button.getBoundingClientRect().top <
                        document.querySelector("header").offsetHeight
                      ) {
                        button.scrollIntoView({ block: "start" });
                      }
                    });
                  }}
                >
                  <span className="number">0{index + 1}</span>
                  <span>{title}</span>
                  <FiArrowRight aria-hidden />
                </button>
              </h3>
              <div
                className="project-description"
                id={`project-${index}`}
                hidden={selected !== index}
              >
                <div className="folio" aria-hidden="true">
                  0{index + 1}
                </div>
                <p>{detail}</p>
                <div className="technologies">
                  {tags.map((tag, i) => (
                    <span key={tag} style={{ "--i": i }}>
                      {tag}
                    </span>
                  ))}
                </div>
                {link && (
                  <a className="text-link" href={link} target="_blank" rel="noopener noreferrer">
                    {action} <FiArrowUpRight />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
