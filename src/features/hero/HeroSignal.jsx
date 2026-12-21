import "../../styles/hero-signal.css";
import { useEffect, useRef } from "react";
import { useMotionPreferences } from "../../motion/motion-context";
import { useTheme } from "../../theme/theme-context";
import { RESPONSES } from "./draw-signal";

export default function HeroSignal() {
  const canvas = useRef(null);
  const pointer = useRef({ x: 0, y: 0, energy: 0 });
  const signal = useRef({ mode: 0, sent: -Infinity });
  const refresh = useRef(null);
  const { effectiveReduced } = useMotionPreferences();
  const { theme } = useTheme();

  useEffect(() => {
    const surface = canvas.current;
    const styles = getComputedStyle(surface);
    const colors = Object.fromEntries(["accent", "border", "surface", "raised", "inset", "text", "muted"]
      .map(name => [name, styles.getPropertyValue("--color-" + name).trim()]));
    colors.bright = styles.getPropertyValue("--color-accent-strong").trim();
    let scene;
    let frame;
    let disposed = false;
    const start = performance.now();
    function draw(now) {
      if (!scene) return;
      const { sent, mode } = signal.current;
      const age = effectiveReduced && Number.isFinite(sent) ? Infinity : now - sent;
      const position = effectiveReduced ? { x: 0, y: 0, energy: 0 } : pointer.current;
      scene.render(position, effectiveReduced ? 0 : now - start, age, RESPONSES[mode]);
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
    pointer.current = { x: (event.clientX - bounds.left) / bounds.width * 2 - 1,
      y: (event.clientY - bounds.top) / bounds.height * 2 - 1, energy: 1 };
  }
  function clearPointer() { pointer.current = { x: 0, y: 0, energy: 0 }; }
  function sendSignal() {
    signal.current = { mode: 1 - signal.current.mode, sent: performance.now() };
    if (effectiveReduced) refresh.current?.();
  }
  return (
    <div className="hero-signal">
      <button className="signal-surface" type="button" aria-label="Send a request" aria-describedby="signal-hint"
        onPointerMove={followPointer} onPointerDown={followPointer} onPointerLeave={clearPointer}
        onPointerCancel={clearPointer} onClick={sendSignal}>
        <canvas ref={canvas} aria-hidden="true" />
      </button>
      <p className="signal-hint" id="signal-hint">Move across the mesh. Tap or click to send a request.</p>
    </div>
  );
}
