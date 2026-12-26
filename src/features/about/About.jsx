import Reveal from "../../motion/Reveal";

const skillGroups = [
  {
    label: "Backend & Full-Stack",
    items: ["Java", "Spring Boot", "Spring Security", "REST APIs", "WebSockets", "Microservices", "PostgreSQL", "React", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    label: "Cloud & Tools",
    items: ["AWS", "Docker", "Git", "GitHub", "Pytest", "Postman", "SSE", "Chrome APIs"],
  },
  {
    label: "AI & LLM Systems",
    items: ["Python", "LLMs", "AI Agents", "RAG", "LangGraph", "LangChain", "PyTorch", "QLoRA", "Hugging Face", "MCP", "ChromaDB", "BM25", "FastAPI"],
  },
];

const focusAreas = [
  {
    title: "Backend & System Design",
    detail:
      "Experienced designing reliable REST and real-time WebSocket APIs, clean relational schemas, and concurrency-safe services built for low latency.",
  },
  {
    title: "Frontend & Developer Tooling",
    detail:
      "Comfortable shipping responsive React and TypeScript interfaces, local-first browser extensions, and clean developer-focused tooling end to end.",
  },
  {
    title: "AI & Agent Engineering",
    detail:
      "Strong hands-on knowledge in multi-agent workflows, structured RAG pipelines, tool-calling gateways, and QLoRA fine-tuning with rigorous evaluation.",
  },
];

export default function About() {
  return (
    <Reveal
      tabIndex={-1}
      id="about"
      className="max-w-[1152px] mx-auto px-6 py-[clamp(3.5rem,7vw,6rem)]"
      aria-labelledby="about-title"
    >
      <h2
        id="about-title"
        className="text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.12] tracking-[-0.035em] text-text text-balance mt-0 mb-6"
      >
        About me
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-[clamp(1.5rem,4vw,3rem)] items-start">
        <div className="grid gap-5">
          <p className="m-0 max-w-[58ch] text-text text-[clamp(1.12rem,1.9vw,1.34rem)] font-semibold leading-[1.45] tracking-[-0.015em] text-balance">
            I focus on designing reliable backend systems and full-stack software, extending them with practical AI workflows where they add real value.
          </p>
          <p className="m-0 max-w-[62ch] text-copy text-[0.94rem] leading-[1.65]">
            I&apos;m Sai Teja Venkata Vinay Adapa — also known online as Sai Adapa and Saidevhack — a 2026 Computer Science graduate from Kakinada building resilient APIs, developer tooling, and agentic workflows.
          </p>

          <div className="grid gap-4">
            {focusAreas.map((area) => (
              <div key={area.title} className="pt-4 border-t border-border-subtle">
                <h3 className="m-0 mb-1.5 flex items-center gap-2 text-accent-strong text-[0.94rem] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent flex-none" aria-hidden="true" />
                  <span>{area.title}</span>
                </h3>
                <p className="m-0 pl-3.5 text-copy text-[0.92rem] leading-[1.62]">{area.detail}</p>
              </div>
            ))}
          </div>

          <div className="flex items-start justify-between gap-4 pt-4 border-t border-border-subtle">
            <div className="min-w-0">
              <p className="m-0 font-semibold text-[0.98rem] leading-[1.35] text-text">
                B.Tech in Computer Science &amp; Engineering
              </p>
              <p className="mt-1 mb-0 text-muted text-[0.86rem]">
                Pragati Engineering College, Kakinada
              </p>
            </div>
            <span className="font-mono text-[0.8rem] text-muted flex-none pt-0.5">
              2026
            </span>
          </div>
        </div>

        <div className="lg:pt-1">
          <h3 className="m-0 mb-5 text-text text-[1.08rem] font-semibold tracking-[-0.015em]">
            Technical Skills
          </h3>
          <div className="grid gap-5">
            {skillGroups.map((group) => (
              <div key={group.label} className="pt-4 border-t border-border-subtle">
                <p className="m-0 mb-2 font-mono text-[0.74rem] uppercase tracking-[0.1em] text-accent-strong">
                  {group.label}
                </p>
                <p className="m-0 text-copy text-[0.94rem] leading-[1.7]">
                  {group.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
