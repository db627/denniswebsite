import { useEffect, useRef, useState } from "react";
import { useMonogram } from "./monogram";
import { FiArrowDown, FiArrowUpRight, FiMail } from "react-icons/fi";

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
        LinkedIn <FiArrowUpRight />
      </a>
      <a
        href="https://github.com/db627"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
      >
        GitHub <FiArrowUpRight />
      </a>
      {showResume ? (
        <a className="text-link" href={resume} target="_blank" rel="noopener noreferrer">
          Résumé <FiArrowUpRight />
        </a>
      ) : (
        <a href={"mailto:" + email} aria-label="Email Dennis">
          Email <FiMail />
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
      <svg
        className="globe"
        viewBox="0 0 26 26"
        stroke="currentColor"
        strokeWidth="1.25"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="13" cy="13" r="11.5" />
        <path d="M1.5 13h23M3.5 6.5q9.5 3 19 0M3.5 19.5q9.5-3 19 0" />
        <ellipse cx="13" cy="13" rx="5.5" ry="11.5" />
      </svg>
      New Jersey, USA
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
  useMonogram(name);
  return (
    <h1 ref={name} id="name" aria-label="Dennis Boguslavskiy">
      {["Dennis", "Boguslavskiy"].map((line) => (
        <span className="name-line" key={line} aria-hidden="true">
          {Array.from(line).map((char, index) => (
            <span className="glyph" key={index} style={{ "--i": index }}>
              <span>{char}</span>
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

export default function Hero() {
  return (
    <section id="hero" aria-labelledby="name">
      <div className="film" aria-hidden="true" />
      <div className="opening">
        <Name />
        <div className="byline">
          <p className="role">
            Senior Software Analyst at <a href="#experience">DTCC</a>
          </p>
          <Socials showResume />
        </div>
      </div>
      <div className="hero-base wrap">
        <Clock />
        <a className="scroll" href="#experience">
          Scroll to explore
          <span>
            <FiArrowDown />
          </span>
        </a>
        <Sound />
      </div>
    </section>
  );
}
