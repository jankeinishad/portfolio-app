import Timeline from "./Timeline";
import Reveal from "./Reveal";
import { experience } from "../data";

export default function Experience() {
  return (
    <section id="experience">
      <span className="sec-index mono">03</span>
      <div className="wrap">
        <Reveal>
          <div className="sec-tag mono"># experience</div>
          <h2 className="sec-title">Internships</h2>
        </Reveal>
        <Timeline items={experience} />
      </div>
    </section>
  );
}
