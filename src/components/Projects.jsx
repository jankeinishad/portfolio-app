import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import { projects } from "../data";

export default function Projects() {
  return (
    <section id="projects">
      <span className="sec-index mono">05</span>
      <div className="wrap">
        <Reveal>
          <div className="sec-tag mono"># projects</div>
          <h2 className="sec-title">Selected work</h2>
        </Reveal>
        <div className="proj-grid">
          {projects.map((project, i) => (
            <ProjectCard project={project} key={project.idx} delay={i * 70} />
          ))}
        </div>
      </div>
    </section>
  );
}
