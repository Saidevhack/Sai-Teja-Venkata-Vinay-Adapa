import "../../styles/navbar.css";
import { useEffect, useRef, useState } from "react";
import { navigation } from "../../content/portfolio";
import ResumeLink from "../ResumeLink";
import ScrollProgress from "../../motion/ScrollProgress";
import ThemeToggle from "../../theme/ThemeToggle";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButton = useRef(null);
  const navigationRoot = useRef(null);

  useEffect(() => {
    const sections = ["home", ...navigation.map(({ id }) => id)]
      .map(id => document.getElementById(id))
      .filter(Boolean);
    let frame = null;

    function update() {
      frame = null;
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 30);
      const boundary = Math.min(window.innerHeight * .3, 240);
      const atBottom = scrollTop > 0 &&
        scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atBottom ? sections.at(-1) : sections.findLast(
        section => section.getBoundingClientRect().top <= boundary,
      );
      setActiveSection(current?.id ?? "home");
    }

    function schedule() {
      if (frame === null) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    function closeAtDesktop() {
      if (desktop.matches) setIsMenuOpen(false);
    }
    function closeOutside(event) {
      if (!navigationRoot.current?.contains(event.target)) setIsMenuOpen(false);
    }
    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButton.current?.focus();
      }
    }
    desktop.addEventListener("change", closeAtDesktop);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      desktop.removeEventListener("change", closeAtDesktop);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen]);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="portfolio-header" data-scrolled={isScrolled}>
      <nav className="portfolio-navigation" aria-label="Main navigation" ref={navigationRoot}>
        <a className="portfolio-nav-brand" href="#home" onClick={closeMenu}
          aria-current={activeSection === "home" ? "location" : undefined}>
          <span className="brand-mark" aria-hidden="true">ST<span>.</span></span>
          <span>Sai Teja Adapa</span>
        </a>
        <div className="portfolio-nav-controls">
          <ThemeToggle compact />
          <button ref={menuButton} className="portfolio-menu-button" type="button"
            aria-expanded={isMenuOpen} aria-controls="site-links"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen(open => !open)}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.65" strokeLinecap="round" aria-hidden="true">
              {isMenuOpen ? <path d="m6 6 12 12M6 18 18 6" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
            <span>{isMenuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
        <div id="site-links" className="portfolio-nav-panel" data-open={isMenuOpen}>
          <ul className="portfolio-nav-links">
            {navigation.map(link => (
              <li key={link.id}>
                <a href={`#${link.id}`} aria-current={activeSection === link.id ? "location" : undefined}
                  onClick={closeMenu}>{link.label}</a>
              </li>
            ))}
          </ul>
          <ResumeLink className="portfolio-nav-resume" onClick={closeMenu} />
        </div>
      </nav>
      <ScrollProgress />
    </header>
  );
}
