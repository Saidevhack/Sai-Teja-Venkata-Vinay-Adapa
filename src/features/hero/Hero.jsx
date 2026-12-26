import { motion } from "framer-motion";
import ArrowIcon from "../../components/ArrowIcon";
import { profile } from "../../content/profile";
import { useMotionPreferences } from "../../motion/motion-context";
import HeroSignal from "./HeroSignal";

export default function Hero() {
  const { effectiveReduced } = useMotionPreferences();
  const rise = effectiveReduced
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      tabIndex={-1}
      id="home"
      className="relative max-w-[1200px] mx-auto px-6 pt-[clamp(2.5rem,5vw,4.5rem)] pb-[clamp(3rem,6vw,5.5rem)] grid grid-cols-1 md:grid-cols-[minmax(0,0.88fr)_minmax(0,1.22fr)] items-center gap-[clamp(2rem,4vw,3.5rem)]"
      aria-labelledby="hero-title"
    >
      <motion.div className="min-w-0" {...rise}>
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-5 rounded-full border border-border-subtle bg-surface/85 backdrop-blur-sm text-copy text-[0.8rem] font-medium">
          <span className="relative flex w-2 h-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full rounded-full bg-success opacity-75 animate-ping motion-reduce:hidden" />
            <span className="relative inline-flex rounded-full w-2 h-2 bg-success" />
          </span>
          <span>Available for Full-Stack &amp; Backend roles</span>
        </div>

        <h1
          id="hero-title"
          className="m-0 text-[clamp(2.1rem,8vw,3.1rem)] md:text-[clamp(2.35rem,4.1vw,3.65rem)] font-bold leading-[1.05] tracking-[-0.045em] text-text text-balance"
        >
          Sai Teja Adapa
        </h1>

        <p className="mt-3.5 mb-0 text-accent-strong text-[clamp(1.05rem,1.5vw,1.32rem)] font-semibold leading-[1.35] tracking-[-0.015em]">
          Full-Stack &amp; Backend Engineer
        </p>

        <p className="max-w-[42ch] mt-4 mb-0 text-copy text-[clamp(0.98rem,1.2vw,1.08rem)] leading-[1.68]">
          I design reliable backend systems and build full-stack applications — extending them with practical AI workflows.
        </p>

        <div className="flex items-center flex-wrap mt-7 gap-3" role="group" aria-label="Portfolio actions">
          <a
            className="inline-flex items-center justify-center gap-2 min-h-[2.85rem] px-5 py-2.5 rounded-full bg-primary text-accent-ink text-[0.9rem] font-semibold shadow-[0_8px_24px_var(--color-accent-soft)] hover:bg-primary-hover transition-all"
            href="#projects"
          >
            <span>View projects</span>
            <ArrowIcon direction="down" />
          </a>
          <a
            className="inline-flex items-center justify-center gap-2 min-h-[2.85rem] px-5 py-2.5 rounded-full border border-border-subtle bg-raised/90 text-text text-[0.9rem] font-semibold hover:border-accent hover:text-accent-strong transition-all"
            href="#about"
          >
            <span>About me</span>
            <ArrowIcon direction="down" />
          </a>
        </div>

        <p className="mt-5 mb-0 flex flex-wrap items-center gap-x-2 gap-y-1 text-muted text-[0.86rem]">
          <span className="inline-flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Kakinada, India
          </span>
          <span aria-hidden="true">&middot;</span>
          <span>CSE graduate, 2026</span>
        </p>

        <div className="mt-4 flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="me noopener noreferrer"
            aria-label="GitHub (opens in a new tab)"
            title="GitHub"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border-subtle bg-surface/80 text-muted hover:border-accent hover:text-accent-strong transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="me noopener noreferrer"
            aria-label="LinkedIn (opens in a new tab)"
            title="LinkedIn"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border-subtle bg-surface/80 text-muted hover:border-accent hover:text-accent-strong transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <a
            href={profile.huggingface}
            target="_blank"
            rel="me noopener noreferrer"
            aria-label="Hugging Face (opens in a new tab)"
            title="Hugging Face"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border-subtle bg-surface/80 text-muted hover:border-accent hover:text-accent-strong transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <circle cx="9" cy="10" r="1" fill="currentColor" stroke="none" />
              <circle cx="15" cy="10" r="1" fill="currentColor" stroke="none" />
              <path d="M8.5 14.5c1 1.5 2.2 2.2 3.5 2.2s2.5-.7 3.5-2.2" />
            </svg>
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email Sai Teja Adapa"
            title="Email"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border-subtle bg-surface/80 text-muted hover:border-accent hover:text-accent-strong transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 6L2 7" />
            </svg>
          </a>
        </div>
      </motion.div>

      <HeroSignal />
    </section>
  );
}
