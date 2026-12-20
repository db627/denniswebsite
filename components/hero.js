import { useEffect, useRef, useState } from "react";
import { Letters } from "./motion";
import { FiArrowDown, FiArrowUpRight, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

export const email = "dennisboguslavskiy@gmail.com";
export const resume = "/dennis-boguslavskiy.pdf";

export function Socials({ showResume = false }) {
  return (
    <div className="socials">
      <a
        href="https://www.linkedin.com/in/dennis-boguslavskiy/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
      >
        <FaLinkedin />
      </a>
      <a
        href="https://github.com/db627"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
      >
        <FaGithub />
      </a>
      {showResume ? (
        <a className="text-link" href={resume} target="_blank" rel="noopener noreferrer">
          Résumé <FiArrowUpRight />
        </a>
      ) : (
        <a href={"mailto:" + email} aria-label="Email Dennis">
          <FiMail />
        </a>
      )}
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
    const timer = setInterval(update, 5000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="location">
      <i aria-hidden="true" /> New Jersey, USA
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

function Name() {
  const name = useRef(null);
  useEffect(() => {
    const heading = name.current;
    const letters = Array.from(heading.querySelectorAll(".letters > span"));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame;
    function wave(event) {
      if (reduced.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // Measure the untransformed slots first, so the type never chases its own motion.
        const radius = heading.offsetWidth * 0.145;
        const weights = letters.map((letter) => {
          const row = letter.parentElement.getBoundingClientRect();
          const dx = row.left + letter.offsetLeft + letter.offsetWidth / 2 - event.clientX;
          const dy = row.top + row.height / 2 - event.clientY;
          return Math.max(0, 1 - Math.hypot(dx, dy) / radius);
        });
        letters.forEach((letter, i) => letter.style.setProperty("--wave", weights[i].toFixed(3)));
      });
    }
    function reset() {
      cancelAnimationFrame(frame);
      letters.forEach((letter) => letter.style.removeProperty("--wave"));
    }
    heading.addEventListener("pointermove", wave);
    heading.addEventListener("pointerdown", wave);
    heading.addEventListener("pointerleave", reset);
    heading.addEventListener("pointercancel", reset);
    return () => {
      reset();
      heading.removeEventListener("pointermove", wave);
      heading.removeEventListener("pointerdown", wave);
      heading.removeEventListener("pointerleave", reset);
      heading.removeEventListener("pointercancel", reset);
    };
  }, []);
  return (
    <h1 ref={name} id="name" aria-label="Dennis Boguslavskiy">
      <span className="name-line">
        <Letters>Dennis</Letters>
      </span>
      <span className="name-line">
        <Letters>Boguslavskiy.</Letters>
      </span>
    </h1>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="wrap" aria-labelledby="name">
      <div className="opening">
        <Clock />
        <Name />
        <div className="byline">
          <p className="role">
            Senior Software Analyst at <a href="#experience">DTCC</a>
          </p>
          <Socials showResume />
        </div>
      </div>
      <div className="hero-base">
        <a className="scroll" href="#experience">
          <span>
            <FiArrowDown />
          </span>{" "}
          Scroll to explore
        </a>
        <Sound />
      </div>
    </section>
  );
}
