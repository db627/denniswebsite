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

export default function Experience() {
  return (
    <section className="section wrap split" id="experience">
      <div className="section-intro">
        <Heading>Experience</Heading>
        <a className="text-link" href={resume} target="_blank" rel="noopener noreferrer">
          View résumé <FiArrowUpRight />
        </a>
      </div>
      <div className="history">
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
