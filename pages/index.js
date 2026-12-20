import { Heading, Skills } from "@/components/motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import Head from "next/head";

import { FiArrowUp, FiArrowUpRight, FiCheck, FiCopy } from "react-icons/fi";
import Navigation from "@/components/navigation";
import Hero, { email, Socials } from "@/components/hero";
import Projects from "@/components/projects";
import Experience from "@/components/experience";

function About() {
  return (
    <section className="section wrap split" id="about">
      <div className="section-intro">
        <Heading>About me</Heading>
      </div>
      <div className="bio">
        <p>
          I’m Dennis, a Senior Software Analyst at the Depository Trust & Clearing Corporation in
          New Jersey.
        </p>
        <p>
          I studied Computing and Business at{" "}
          <span className="school">
            NJIT
            <svg aria-hidden="true" viewBox="0 0 80 12" preserveAspectRatio="none">
              <path d="M2 9 Q36 0 78 5" />
            </svg>
          </span>
          . I like getting to know the people who use my software, whether they’re checking a
          purchase order on a warehouse floor or looking up records in a medical lab.
        </p>
        <p>
          For the EY Data Science Challenge, a teammate and I used Python to explore how heat varies
          from one New York City neighborhood to the next.
        </p>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      setStatus("Select the address to copy it manually.");
    }
    setTimeout(() => setStatus(""), 2500);
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <Heading>Get in touch</Heading>
        <div className="email">
          <a href={"mailto:" + email}>
            {email} <FiArrowUpRight />
          </a>
          <button aria-label="Copy email address" onClick={copyEmail}>
            {status === "Copied" ? <FiCheck /> : <FiCopy />}
          </button>
          <span role="status">{status}</span>
        </div>
        <Socials />
        <div className="bottom">
          <span>© {new Date().getFullYear()} Dennis Boguslavskiy</span>
          <Link href="/privacy_page">Privacy</Link>
          <a href="#hero">
            Back to top <FiArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  useEffect(() => {
    if (CSS.supports("animation-timeline: view()") || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
    document
      .querySelectorAll(".company, .section-intro, .work details, .bio p, footer h2")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  const title = "Dennis Boguslavskiy — Senior Software Analyst";
  const description =
    "Senior Software Analyst at DTCC in New Jersey. Explore my work in full-stack development, automation, and machine learning.";
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
      </Head>
      <Navigation home />
      <main>
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        <About />
      </main>
      <Contact />
    </>
  );
}
