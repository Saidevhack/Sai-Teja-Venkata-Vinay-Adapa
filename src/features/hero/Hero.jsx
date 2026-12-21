import "../../styles/hero-copy.css";
import ResumeLink from "../../components/ResumeLink";
import HeroSignal from "./HeroSignal";
export default function Hero() {
  return (
    <section tabIndex={-1} id="home" className="content-section hero-section" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title" className="hero-title">Hey, I&rsquo;m Sai Teja.</h1>
        <p className="hero-role">AI Developer &amp; Full-Stack Engineer</p>
        <p className="section-copy hero-summary">
          I build AI-powered applications and design backend systems.
        </p>
        <div className="action-row hero-actions" role="group" aria-label="Portfolio actions">
          <ResumeLink className="primary-action" />
          <a className="secondary-action" href="#experience">View experience</a>
        </div>
      </div>
      <HeroSignal />
    </section>
  );
}
