import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";

import "./components/Navbar.css";
import "./components/PipelineDiagram.css";
import "./components/Hero.css";
import "./components/About.css";
import "./components/Skills.css";
import "./components/Timeline.css";
import "./components/Projects.css";
import "./components/Contact.css";

export default function App() {
  return (
    <div id="top">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Projects />
      <Contact />
      <BackToTop />
    </div>
  );
}
