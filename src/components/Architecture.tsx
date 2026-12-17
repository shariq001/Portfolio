"use client";
import { useEffect, useRef, useState } from "react";
import { render } from "../lib/scene";
import { Icon } from "./Shared";

export default function Architecture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const element = canvas.current!;
    const ctx = element.getContext("2d");
    if (!ctx) return;
    let time = 0,
      ax = 0,
      ay = 0,
      dx = 0,
      dy = 0,
      last = 0,
      frame = 0,
      glow = 0,
      visible = true,
      disposed = false;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(pointer:fine)");
    const stopped = () => root.classList.contains("stop");
    function preference() {
      root.classList.toggle("stop", reduced.matches);
      setPaused(reduced.matches);
    }
    preference();
    function draw() {
      if (!disposed && ctx)
        render(ctx, time, ax, ay, root.classList.contains("light"));
    }
    function fit() {
      const width = Math.round(
        element.clientWidth * Math.min(devicePixelRatio, 2),
      );
      if (element.width !== width) {
        element.width = width;
        element.height = Math.round((width * 580) / 680);
      }
      draw();
    }
    function tick(now: number) {
      if (!last) last = now;
      if (now - last > 32) {
        time += Math.min(0.05, (now - last) / 1000);
        last = now;
        ax += (dx - ax) * 0.09;
        ay += (dy - ay) * 0.09;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function update() {
      cancelAnimationFrame(frame);
      last = 0;
      if (stopped()) leave();
      else if (visible && !document.hidden) frame = requestAnimationFrame(tick);
    }
    function pointer(e: PointerEvent) {
      if (stopped() || !fine.matches || e.pointerType === "touch") return;
      dx = (2 * e.clientX) / innerWidth - 1;
      dy = (2 * e.clientY) / innerHeight - 1;
      if (!glow)
        glow = requestAnimationFrame(() => {
          if (!root.hasAttribute("data-pointer")) root.dataset.pointer = "";
          root.style.setProperty(
            "--cursor",
            ((dx + 1) * innerWidth) / 2 +
              "px " +
              ((dy + 1) * innerHeight) / 2 +
              "px",
          );
          glow = 0;
        });
    }
    function leave() {
      cancelAnimationFrame(glow);
      glow = 0;
      delete root.dataset.pointer;
    }
    const resize = new ResizeObserver(fit);
    resize.observe(element);
    const view =
      typeof IntersectionObserver === "function"
        ? new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            update();
          })
        : null;
    view?.observe(element);
    const classes = new MutationObserver(() => {
      draw();
      update();
    });
    classes.observe(root, { attributes: true, attributeFilter: ["class"] });
    document.fonts.ready.then(draw);
    reduced.addEventListener("change", preference);
    document.addEventListener("visibilitychange", update);
    addEventListener("resize", fit);
    addEventListener("pointermove", pointer, { passive: true });
    root.addEventListener("pointerleave", leave);
    addEventListener("blur", leave);
    fit();
    update();
    return () => {
      disposed = true;
      root.style.removeProperty("--cursor");
      cancelAnimationFrame(frame);
      leave();
      resize.disconnect();
      view?.disconnect();
      classes.disconnect();
      reduced.removeEventListener("change", preference);
      document.removeEventListener("visibilitychange", update);
      removeEventListener("resize", fit);
      removeEventListener("pointermove", pointer);
      root.removeEventListener("pointerleave", leave);
      removeEventListener("blur", leave);
    };
  }, []);
  return (
    <div className="visual">
      <svg className="orbits" viewBox="0 0 680 580" aria-hidden="true">
        <circle cx="340" cy="290" r="260" opacity=".28" strokeDasharray="1 8" />
        <circle cx="340" cy="290" r="231" opacity=".13" />
        <g>
          <circle
            cx="340"
            cy="290"
            r="272"
            strokeDasharray="103 245 2 35 2 458"
            opacity=".43"
          />
          <circle cx="612" cy="290" r="3" fill="var(--a)" stroke="none" />
          <circle cx="68" cy="290" r="3" fill="var(--c)" stroke="none" />
        </g>
        <g stroke="var(--c)">
          <circle
            cx="340"
            cy="290"
            r="246"
            strokeDasharray="230 540"
            opacity=".38"
          />
          <circle cx="340" cy="44" r="3" fill="var(--b)" stroke="none" />
        </g>
      </svg>
      <canvas
        ref={canvas}
        role="img"
        aria-label="Animated layers of an agent system connected through MCP to data"
      />
      <div className="row controls mono">
        <span className="dot" />
        Agent architecture
        <button
          className="circle"
          id="pause"
          aria-label={paused ? "Play motion" : "Pause motion"}
          onClick={() => {
            const stop = document.documentElement.classList.toggle("stop");
            document.documentElement.classList.toggle("playing", !stop);
            setPaused(stop);
          }}
        >
          <Icon name={paused ? "play" : "pause"} />
        </button>
      </div>
    </div>
  );
}
