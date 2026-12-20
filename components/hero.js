import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FiArrowDown, FiDownload, FiMail, FiMapPin } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

export const email = "dennisboguslavskiy@gmail.com";
export const resume = "/dennisboguslavskiyresume.pdf";

export function Socials() {
  return (
    <div className="socials">
      <a
        href="https://github.com/db627"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
      >
        <FaGithub />
      </a>
      <a
        href="https://www.linkedin.com/in/dennis-boguslavskiy/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
      >
        <FaLinkedin />
      </a>
      <a href={"mailto:" + email} aria-label="Email Dennis">
        <FiMail />
      </a>
    </div>
  );
}

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      hour: "2-digit",
      minute: "2-digit",
    });
    const update = () => setTime(format.format(new Date()));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="location">
      <FiMapPin /> New Jersey, USA
      {time && <span>{time}</span>}
    </div>
  );
}

function Sound() {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  async function toggle() {
    const track = audio.current;
    if (!track.paused) return track.pause();
    setFailed(false);
    track.volume = 0.4;
    try {
      await track.play();
    } catch (error) {
      if (error.name !== "AbortError") setFailed(true);
    }
  }

  return (
    <>
      <audio
        ref={audio}
        loop
        preload="none"
        src="/night-shift.mp3"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        className="sound"
        onClick={toggle}
        aria-pressed={playing}
        aria-label="Play ambient music"
      >
        <span className="bars" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
        {failed ? "Retry sound" : playing ? "Sound on" : "Sound off"}
      </button>
    </>
  );
}

export default function Hero() {
  return (
    <section id="hero" aria-labelledby="name">
      <div className="scene" aria-hidden="true">
        <Image src="/skyline.webp" fill unoptimized priority alt="" />
        <div className="starlight">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="wrap hero-inner">
        <div className="intro">
          <div className="greeting">
            <span aria-hidden="true">👋</span> Hey, I’m
          </div>
          <h1 id="name">
            Dennis
            <br />
            Boguslavskiy<span>.</span>
          </h1>
          <p className="role">
            Software Engineer
            <span className="cursor" aria-hidden="true" />
          </p>
          <p className="summary">
            I build full-stack web apps and machine learning tools, from stock trackers to urban
            heat maps.
          </p>
          <div className="actions">
            <a className="button primary" href="#projects">
              View projects <FiArrowDown />
            </a>
            <a className="button" href={resume} download>
              Resume <FiDownload />
            </a>
          </div>
          <Socials />
        </div>
        <div className="scene-footer">
          <Clock />
          <a href="#projects" className="scroll" aria-label="Scroll to projects">
            <svg viewBox="0 0 18 16" width="18" height="16" fill="currentColor" aria-hidden="true">
              <path d="M0 0h3v2h4v2h4V2h4V0h3v3h-3v2h-4v2H7V5H3V3H0zM0 8h3v2h4v2h4v-2h4V8h3v3h-3v2h-4v2H7v-2H3v-2H0z" />
            </svg>
          </a>
          <Sound />
        </div>
      </div>
    </section>
  );
}
