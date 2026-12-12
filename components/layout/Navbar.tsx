"use client";

import { useEffect, useState } from "react";
import { nav } from "@/data/site";
import ThemeControls from "@/components/controls/ThemeControls";

export default function Navbar() {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const sections = nav
      .map((n) => document.querySelector(n.href))
      .filter((el): el is Element => el !== null);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <nav className="enter enter-nav" aria-label="Main">
      <a href="#" className="logo mono" aria-label="Nafis Hasan Tonmoy — home">
        <span className="status-dot" aria-hidden="true" />
        &lt;NHT/&gt;
      </a>
      <div className="links">
        {nav.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={active === link.href ? "nav-active" : ""}
          >
            {link.label}
          </a>
        ))}
        <ThemeControls />
        <a href="#contact" className="cta">
          Hire Me
        </a>
      </div>
    </nav>
  );
}
