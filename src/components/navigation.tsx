"use client";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { links } from "@/content/site";
export default function Navigation() {
  const [open, toggle] = useState(false);
  const [active, setActive] = useState("home");
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll("main > section[id]"),
    ).reverse();
    const track = () => {
      const atEnd =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.find(
        (el) =>
          el.getBoundingClientRect().top <= Math.max(100, innerHeight * 0.32),
      );
      setActive(atEnd ? "contact" : (current?.id ?? "home"));
    };
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const desktop = matchMedia("(min-width: 761px)");
    const close = () => toggle(false);
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Element && !event.target.closest("header"))
        close();
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        toggle(false);
        trigger.current?.focus();
      }
    };
    desktop.addEventListener("change", close);
    window.addEventListener("pointerdown", outside);
    window.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("pointerdown", outside);
      window.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <div className="wrap bar">
        <a
          href="#home"
          className="brand"
          aria-label="Bhagirath Halder home"
          onClick={() => toggle(false)}
        >
          <span>&lt;</span>BH<span>/&gt;</span>
        </a>
        <button
          className="menu"
          ref={trigger}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="links"
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="links" className={open ? "open" : ""}>
          {links.map((name) => (
            <a
              key={name}
              aria-current={
                active === name.toLowerCase() ? "location" : undefined
              }
              onClick={() => toggle(false)}
              href={"#" + name.toLowerCase()}
            >
              {name}
            </a>
          ))}
        </nav>
        <a
          className="talk"
          href="#contact"
          aria-current={active === "contact" ? "location" : undefined}
          onClick={() => toggle(false)}
        >
          Let’s talk <ArrowUpRight size={18} />
        </a>
      </div>
    </header>
  );
}
