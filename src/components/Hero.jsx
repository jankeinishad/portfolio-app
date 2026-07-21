import { useEffect, useState } from "react";
import PipelineDiagram from "./PipelineDiagram";
import { profile } from "../data";

const ROLES = ["data_engineer", "full_stack_dev", "ml_enthusiast", "problem_solver"];

function useTypewriter(words, { typeSpeed = 65, deleteSpeed = 35, pause = 1400 } = {}) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typeSpeed);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), deleteSpeed);
    } else if (deleting && text.length === 0) {
      timeout = setTimeout(() => {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      }, 300);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

export default function Hero() {
  const roleText = useTypewriter(ROLES);

  return (
    <section className="hero">
      <div className="wrap hero__inner">
        <div>
          <div className="eyebrow mono">{profile.eyebrow}</div>
          <h1 className="hero__name display">{profile.name}</h1>
          <div className="hero__role mono">
            {roleText}
            <span className="cursor"></span>
          </div>
          <p className="hero__bio">{profile.bio}</p>
          <div className="hero__links">
            <a className="btn primary" href="#projects">
              View projects →
            </a>
            <a className="btn ghost" href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <PipelineDiagram />
      </div>
    </section>
  );
}
