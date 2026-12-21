import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { navigation } from "../../content/portfolio";
import ScrollProgress from "../../motion/ScrollProgress";
import { useMotionPreferences } from "../../motion/motion-context";
import ThemeToggle from "../../theme/ThemeToggle";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const { effectiveReduced } = useMotionPreferences();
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
    <header className="sticky top-0 z-50 px-4 pt-4 pb-2 flex justify-center pointer-events-none" data-scrolled={isScrolled}>
      <nav
        className={`pointer-events-auto relative flex items-center justify-between md:justify-center gap-1.5 w-full md:w-fit p-1.5 rounded-full border bg-nav-glass backdrop-blur-xl transition-all duration-300 motion-reduce:transition-none ${isScrolled ? "border-border-subtle shadow-[0_12px_32px_rgba(0,0,0,0.28)]" : "border-border-subtle/70 shadow-[0_4px_16px_rgba(0,0,0,0.12)]"}`}
        aria-label="Main navigation"
        ref={navigationRoot}
      >
        <a
          className="group inline-flex items-center gap-2.5 pl-1 pr-2.5 h-9 rounded-full text-text font-semibold text-[0.875rem] tracking-[-0.02em] no-underline whitespace-nowrap shrink-0 hover:text-accent-strong transition-colors"
          href="#home"
          onClick={closeMenu}
          aria-current={activeSection === "home" ? "location" : undefined}
        >
          <span className="relative inline-flex flex-none items-center justify-center w-8 h-8 rounded-full bg-text text-background font-mono text-[0.75rem] font-bold tracking-tighter transition-transform duration-300 group-hover:scale-105" aria-hidden="true">
            ST
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-success border-2 border-surface" />
          </span>
          <span className="max-[359px]:hidden">Sai Teja</span>
        </a>

        <span className="hidden md:block w-px h-5 bg-border-subtle/80 mx-0.5" aria-hidden="true" />

        <div
          id="site-links"
          className={`${isMenuOpen ? "grid gap-2" : "hidden"} md:flex md:items-center md:gap-1 max-md:absolute max-md:z-[1] max-md:inset-x-0 max-md:top-[calc(100%+0.5rem)] max-md:max-h-[calc(100dvh-6rem)] max-md:overflow-auto max-md:overscroll-contain max-md:p-2 max-md:border max-md:border-border-subtle max-md:rounded-2xl max-md:bg-surface/95 max-md:backdrop-blur-xl max-md:shadow-[0_14px_32px_rgba(0,0,0,0.3)]`}
          data-open={isMenuOpen}
        >
          <ul className="grid md:flex md:items-center gap-1 list-none m-0 p-0">
            {navigation.map(link => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={closeMenu}
                    className={`relative inline-flex w-full md:w-auto h-9 items-center justify-start md:justify-center px-3.5 rounded-full text-[0.85rem] font-medium no-underline whitespace-nowrap transition-colors ${isActive ? "text-text font-semibold" : "text-muted hover:text-text"}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={effectiveReduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-raised border border-border-subtle -z-10"
                        aria-hidden="true"
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex items-center gap-1 md:ml-0.5 shrink-0">
          <ThemeToggle compact />
          <button
            ref={menuButton}
            className="inline-flex md:hidden h-9 items-center justify-center gap-1.5 border border-border-subtle px-3 rounded-full bg-raised text-text text-[0.82rem] font-semibold cursor-pointer hover:border-accent transition-colors"
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="site-links"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen(open => !open)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
              {isMenuOpen ? <path d="m6 6 12 12M6 18 18 6" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
            <span className="max-[359px]:hidden">{isMenuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </nav>
      <ScrollProgress />
    </header>
  );
}
