import Reveal from "@/components/ui/Reveal";
import ScrambleText from "@/components/ui/ScrambleText";
import TimelineProgress from "./TimelineProgress";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience">
      <Reveal>
        <div className="eyebrow mono">{"// 02 experience"}</div>
        <ScrambleText text="Building, shipping, iterating." />
      </Reveal>

      <div className="timeline">
        <TimelineProgress />
        {experience.map((exp, i) => (
          <Reveal
            key={`${exp.role}-${exp.start}`}
            className={`tl-item ${i % 2 === 0 ? "rv-left" : "rv-right"}`}
          >
            <div
              className={`tl-node ${exp.end === "Present" ? "tl-node-live" : ""}`}
              aria-hidden="true"
            />
            <div className="tl-card">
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
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
