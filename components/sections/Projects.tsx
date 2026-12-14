"use client";

import { useState } from "react";
import Image from "next/image";
import { BlurFade } from "@/components/magicui/blur-fade";
import Parallax from "@/components/interaction/Parallax";
import ScrambleText from "@/components/ui/ScrambleText";
import SectionGhost from "@/components/ui/SectionGhost";
import { projects } from "@/data/projects";

export default function Projects() {
  const [active, setActive] = useState(0);

  return (
    <section id="projects">
      <SectionGhost text="WORK" />
      <Parallax speed={0.04}>
        <BlurFade>
          <div className="eyebrow mono">{"// 03 work"}</div>
          <ScrambleText text="Shipped. Live. Used." />
        </BlurFade>
      </Parallax>

      <div className="proj-rail">
        {projects.map((p, index) => {
          const open = active === index;
          return (
            <article
              key={p.title}
              className={`proj-card${open ? " is-open" : ""}`}
              onMouseEnter={() => setActive(index)}
              onClick={() => setActive(index)}
              onFocus={() => setActive(index)}
              tabIndex={0}
            >
              <span className="proj-index mono" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="proj-card-shots">
                {p.images.length > 0
                  ? p.images.map((src, i) => (
                      <div className="shot" key={src}>
                        <Image
                          src={src}
                          alt={`${p.title} app screenshot ${i + 1}`}
                          width={p.imageWidth}
                          height={p.imageHeight}
                          sizes="(max-width: 760px) 28vw, 120px"
                          priority={index === 0 && i === 0}
                        />
                      </div>
                    ))
                  : (
                      <div className="shot shot-placeholder" aria-hidden="true">
                        <span className="mono">{p.title.slice(0, 2)}</span>
                      </div>
                    )}
              </div>

              <span className="proj-card-spine" aria-hidden="true">
                {p.title}
              </span>

              <div className="proj-card-copy">
                <p className="proj-card-stack mono">{p.stack.join(" · ")}</p>
                <h3 className="proj-card-title">{p.title}</h3>
                <p>{p.description}</p>
                <div className="stats">
                  {p.badges.map((b) => (
                    <span key={b} className="pill">
                      {b}
                    </span>
                  ))}
                  {p.links?.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pill pill-link"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
