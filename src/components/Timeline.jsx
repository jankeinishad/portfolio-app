import Reveal from "./Reveal";

export default function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.map((item, i) => (
        <Reveal as="div" className="tl-item" key={i} delay={i * 90}>
          <div className="tl-head">
            <span className="tl-role">{item.role}</span>
            <span className="tl-date mono">{item.date}</span>
          </div>
          <div className="tl-org mono">{item.org}</div>
          {item.desc && <p className="tl-desc">{item.desc}</p>}
          {item.tags && (
            <div className="tl-tags">
              {item.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          )}
        </Reveal>
      ))}
    </div>
  );
}
