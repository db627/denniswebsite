import { useEffect, useRef, useState } from "react";
import Ribbon from "./ribbon";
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

export default function Hero() {
  return (
    <section id="hero" className="wrap" aria-labelledby="name">
      <div className="opening">
        <div className="intro">
          <Clock />
          <h1 id="name" aria-label="Dennis Boguslavskiy">
            <span className="name-line">
              <span>Dennis</span>
            </span>
            <span className="name-line">
              <span>
                Boguslavskiy<b>.</b>
              </span>
            </span>
          </h1>
          <p className="role">
            Senior Software Analyst at <a href="#experience">DTCC</a>
          </p>
          <Socials showResume />
        </div>
        <Ribbon />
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
