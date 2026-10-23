import { useEffect, useRef, useState } from 'react';
import { navigation } from '../../content/portfolio';
import ResumeLink from '../ResumeLink';
import ScrollProgress from '../../motion/ScrollProgress';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButton = useRef(null);
  const navigationRoot = useRef(null);

  const closeNavigation = () => setIsMenuOpen(false);

  const navigate = (id) => {
    closeNavigation();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      target.focus({ preventScroll: true });
    }
  };

  // Scroll spy to update active section indicator
  useEffect(() => {
    const sections = ['home', 'experience', 'portfolio', 'case-studies', 'skills', 'about', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    let frame = null;
    const update = () => {
      frame = null;
      const boundary = Math.min(window.innerHeight * 0.3, 240);
      const current =
        [...sections].reverse().find((section) => section.getBoundingClientRect().top <= boundary) ||
        sections[0];
      if (current) {
        setActiveSection(current.id === 'case-studies' ? 'portfolio' : current.id);
      }
    };

    const schedule = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  // Track scroll position for header glass/shadow effect
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Body scroll lock when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [isMenuOpen]);

  // Keyboard navigation & click outside handling
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      if (isMenuOpen) {
        setIsMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const breakpoint = window.matchMedia('(min-width: 901px)');
    const onResize = () => {
      if (breakpoint.matches) setIsMenuOpen(false);
    };
    const onOutside = (event) => {
      if (isMenuOpen && !navigationRoot.current?.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    breakpoint.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
      breakpoint.removeEventListener('change', onResize);
    };
  }, [isMenuOpen]);

  return (
    <header className="site-header" role="banner">
      <nav
        ref={navigationRoot}
        className={`site-nav ${isScrolled ? 'nav-scrolled' : ''}`}
        aria-label="Main navigation"
      >
        <a
          className="site-brand"
          href="#home"
          aria-current={activeSection === 'home' ? 'location' : undefined}
          onClick={(e) => {
            e.preventDefault();
            navigate('home');
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            ST<span>.</span>
          </span>
          <span className="brand-name">
            Sai Teja <span className="brand-family">Adapa</span>
          </span>
          <span className="brand-accent" aria-hidden="true">
            <span className="accent-dot" />
            <span className="accent-text">Open to roles</span>
          </span>
        </a>

        <button
          ref={menuButton}
          className="menu-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="site-links"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            {isMenuOpen ? <path d="m6 6 12 12M6 18 18 6" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
          <span>{isMenuOpen ? 'Close' : 'Menu'}</span>
        </button>

        <div id="site-links" className={`site-links ${isMenuOpen ? 'is-open' : ''}`} role="menubar">
          {navigation.map((link, idx) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                role="menuitem"
                className={`nav-link ${isActive ? 'active' : ''} delay-${idx}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(link.id);
                }}
              >
                {link.label}
                {isActive && <span className="nav-indicator" aria-hidden="true" />}
              </a>
            );
          })}
          <div className="nav-actions">
            <ResumeLink className="resume-link" onClick={closeNavigation} />
          </div>
        </div>
      </nav>
      <ScrollProgress />
    </header>
  );
}
