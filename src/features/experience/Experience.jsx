import ArrowIcon from "../../components/ArrowIcon";
import supercommandsLogo from "../../assets/supercommands-logo.webp";
import { experience } from "../../content/experience";
import Reveal from "../../motion/Reveal";

export default function Experience() {
  return (
    <Reveal
      tabIndex={-1}
      id="experience"
      className="max-w-[1152px] mx-auto px-6 py-[clamp(3.5rem,7vw,6rem)]"
      aria-labelledby="experience-title"
    >
      <h2
        id="experience-title"
        className="m-0 mb-6 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.12] tracking-[-0.035em] text-text text-balance"
      >
        Experience
      </h2>

      {experience.map((entry, idx) => (
        <article
          key={entry.id}
          id={entry.id}
          className={`w-full grid grid-cols-1 md:grid-cols-[minmax(0,0.4fr)_minmax(0,0.6fr)] overflow-hidden rounded-card border border-border-subtle bg-surface/90 backdrop-blur-sm shadow-[0_14px_40px_rgba(0,0,0,0.16)] ${idx > 0 ? "mt-5" : ""}`}
          aria-labelledby={`${entry.id}-title`}
        >
          <aside className="flex flex-col items-center justify-center text-center gap-3 p-6 border-b md:border-b-0 md:border-r border-border-subtle bg-inset/70">
            <a
              href="https://supercommands.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-3.5 no-underline"
            >
              <div className="grid place-items-center w-[4.25rem] h-[4.25rem] overflow-hidden rounded-2xl border border-border-subtle/40 bg-white p-2 shadow-sm transition-transform duration-200 group-hover:scale-105">
                <img
                  src={supercommandsLogo}
                  alt="SuperCommands logo"
                  width="56"
                  height="45"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="inline-flex items-center gap-1.5 text-text group-hover:text-accent-strong font-semibold text-[1.08rem] tracking-[-0.02em] transition-colors">
                <span>{entry.company}</span>
                <ArrowIcon direction="diagonal" />
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>

            <div className="flex flex-col items-center gap-1">
              <span className="inline-flex items-center px-3 py-1 rounded-full border border-border-subtle bg-raised text-copy font-mono text-[0.74rem]">
                {entry.date}
              </span>
              {entry.duration && (
                <span className="text-[0.76rem] text-muted">{entry.duration}</span>
              )}
            </div>
          </aside>

          <div className="flex flex-col justify-between p-[clamp(1.2rem,2.4vw,1.65rem)]">
            <div className="min-w-0">
              <h3
                id={`${entry.id}-title`}
                className="m-0 text-[clamp(1.18rem,2vw,1.45rem)] font-semibold tracking-[-0.025em] leading-[1.2] text-text"
              >
                {entry.role}
              </h3>

              <ul
                className="grid grid-cols-1 gap-3 list-none m-0 mt-4 p-0"
                aria-label="Contributions"
              >
                {entry.contributions.map((item) => (
                  <li key={item.title} className="min-w-0">
                    <h4 className="m-0 mb-0.5 flex items-center gap-2 font-semibold text-[0.94rem] text-text">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent flex-none" aria-hidden="true" />
                      <span>{item.title}</span>
                    </h4>
                    <p className="m-0 pl-3.5 text-copy text-[0.89rem] leading-[1.52]">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <ul
              className="flex flex-wrap gap-2 mt-4 mb-0 p-0 list-none"
              aria-label="Technologies used"
            >
              {entry.tools.map((tool) => (
                <li
                  key={tool}
                  className="px-2.5 py-1 rounded-md border border-border-subtle/80 bg-raised text-copy font-mono text-[0.76rem]"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </Reveal>
  );
}
