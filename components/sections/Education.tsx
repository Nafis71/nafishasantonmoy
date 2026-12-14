import Reveal from "@/components/ui/Reveal";
import SectionGhost from "@/components/ui/SectionGhost";
import { education } from "@/data/education";

export default function Education() {
  return (
    <section id="education">
      <SectionGhost text="EDUCATION" />
      <Reveal>
        <div className="eyebrow mono">{"// education"}</div>
        <h2 className="edu-title">Foundations.</h2>
      </Reveal>
      <div className="edu-grid">
        {education.map((item, i) => (
          <Reveal key={item.title} className="edu-tile" delay={i * 0.1}>
            <span className="tl-date mono">
              {item.start} – {item.end}
            </span>
            <h3>{item.title}</h3>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="tl-company mono"
            >
              {item.org}
            </a>
            <p className="lbl">{item.place}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
