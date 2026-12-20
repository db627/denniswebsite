import Head from "next/head";
import { FiDownload } from "react-icons/fi";
import Navigation from "@/components/navigation";
import { resume } from "@/components/hero";
import Experience from "@/components/experience";

export default function Resume() {
  return (
    <>
      <Head>
        <title>Resume — Dennis Boguslavskiy</title>
      </Head>
      <Navigation />
      <main>
        <div className="section wrap standalone">
          <h1>
            Dennis Boguslavskiy<span>.</span>
          </h1>
          <p>Senior Software Analyst at DTCC · New Jersey, USA</p>
          <p>New Jersey Institute of Technology · B.S. in Computing and Business</p>
          <div className="actions">
            <a className="button primary" href={resume} download>
              Resume <FiDownload />
            </a>
            <a className="button" href={resume}>
              View PDF
            </a>
          </div>
        </div>
        <Experience />
      </main>
    </>
  );
}
