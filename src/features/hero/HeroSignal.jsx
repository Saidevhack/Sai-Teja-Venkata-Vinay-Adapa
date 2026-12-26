import { useEffect, useRef, useState } from "react";
import { useMotionPreferences } from "../../motion/motion-context";
import { useTheme } from "../../theme/theme-context";
import { RESPONSES } from "./draw-signal";

function matchIntent(input) {
  const q = input.toLowerCase();
  if (/project|build|repo|portfolio|flashgate|autoauth|qwen|devbridge|careernexus|codex/.test(q)) {
    return {
      reply: ["6 builds: AutoAuth, FlashGate,", "Qwen3-8B, DevBridge & more."],
      section: "projects",
    };
  }
  if (/skill|stack|tech|java|spring|react|python|postgres|fastapi|docker|aws/.test(q)) {
    return {
      reply: ["Java, Spring Boot, React,", "PostgreSQL, Python & FastAPI."],
      section: "about",
    };
  }
  if (/about|edu|college|degree|btech|b\.tech|kakinada|2026|who/.test(q)) {
    return {
      reply: ["B.Tech CSE '26 @ Kakinada.", "Full-Stack & Backend focused."],
      section: "about",
    };
  }
  if (/exp|work|intern|job|company|supercommands|career/.test(q)) {
    return {
      reply: ["Software Dev @ SuperCommands", "Nov 2025 – Nov 2026 (1 yr)."],
      section: "experience",
    };
  }
  if (/contact|email|hire|reach|talk|message|mail/.test(q)) {
    return {
      reply: ["Opening Contact section —", "or email teja90226@gmail."],
      section: "contact",
    };
  }
  if (/resume|cv/.test(q)) {
    return {
      reply: ["Scroll to Contact to request", "or email teja90226@gmail."],
      section: "contact",
    };
  }
  if (/home|top|up/.test(q)) {
    return { reply: ["Back at the top!", "Ask about any section."], section: "home" };
  }
  if (/hi|hello|hey/.test(q)) {
    return {
      reply: ["Hey! Try: projects, skills,", "about, experience, or contact."],
      section: null,
    };
  }
  return {
    reply: ["Try: projects, skills,", "about, experience, or contact."],
    section: null,
  };
}

export default function HeroSignal() {
  const canvas = useRef(null);
  const pointer = useRef({ x: 0, y: 0, energy: 0 });
  const dragStart = useRef(null);
  const signal = useRef({
    prompt: "Say about u",
    response: RESPONSES[0],
    sent: -Infinity,
  });
  const refresh = useRef(null);
  const [input, setInput] = useState("");
  const { effectiveReduced } = useMotionPreferences();
  const { theme } = useTheme();

  useEffect(() => {
    const surface = canvas.current;
    const styles = getComputedStyle(surface);
    const colors = Object.fromEntries(
      ["accent", "border", "surface", "raised", "inset", "text", "muted"]
        .map(name => [name, styles.getPropertyValue("--color-" + name).trim()])
    );
    colors.bright = styles.getPropertyValue("--color-accent-strong").trim();
    let scene;
    let frame;
    let disposed = false;
    const start = performance.now();
    function draw(now) {
      if (!scene) return;
      const { sent, response, prompt } = signal.current;
      const age = effectiveReduced && Number.isFinite(sent) ? Infinity : now - sent;
      const position = effectiveReduced ? { x: 0, y: 0, energy: 0 } : pointer.current;
      scene.render(position, effectiveReduced ? 0 : now - start, age, response, prompt);
      if (!effectiveReduced) frame = requestAnimationFrame(draw);
    }
    function resize() {
      if (!scene) return;
      const { width, height } = surface.getBoundingClientRect();
      scene.resize(width, height, devicePixelRatio || 1);
      cancelAnimationFrame(frame);
      draw(performance.now());
    }
    const observer = new ResizeObserver(resize);
    observer.observe(surface);
    refresh.current = resize;
    import("./hero-world").then(({ createHeroWorld }) => {
      if (disposed) return;
      scene = createHeroWorld(surface, colors, theme === "light");
      resize();
    }).catch(() => {});
    return () => {
      disposed = true;
      refresh.current = null;
      observer.disconnect();
      cancelAnimationFrame(frame);
      scene?.dispose();
    };
  }, [effectiveReduced, theme]);

  function followPointer(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    pointer.current = {
      x: (event.clientX - bounds.left) / bounds.width * 2 - 1,
      y: (event.clientY - bounds.top) / bounds.height * 2 - 1,
      energy: 1,
    };
  }
  function clearPointer() { pointer.current = { x: 0, y: 0, energy: 0 }; }
  function sendSignal(customPrompt) {
    const prompt = (customPrompt ?? "").trim() || signal.current.prompt;
    const matched = customPrompt ? matchIntent(prompt) : null;
    const response = matched ? matched.reply : RESPONSES[signal.current.response === RESPONSES[0] ? 1 : 0];
    signal.current = { prompt, response, sent: performance.now() };
    if (effectiveReduced) refresh.current?.();
    if (matched?.section) {
      setTimeout(() => {
        document.getElementById(matched.section)?.scrollIntoView({ behavior: effectiveReduced ? "auto" : "smooth" });
      }, 900);
    }
  }
  function handlePointerDown(event) {
    dragStart.current = { x: event.clientX, y: event.clientY };
    followPointer(event);
  }
  function handlePointerUp(event) {
    if (!dragStart.current) return;
    const moved = Math.hypot(event.clientX - dragStart.current.x, event.clientY - dragStart.current.y);
    dragStart.current = null;
    if (moved < 6) sendSignal();
  }
  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    sendSignal(trimmed);
    setInput("");
  }

  return (
    <div className="min-w-0 w-full max-w-[50rem] justify-self-center md:justify-self-end">
      <div
        className="relative block w-full aspect-[1.14] rounded-card cursor-grab active:cursor-grabbing"
        onPointerMove={followPointer}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={clearPointer}
        onPointerCancel={clearPointer}
      >
        <canvas
          ref={canvas}
          aria-label="Interactive 3D hero scene. Drag to rotate, click to send a request."
          className="block absolute inset-0 w-full h-full touch-none"
        />
      </div>
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 max-w-[26rem] mx-auto -mt-3 px-2 py-1.5 rounded-full border border-border-subtle bg-surface/90 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.22)] focus-within:border-accent transition-colors"
      >
        <input
          id="hero-signal-input"
          name="signal"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Try: projects, skills, about, experience, contact..."
          aria-label="Send a message to the 3D AI monitor"
          className="flex-1 min-w-0 bg-transparent px-2.5 text-[0.84rem] text-text placeholder:text-muted focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="inline-flex flex-none items-center justify-center w-8 h-8 rounded-full bg-primary text-accent-ink font-bold text-[0.9rem] cursor-pointer hover:bg-primary-hover transition-colors"
        >
          ↑
        </button>
      </form>
      <p className="mt-2 mb-0 text-center text-muted/80 text-[0.75rem]">
        Illustrative demo only &mdash; not connected to a live model.
      </p>
    </div>
  );
}
