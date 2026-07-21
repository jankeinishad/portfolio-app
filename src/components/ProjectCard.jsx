import Reveal from "./Reveal";

export default function ProjectCard({ project, delay = 0 }) {
  return (
    <Reveal
      as="div"
      delay={delay}
      className={`proj-card ${project.featured ? "featured" : ""}`}
    >
      <div>
        <div className="proj-top">
          <span className="proj-name">{project.name}</span>
          <span className="proj-idx mono">{project.idx}</span>
        </div>
        <p className="proj-desc">{project.desc}</p>
      </div>
      <div>
        <a className="proj-link mono" href={project.link} target="_blank" rel="noopener noreferrer">
          {project.linkLabel}
        </a>
      </div>
    </Reveal>
  );
}
