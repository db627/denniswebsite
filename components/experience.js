import { useEffect, useRef, useState } from "react";
import { Heading } from "@/components/motion";
import { FiArrowUpRight } from "react-icons/fi";
import { resume } from "./hero";

const jobs = [
  {
    company: "DTCC",
    roles: [
      {
        title: "Senior Software Analyst",
        dates: "Dec 2025 – Present",
        current: true,
      },
      {
        title: "Software Developer, College Hire Program",
        dates: "May – Dec 2025",
        details:
          "I built Angular interfaces and Spring Boot APIs for internal automation tools. I added endpoint tracking so teams could monitor the status of multiple applications in one place.",
      },
    ],
  },
  {
    company: "Merola Tile",
    roles: [
      {
        title: "Information Technology Intern",
        dates: "Oct 2024 – Jan 2025",
        details:
          "I set up a Linux and MySQL system to track more than 500 IT assets and helped staff resolve hardware and software issues.",
      },
      {
        title: "Information Technology Intern",
        dates: "Jun – Aug 2024",
        details:
          "I built a Flask app for quality checks on purchase orders and analyzed quarterly performance trends in Excel.",
      },
    ],
  },
  {
    company: "Premier Medical Lab",
    roles: [
      {
        title: "Python Developer",
        dates: "Sep – Nov 2023",
        details:
          "I built a Python desktop app that let lab staff query MySQL records and export their results directly to Excel.",
      },
    ],
  },
  {
    company: "Merola Tile",
    roles: [
      {
        title: "Inventory Control Intern",
        dates: "Jul – Aug 2023",
        details:
          "I managed daily stock counts and used warehouse records and item logs to trace inventory discrepancies.",
      },
    ],
  },
];

function YearDial({ history }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const companies = Array.from(history.current.children);
    function update() {
      const index = companies.findLastIndex(
        (company) => company.getBoundingClientRect().top < innerHeight * 0.46,
      );
      setActive(Math.max(0, index));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [history]);

  const year = parseInt(jobs[active].roles[0].dates.match(/\d{4}/)[0], 10);
  return (
    <div className="year-dial" aria-hidden="true">
      <div className="year">
        {String(year)
          .split("")
          .map((digit, i) => (
            <span key={i}>
              <span style={{ transform: `translateY(-${digit * 10}%)` }}>
                {Array.from({ length: 10 }, (_, n) => (
                  <span key={n}>{n}</span>
                ))}
              </span>
            </span>
          ))}
      </div>
      <div className="scale">
        <span style={{ left: `${(100 * active) / (jobs.length - 1)}%` }} />
      </div>
    </div>
  );
}

export default function Experience() {
  const history = useRef(null);
  return (
    <section className="section wrap split" id="experience">
      <div className="section-intro">
        <Heading>Experience</Heading>
        <a className="text-link" href={resume} target="_blank" rel="noopener noreferrer">
          View résumé <FiArrowUpRight />
        </a>
        <YearDial history={history} />
      </div>
      <div ref={history} className="history">
        {jobs.map(({ company, roles }) => (
          <article className="company" key={roles[0].dates}>
            <h3>{company}</h3>
            <ol>
              {roles.map(({ title, dates, details, current }) => (
                <li key={dates} className={current ? "current" : ""}>
                  <div className="position">
                    <h4>{title}</h4>
                    <span className="dates">{dates}</span>
                  </div>
                  {details && <p>{details}</p>}
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </section>
  );
}
