import type { CSSProperties } from "react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { MagicCard } from "@/components/magicui/magic-card";
import Parallax from "@/components/interaction/Parallax";
import ScrambleText from "@/components/ui/ScrambleText";
import TimelineProgress from "./TimelineProgress";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience">
      <Parallax speed={0.04}>
        <BlurFade>
          <div className="eyebrow mono">{"// 02 experience"}</div>
          <ScrambleText text="Building, shipping, iterating." />
        </BlurFade>
      </Parallax>

      <Parallax className="section-ghost" speed={0.1} ariaHidden>
        <span className="mono">EXPERIENCE</span>
      </Parallax>

      <div className="timeline">
        <TimelineProgress />
        {experience.map((exp, i) => (
          <div
            key={`${exp.role}-${exp.start}`}
            className="tl-sticky"
            style={{ "--i": i } as CSSProperties}
          >
            <div
              className={`tl-node ${exp.end === "Present" ? "tl-node-live" : ""}`}
              aria-hidden="true"
            />
            <MagicCard className="tl-card tl-card-immersive">
              <div className="tl-index mono" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="tl-top">
                <h3>{exp.role}</h3>
                <span className="tl-date mono">
                  {exp.start} –{" "}
                  {exp.end === "Present" ? (
                    <em className="present">Present</em>
                  ) : (
                    exp.end
                  )}
                </span>
              </div>
              <a
                className="tl-company mono"
                href={exp.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {exp.company}
              </a>
              <p>{exp.summary}</p>
            </MagicCard>
          </div>
        ))}
      </div>
    </section>
  );
}
