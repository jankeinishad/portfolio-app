import { skillGroups } from "../data";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="expertise">
      <span className="sec-index mono">02</span>
      <div className="wrap">
        <Reveal>
          <div className="sec-tag mono"># key_expertise</div>
          <h2 className="sec-title">Skills &amp; tools</h2>
        </Reveal>
        <div className="skill-groups">
          {skillGroups.map((group, i) => (
            <Reveal className="skill-row" key={group.cat} delay={i * 70}>
              <div className="cat mono">{group.cat}</div>
              <div className="tags">
                {group.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
