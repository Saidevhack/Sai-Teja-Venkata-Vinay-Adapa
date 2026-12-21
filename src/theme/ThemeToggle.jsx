import { optionalBoolean } from "../components/prop-validation";
import { useTheme } from "./theme-context";

export default function ThemeToggle({ compact = false } = {}) {
  const { theme, setTheme } = useTheme();
  const light = theme === "light";
  const label = light ? "Use dark theme" : "Use light theme";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={!light}
      aria-label={label}
      title={`Current theme: ${theme}`}
      onClick={() => setTheme(light ? "dark" : "light")}
      className="relative inline-flex items-center w-[68px] h-9 p-1 rounded-full border border-border-subtle bg-raised cursor-pointer transition-colors hover:border-accent"
    >
      <span
        aria-hidden="true"
        className={`absolute top-1 left-1 w-7 h-7 rounded-full bg-surface shadow-sm border border-border-subtle/60 transition-transform duration-300 ease-out ${light ? "translate-x-0" : "translate-x-[30px]"}`}
      />
      <span
        aria-hidden="true"
        className={`relative z-10 flex items-center justify-center w-7 h-7 transition-colors duration-200 ${light ? "text-text" : "text-muted"}`}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </svg>
      </span>
      <span
        aria-hidden="true"
        className={`relative z-10 flex items-center justify-center w-7 h-7 ml-auto transition-colors duration-200 ${!light ? "text-text" : "text-muted"}`}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
          <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
        </svg>
      </span>
      {!compact && <span className="sr-only">{label}</span>}
    </button>
  );
}

ThemeToggle.propTypes = { compact: optionalBoolean };
