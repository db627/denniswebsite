import Link from "next/link";
import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { FiArrowUp, FiArrowUpRight, FiCheck, FiCopy } from "react-icons/fi";
import Navigation from "@/components/navigation";
import Hero, { email, Socials } from "@/components/hero";
import Projects from "@/components/projects";
import Experience from "@/components/experience";

function About() {
  return (
    <section className="section wrap split" id="about">
      <h2>
        About me<span>.</span>
      </h2>
      <div className="bio">
        <Image alt="Dennis Boguslavskiy" src="/dennis.png" width={176} height={208} />
        <div>
          <p>
            I’m Dennis, a software engineer based in New Jersey. My background in Computing and
            Business at NJIT shapes how I approach software. I like to start by seeing how people
            actually get their work done.
          </p>
          <p>
            That’s led me to build tools for lab staff, warehouse teams, and consignment shops. I
            work mostly with Java, Python, and JavaScript, and I enjoy exploring new questions with
            data.
          </p>
        </div>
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
        <h2>
          Get in touch<span>.</span>
        </h2>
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
  const site = process.env.NEXT_PUBLIC_VERCEL_URL
    ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`
    : "https://www.dennisboguslavskiy.com";
  const title = "Dennis Boguslavskiy — Software Engineer";
  const description =
    "Software engineer in New Jersey. Explore my work in full-stack development, automation, and machine learning.";
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={site + "/skyline.webp"} />
      </Head>
      <Navigation home />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <About />
      </main>
      <Contact />
    </>
  );
}
