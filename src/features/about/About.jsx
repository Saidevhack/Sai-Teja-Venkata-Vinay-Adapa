import "../../styles/about.css";
import Reveal from "../../motion/Reveal";

export default function About() {
  return (
    <Reveal tabIndex={-1} id="about" className="content-section about-section" aria-labelledby="about-title">
      <h2 id="about-title" className="section-title about-heading">About me</h2>
      <div className="about-layout">
        <div className="about-story">
          <p className="about-lead">I like taking a process with lots of moving parts and making it easier to use.</p>
          <div className="about-work">
            <div>
              <h3>AI workflows</h3>
              <p>On IntelliAgents AutoAuth, I helped track cases and coordinate background tasks in Python and FastAPI for an AI-assisted document review prototype.</p>
            </div>
            <div>
              <h3>Backend engineering</h3>
              <p>I led backend development for CareerNexus, building Spring Boot APIs backed by PostgreSQL to handle campus recruitment and applications.</p>
            </div>
          </div>
        </div>
        <div className="about-education">
          <h3>Education</h3>
          <p className="about-degree">B.Tech in Computer Science and Engineering</p>
          <p className="about-college">Pragati Engineering College</p>
        </div>
      </div>
    </Reveal>
  );
}
