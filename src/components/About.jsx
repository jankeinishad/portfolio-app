import { aboutText, aboutStats } from "../data";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about">
      <span className="sec-index mono">01</span>
      <div className="wrap">
        <Reveal>
          <div className="sec-tag mono"># about</div>
          <h2 className="sec-title">Who I am</h2>
        </Reveal>
        <div className="about-grid">
          <Reveal className="about-text" delay={80}>
            {aboutText.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </Reveal>
          <Reveal className="stat-panel" delay={160}>
            {aboutStats.map((stat) => (
              <div className="stat-row" key={stat.k}>
                <span className="k mono">{stat.k}</span>
                <span className="v">{stat.v}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
