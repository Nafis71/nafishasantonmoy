import Image from "next/image";
import { BlurFade } from "@/components/magicui/blur-fade";
import { MagicCard } from "@/components/magicui/magic-card";
import Parallax from "@/components/interaction/Parallax";
import ScrambleText from "@/components/ui/ScrambleText";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects">
      <Parallax speed={0.04}>
        <BlurFade>
          <div className="eyebrow mono">{"// 03 work"}</div>
          <ScrambleText text="Shipped. Live. Used." />
        </BlurFade>
      </Parallax>

      <div className="proj-list">
        {projects.map((p, index) => (
          <Parallax
            key={p.title}
            className="proj-wrap"
            speed={index % 2 === 0 ? 0.03 : 0.055}
          >
            <BlurFade delay={index * 0.05} yOffset={26}>
            <MagicCard className="proj" glow="rgba(var(--rgb), 0.14)">
              <span className="proj-index mono" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="proj-info">
                <span className="pill mono">{p.stack.join(" · ")}</span>
                <h3>{p.title}</h3>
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
              <div className="shots">
                {p.images.length > 0
                  ? p.images.map((src, i) => (
                      <div className="shot" key={src}>
                        <Image
                          src={src}
                          alt={`${p.title} app screenshot ${i + 1}`}
                          width={p.imageWidth}
                          height={p.imageHeight}
                          sizes="(max-width: 760px) 26vw, 110px"
                        />
                      </div>
                    ))
                  : Array.from({ length: 3 }, (_, i) => (
                      <div
                        className="shot shot-placeholder"
                        key={i}
                        aria-hidden="true"
                      >
                        <span className="mono">{p.title.slice(0, 2)}</span>
                      </div>
                    ))}
              </div>
            </MagicCard>
            </BlurFade>
          </Parallax>
        ))}
      </div>
    </section>
  );
}
