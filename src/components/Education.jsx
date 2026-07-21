import Timeline from "./Timeline";
import Reveal from "./Reveal";
import { education } from "../data";

export default function Education() {
  return (
    <section id="education">
      <span className="sec-index mono">04</span>
      <div className="wrap">
        <Reveal>
          <div className="sec-tag mono"># education</div>
          <h2 className="sec-title">Education</h2>
        </Reveal>
        <Timeline items={education} />
      </div>
    </section>
  );
}
