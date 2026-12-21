import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = cursorRef.current;
    if (!el) return;

    let mx = -100, my = -100, rx = -100, ry = -100;
    let raf = 0;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (rx < -50) { rx = mx; ry = my; }
      el.dataset.visible = "true";
      const interactive = e.target?.closest?.("a, button, [role='button']");
      el.dataset.active = interactive ? "true" : "false";
    };

    const tick = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      el.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onLeave = () => {
      el.dataset.visible = "false";
    };

    const onDown = (e) => {
      const ping = document.createElement("div");
      ping.className = "custom-cursor-ping";
      ping.style.left = `${e.clientX}px`;
      ping.style.top = `${e.clientY}px`;
      document.body.appendChild(ping);
      ping.addEventListener("animationend", () => ping.remove(), { once: true });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div ref={cursorRef} className="server-cursor" aria-hidden="true">
      <svg width="34" height="34" viewBox="6 6 24 24" fill="none">
        <rect x="9" y="8" width="18" height="8" rx="2" className="server-cursor-rack" />
        <circle cx="13" cy="12" r="1.5" className="server-cursor-led server-cursor-led-1" />
        <path d="M17 12h7" className="server-cursor-bar server-cursor-bar-1" />
        <rect x="9" y="18" width="18" height="8" rx="2" className="server-cursor-rack" />
        <circle cx="13" cy="22" r="1.5" className="server-cursor-led server-cursor-led-2" />
        <path d="M17 22h7" className="server-cursor-bar server-cursor-bar-2" />
      </svg>
    </div>
  );
}
