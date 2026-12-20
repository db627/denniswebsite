import { FiArrowUpRight, FiPlus } from "react-icons/fi";

const projects = [
  {
    title: "ByRaph",
    detail:
      "I built separate views for consignors and staff using role-based access in Firebase. From one dashboard, staff can track items in real time, process payments, review sales analytics, and export records.",
    tags: ["Next.js", "Firebase", "Tailwind CSS"],
    link: "https://byraph.vercel.app",
    action: "Visit ByRaph",
  },
  {
    title: "Urban Heat Islands",
    detail:
      "For the 2025 EY Data Science Challenge, a teammate and I used GeoPandas to map temperature patterns across neighborhoods. We cleaned the location data, engineered features, and tuned a model to identify areas at higher risk of extreme heat.",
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
  return (
    <section className="section wrap split" id="projects" aria-labelledby="projects-title">
      <div className="section-intro">
        <h2 id="projects-title">
          Projects<span>.</span>
        </h2>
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
        {projects.map((project, index) => (
          <details key={project.title} open={index === 0}>
            <summary>
              <span className="number">0{index + 1}</span>
              <h3>{project.title}</h3>
              <FiPlus />
            </summary>
            <div className="project-description">
              <p>{project.detail}</p>
              <div className="technologies">{project.tags.join("  /  ")}</div>
              {project.link && (
                <a
                  className="text-link"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.action} <FiArrowUpRight />
                </a>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
