import ArrowIcon from "../ArrowIcon";
import { profile } from "../../content/profile";

export default function Footer() {
  return (
    <footer className="max-w-[1152px] mx-auto px-6 pb-10 pt-2">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 text-[0.85rem] text-muted">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-text text-background font-mono text-[0.65rem] font-bold tracking-tighter"
            aria-hidden="true"
          >
            ST
          </span>
          <span className="text-text font-medium">{profile.name}</span>
          <span aria-hidden="true">&middot;</span>
          <span>&copy; {new Date().getFullYear()}</span>
        </div>

        <nav className="flex items-center gap-5" aria-label="Footer links">
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-accent-strong transition-colors"
          >
            Email
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="me noopener noreferrer"
            className="hover:text-accent-strong transition-colors"
          >
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="me noopener noreferrer"
            className="hover:text-accent-strong transition-colors"
          >
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={profile.huggingface}
            target="_blank"
            rel="me noopener noreferrer"
            className="hover:text-accent-strong transition-colors"
          >
            Hugging Face<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={profile.leetcode}
            target="_blank"
            rel="me noopener noreferrer"
            className="hover:text-accent-strong transition-colors"
          >
            LeetCode<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>

        <a
          href="#home"
          className="inline-flex items-center gap-1.5 text-copy hover:text-accent-strong transition-colors"
        >
          <span>Top</span>
          <ArrowIcon direction="up" />
        </a>
      </div>
    </footer>
  );
}
