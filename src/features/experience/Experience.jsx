import "../../styles/experience.css";
import { experience } from "../../content/experience";
import Reveal from "../../motion/Reveal";
import supercommandsLogo from "../../assets/supercommands-logo.png";

export default function Experience() {
  return (
    <Reveal tabIndex={-1} id="experience" className="content-section experience-section"
      aria-labelledby="experience-title">
      <h2 id="experience-title" className="section-title experience-heading">Experience</h2>
      {experience.map(entry => (
        <article key={entry.id} id={entry.id} className="experience-entry" aria-labelledby={`${entry.id}-title`}>
          <header className="experience-entry-header">
            <div className="experience-entry-logo">
              <img src={supercommandsLogo} alt="" width="52" height="52" loading="lazy" decoding="async" />
            </div>
            <div className="experience-entry-identity">
              <h3 id={`${entry.id}-title`}>{entry.role}</h3>
              <p>{entry.company}</p>
            </div>
            <p className="experience-entry-date">{entry.date}</p>
          </header>
          <ul className="experience-contributions" aria-label="Contributions">
            {entry.contributions.map(item => (
              <li key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </li>
            ))}
          </ul>
          <ul className="experience-technologies" aria-label="Technologies used">
            {entry.tools.map(tool => <li key={tool}>{tool}</li>)}
          </ul>
        </article>
      ))}
    </Reveal>
  );
}
