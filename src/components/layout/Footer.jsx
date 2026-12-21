import ArrowIcon from "../ArrowIcon";
import "../../styles/footer.css";
import { profile } from "../../content/profile";

export default function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="portfolio-footer-identity">
        <span className="brand-mark" aria-hidden="true">ST<span>.</span></span>
        <p><span>{profile.name}</span><small>&copy; {new Date().getFullYear()}</small></p>
      </div>
      <nav className="portfolio-footer-links" aria-label="Professional profiles">
        <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">
          GitHub<span className="visually-hidden"> (opens in a new tab)</span>
        </a>
        <a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </nav>
      <a className="portfolio-footer-top" href="#home">Back to top <span aria-hidden="true"><ArrowIcon direction="up" /></span></a>
    </footer>
  );
}
