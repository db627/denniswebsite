import { FiPlus } from "react-icons/fi";

const jobs = [
  {
    company: "DTCC",
    title: "Software Engineer Intern · College Hire Program",
    dates: "May 2025 – Present",
    details:
      "At the Depository Trust & Clearing Corporation, I built Angular interfaces and Spring Boot APIs for internal automation tools. I also added endpoint tracking so teams could check the status of applications in one place.",
  },
  {
    company: "Merola Tile",
    title: "IT Intern",
    dates: "Jun 2024 – Jan 2025",
    details:
      "I built a Flask app for purchase order quality checks and set up a MySQL inventory system to track more than 500 pieces of IT equipment. I also analyzed quarterly performance trends in Excel.",
  },
  {
    company: "Premier Medical Lab",
    title: "Python Developer Intern",
    dates: "Sep 2023 – Nov 2023",
    details:
      "I built a Python desktop app that let lab staff run MySQL queries and export results to Excel. I added error handling to help users recover when a query failed.",
  },
  {
    company: "Merola Tile",
    title: "Inventory Control Intern",
    dates: "Jul 2023 – Aug 2023",
    details:
      "I managed daily inventory counts and compared warehouse records with item logs to find and correct discrepancies using Excel and Sage 300.",
  },
];

export default function Experience() {
  return (
    <section className="section wrap split" id="experience">
      <h2>
        Experience<span>.</span>
      </h2>
      <div>
        {jobs.map((job, index) => (
          <details key={job.title} open={index === 0}>
            <summary>
              <span className="job">
                {job.company}
                <small>{job.title}</small>
              </span>
              <span className="dates">{job.dates}</span>
              <FiPlus />
            </summary>
            <p>{job.details}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
