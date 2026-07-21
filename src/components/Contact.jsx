import { profile } from "../data";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <footer id="contact">
      <span className="sec-index mono">06</span>
      <div className="wrap">
        <Reveal className="contact-inner">
          <div className="contact-title display">
            Open to data engineering internships &amp; entry-level roles.
          </div>
          <div className="contact-links mono">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              linkedin.com/in/nishadjankei
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              github.com/jankeinishad
            </a>
          </div>
        </Reveal>
        <div className="foot-note mono">
          <span>© 2026 Nishad Jankei</span>
          <span>built with react, curiosity &amp; way too many browser tabs</span>
        </div>
      </div>
    </footer>
  );
}
