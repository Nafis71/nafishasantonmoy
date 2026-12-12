import GlassTile from "@/components/ui/GlassTile";
import CountUp from "@/components/ui/CountUp";
import ScrambleText from "@/components/ui/ScrambleText";
import Pill from "@/components/ui/Pill";
import Reveal from "@/components/ui/Reveal";
import { skillGroups, stats } from "@/data/skills";

const paragraphs = [
  "I'm a Flutter Developer at Divergent Technologies Ltd. in Dhaka, Bangladesh, passionate about building high-performance, scalable, and beautifully designed mobile applications.",
  "With nearly 3 years of professional experience across mobile and full-stack projects, I specialize in developing robust cross-platform apps using Flutter and Dart, with a strong focus on maintainable architecture, performance optimization, and smooth user experiences. I enjoy transforming complex product ideas into pixel-perfect interfaces and reliable production systems.",
  "In my work, I focus on writing clean and scalable code using Clean and Feature-First Architecture, Repository Patterns, and modern state management solutions like Riverpod, Bloc, GetX, and Provider. I also work across the stack with Node.js, Next.js, NestJS, and Express.js, integrating REST APIs, Firebase services, real-time systems, and databases such as PostgreSQL, MySQL, Redis, and SQLite.",
  "Throughout my career, I have contributed to multiple production apps including marketplaces, audiobook and podcast platforms, AI-powered products, productivity tools, and pet care ecosystems, managing everything from feature development and architecture design to Play Store and App Store releases.",
  "Beyond coding, I enjoy continuously improving my craft, exploring AI-assisted engineering workflows, and building products that solve real problems. My goal is to grow into a senior mobile engineer who builds scalable products used by millions of people.",
];

export default function About() {
  return (
    <section id="about">
      <Reveal>
        <div className="eyebrow mono">{"// 01 about"}</div>
        <ScrambleText text="Engineering that feels effortless." />
      </Reveal>

      <Reveal className="about-copy">
        {paragraphs.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </Reveal>

      <div className="bento">
        {stats.map((s) => (
          <GlassTile key={s.label}>
            <CountUp to={s.to} suffix={s.suffix} />
            <div className="lbl">{s.label}</div>
          </GlassTile>
        ))}

        {skillGroups.map((group) => (
          <GlassTile key={group.label} className="w2">
            <h3 className="mono">{group.label.toUpperCase()}</h3>
            <div className="pills">
              {group.items.map((item) => (
                <Pill key={item}>{item}</Pill>
              ))}
            </div>
          </GlassTile>
        ))}

        <GlassTile className="w2 tile-cta">
          <h3 className="mono">HAVE A PROJECT IN MIND?</h3>
          <p className="lbl">Let&apos;s build it together.</p>
          <a href="#contact" className="btn p tile-cta-btn">
            Let&apos;s Talk →
          </a>
        </GlassTile>
      </div>
    </section>
  );
}
