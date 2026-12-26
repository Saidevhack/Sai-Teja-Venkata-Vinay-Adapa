import { motion } from "framer-motion";
import ArrowIcon from "../../components/ArrowIcon";
import autoauthPreview from "../../assets/project-autoauth.webp";
import careernexusPreview from "../../assets/project-careernexus.webp";
import devbridgePreview from "../../assets/project-devbridge.webp";
import { useMotionPreferences } from "../../motion/motion-context";
import Reveal from "../../motion/Reveal";

const projects = [
  {
    id: "intelliagents-autoauth",
    title: "IntelliAgents AutoAuth",
    category: "Multi-Agent · RAG",
    steps: ["EHR", "LangGraph", "ChromaDB", "PA Doc"],
    summary:
      "Multi-agent healthcare prior authorization backend with gap analysis, eligibility check, and structured policy retrieval via ChromaDB RAG.",
    tools: ["LangGraph", "FastAPI", "ChromaDB", "Python"],
    github: "https://github.com/IntelliAgents-AutoAuth/backend",
    demo: null,
    image: autoauthPreview,
    imageWidth: 700,
    imageHeight: 438,
    imageAlt: "IntelliAgents AutoAuth — multi-agent healthcare prior authorization backend preview",
  },
  {
    id: "flashgate",
    title: "FlashGate",
    category: "High-Concurrency · Java",
    metric: "0 double-bookings",
    metricSub: "Atomic inventory locking under burst load",
    steps: ["Burst Traffic", "Atomic Lock", "Ticket Store"],
    summary:
      "Ultra-high-traffic flash-sale ticket booking platform engineered to eliminate double-bookings, database lock contention, and stateful bottlenecks.",
    tools: ["Java", "Concurrency", "Distributed", "Backend"],
    github: "https://github.com/Saidevhack/FlashGate",
    demo: "https://flashgate.saitejaadapa.me/",
    demoLabel: "Live Demo",
  },
  {
    id: "qwen3-8b-cyber-agent",
    title: "Qwen3-8B Cyber Agent",
    category: "LLM Fine-Tuning",
    metric: "80.28% F1",
    metricSub: "2× Tesla T4 QLoRA · 6,500 dialogues",
    steps: ["6.5k Dialogues", "2× T4 QLoRA", "Benchmark"],
    summary:
      "Distributed PyTorch QLoRA fine-tuning across 2× Tesla T4 GPUs with 4-tier zero-leakage decontamination, achieving 80.28% curriculum-weighted F1.",
    tools: ["PyTorch", "QLoRA", "Hugging Face", "Qwen3-8B"],
    github: "https://github.com/Saidevhack/qwen3-8b-offensive-cyber-agent",
    demo: "https://huggingface.co/Saidevhack/qwen3-8b-offensive-cyber-agent-v3",
    demoLabel: "Hugging Face",
  },
  {
    id: "codex-assistant",
    title: "CodexAssistant",
    category: "MCP Gateway · Python",
    metric: "HTTP / SSE",
    metricSub: "Dynamic BM25 tool discovery gateway",
    steps: ["CLI", "SSE Proxy", "BM25", "MCP Tools"],
    summary:
      "Agentic Python MCP tool gateway (Gmail, Telegram, WhatsApp, web search) with dynamic BM25 tool discovery and an OpenAI-compatible HTTP/SSE proxy.",
    tools: ["Python", "MCP", "BM25", "HTTP/SSE"],
    github: "https://github.com/Saidevhack/codexAssistant",
    demo: null,
  },
  {
    id: "devbridge-ide",
    title: "DevBridge IDE",
    category: "Full-Stack · -20% Latency",
    steps: ["Monaco", "STOMP/WS", "Spring Boot", "PG"],
    summary:
      "Real-time collaborative code editor where delta-queue synchronization reduced editing latency by 20% across concurrent developer sessions.",
    tools: ["Java 17", "Spring Boot", "WebSockets", "React"],
    github: "https://github.com/Saidevhack/DevBridgeIde",
    demo: "https://dev-bridge-ide.vercel.app/",
    demoLabel: "Live Demo",
    image: devbridgePreview,
    imageWidth: 828,
    imageHeight: 390,
    imageAlt: "DevBridge IDE — real-time collaborative code editor preview",
  },
  {
    id: "careernexus",
    title: "CareerNexus",
    category: "Full-Stack · Live",
    steps: ["React", "Spring Security", "PostgreSQL"],
    summary:
      "Multi-repo campus recruitment and placement platform with WebSockets, Docker, and AI-powered document processing.",
    tools: ["Spring Boot", "PostgreSQL", "Docker", "WebSockets"],
    github: "https://github.com/CareerNexus-Platform",
    demo: "https://carrernexus-c413a.web.app/",
    demoLabel: "Live Demo",
    image: careernexusPreview,
    imageWidth: 828,
    imageHeight: 390,
    imageAlt: "CareerNexus — campus recruitment and placement platform preview",
  },
];

export default function Projects() {
  const { effectiveReduced } = useMotionPreferences();
  return (
    <Reveal
      tabIndex={-1}
      id="projects"
      className="max-w-[1152px] mx-auto px-6 py-[clamp(3.5rem,7vw,6rem)]"
      aria-labelledby="projects-title"
    >
      <div className="flex flex-wrap items-end justify-between gap-3 mb-7">
        <h2
          id="projects-title"
          className="m-0 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.12] tracking-[-0.035em] text-text text-balance"
        >
          Projects
        </h2>
        <span className="font-mono text-[0.76rem] text-muted">
          6 selected builds
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project, idx) => (
          <motion.article
            key={project.id}
            id={project.id}
            aria-labelledby={`${project.id}-title`}
            initial={effectiveReduced ? false : { opacity: 0, y: 16 }}
            whileInView={effectiveReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={effectiveReduced ? { duration: 0 } : { duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="group flex flex-col overflow-hidden rounded-card border border-border-subtle bg-surface/90 backdrop-blur-sm shadow-[0_12px_32px_rgba(0,0,0,0.14)]"
          >
            {/* Visual preview: real screenshot or styled pipeline diagram */}
            <div className="relative aspect-[16/9] w-full flex items-center justify-center overflow-hidden border-b border-border-subtle bg-inset">
              {project.image ? (
                <>
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-surface/40 via-transparent to-transparent pointer-events-none"
                  />
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2.5 px-4 text-center bg-[radial-gradient(color-mix(in_srgb,var(--color-border)_30%,transparent)_1px,transparent_1px)] [background-size:16px_16px]">
                  <p className="m-0 font-mono text-[clamp(1.25rem,2vw,1.65rem)] font-bold tracking-[-0.03em] text-accent-strong">
                    {project.metric}
                  </p>
                  <p className="m-0 text-[0.76rem] text-muted max-w-[26ch]">
                    {project.metricSub}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-1 mt-0.5">
                    {project.steps.map((step, i) => (
                      <div key={step} className="inline-flex items-center gap-1">
                        {i > 0 && (
                          <span aria-hidden="true" className="text-accent font-mono text-[0.66rem]">
                            &rarr;
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded border border-border-subtle bg-surface/95 text-copy font-mono text-[0.64rem]">
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-0.5 rounded-full border border-border-subtle/90 bg-surface/90 backdrop-blur-sm text-accent-strong font-mono text-[0.7rem] font-medium">
                {project.category}
              </span>
            </div>

            {/* Content body */}
            <div className="flex flex-col flex-1 justify-between p-5">
              <div>
                <h3
                  id={`${project.id}-title`}
                  className="m-0 text-[1.12rem] font-bold tracking-[-0.02em] text-text"
                >
                  {project.title}
                </h3>
                <p className="mt-2 mb-0 text-copy text-[0.87rem] leading-[1.55]">
                  {project.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-4">
                <ul
                  className="flex flex-wrap gap-1.5 m-0 p-0 list-none"
                  aria-label="Technologies used"
                >
                  {project.tools.map((tool) => (
                    <li
                      key={tool}
                      className="px-2 py-0.5 rounded-md border border-border-subtle/80 bg-raised text-copy font-mono text-[0.72rem]"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-border-subtle/80 text-[0.84rem] font-medium">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub (opens in a new tab)`}
                    className="inline-flex items-center gap-1.5 text-copy hover:text-accent-strong transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowIcon direction="diagonal" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} ${project.demoLabel} (opens in a new tab)`}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border-subtle bg-raised text-text hover:border-accent hover:text-accent-strong text-[0.78rem] font-semibold transition-colors"
                    >
                      <span>{project.demoLabel}</span>
                      <ArrowIcon direction="diagonal" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Reveal>
  );
}
