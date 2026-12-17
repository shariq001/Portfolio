"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Shared";
export default function Header() {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setLight(root.classList.contains("light"));
    sync();
    const pages = Array.from(document.querySelectorAll("#home,section"));
    const anchors = nav.current!.querySelectorAll("a");
    const progress = document.getElementById("progress")!;
    function scroll() {
      const active =
        pages
          .filter((p) => p.getBoundingClientRect().top < innerHeight * 0.35)
          .pop() || pages[0];
      anchors.forEach((a) => {
        const current = a.hash === "#" + active.id;
        a.classList.toggle("active", current);
        if (current) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
      progress.style.width =
        Math.min(
          100,
          Math.max(
            0,
            (100 * scrollY) / Math.max(1, root.scrollHeight - innerHeight),
          ),
        ) + "%";
    }
    const size = new ResizeObserver(scroll);
    size.observe(document.body);
    addEventListener("scroll", scroll, { passive: true });
    addEventListener("resize", scroll);
    scroll();
    const desktop = matchMedia("(max-width:910px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    function outside(e: Event) {
      if (
        !menu.current?.contains(e.target as Node) &&
        !nav.current?.contains(e.target as Node)
      ) {
        if (e.type === "click" && nav.current?.contains(document.activeElement))
          menu.current?.focus({ preventScroll: true });
        close();
      }
    }
    document.addEventListener("click", outside);
    document.addEventListener("focusin", outside);
    const observer =
      typeof IntersectionObserver === "function"
        ? new IntersectionObserver((entries) =>
            entries.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add("enter");
                observer?.unobserve(e.target);
              }
            }),
          )
        : null;
    document
      .querySelectorAll(
        ".lead,.timeline article,.goal,.credentials article,.stack article,form,.heading",
      )
      .forEach((el) => observer?.observe(el));
    return () => {
      size.disconnect();
      observer?.disconnect();
      removeEventListener("scroll", scroll);
      removeEventListener("resize", scroll);
      desktop.removeEventListener("change", close);
      document.removeEventListener("click", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    nav.current?.querySelector("a")?.focus({ preventScroll: true });
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        menu.current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  function theme() {
    const next = document.documentElement.classList.toggle("light");
    setLight(next);
    try {
      localStorage.msStudioTheme = next ? "light" : "dark";
    } catch {}
  }
  return (
    <header>
      <div className="wrap row spread">
        <a className="brand" href="#home" aria-label="Shariq home">
          <svg aria-hidden="true" viewBox="0 0 34 34">
            <path d="M3 25L12 7 17 17 22 7H32L27 15H21L26 26H15L12 20 9 26H3" />
          </svg>
          Shariq<em>.</em>
        </a>
        <nav
          ref={nav}
          id="navigation"
          className={open ? "open" : ""}
          aria-label="Main"
        >
          {["Home", "Work", "Experience", "About", "Education", "Stack"].map(
            (label) => (
              <a
                key={label}
                href={"#" + label.toLowerCase()}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ),
          )}
        </nav>
        <div className="row">
          <button
            className="circle"
            id="theme"
            aria-label={light ? "Use dark theme" : "Use light theme"}
            onClick={theme}
          >
            <Icon name={light ? "moon" : "sun"} />
          </button>
          <a className="btn" href="#contact">
            Let’s talk <Icon name="arrow" />
          </a>
          <button
            ref={menu}
            id="menu"
            className="circle"
            aria-label="Menu"
            aria-controls="navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Icon name="menu" />
          </button>
        </div>
      </div>
      <div id="progress" />
    </header>
  );
}
