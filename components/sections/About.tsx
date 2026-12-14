import { BentoGrid } from "@/components/magicui/bento-grid";
import { BlurFade } from "@/components/magicui/blur-fade";
import { MagicCard } from "@/components/magicui/magic-card";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import Parallax from "@/components/interaction/Parallax";
import ScrambleText from "@/components/ui/ScrambleText";
import SectionGhost from "@/components/ui/SectionGhost";
import Pill from "@/components/ui/Pill";
import { skillGroups, stats } from "@/data/skills";

const paragraphs = [
  "I'm a Flutter Developer at Divergent Technologies Ltd. in Dhaka, Bangladesh, passionate about building high-performance, scalable, and beautifully designed mobile applications.",
  "With nearly 3 years of professional experience across mobile and full-stack projects, I specialize in developing robust cross-platform apps using Flutter and Dart, with a strong focus on maintainable architecture, performance optimization, and smooth user experiences. I enjoy transforming complex product ideas into pixel-perfect interfaces and reliable production systems.",
  "In my work, I focus on writing clean and scalable code using Clean and Feature-First Architecture, Repository Patterns, and modern state management solutions like Riverpod, Bloc, GetX, and Provider. I also work across the stack with Node.js, Next.js, NestJS, and Express.js, integrating REST APIs, Firebase services, real-time systems, and databases such as PostgreSQL, MySQL, Redis, and SQLite.",
  "Throughout my career, I have contributed to multiple production apps including marketplaces, audiobook and podcast platforms, AI-powered products, productivity tools, and pet care ecosystems, managing everything from feature development and architecture design to Play Store and App Store releases.",
  "Beyond coding, I enjoy continuously improving my craft, exploring AI-assisted engineering workflows, and building products that solve real problems. My goal is to grow into a senior mobile engineer who builds scalable products used by millions of people.",
];

const orbitChips = [
  { label: "Flutter", className: "orbit-chip-1" },
  { label: "Riverpod", className: "orbit-chip-2" },
  { label: "Node.js", className: "orbit-chip-3" },
  { label: "Firebase", className: "orbit-chip-4" },
  { label: "Clean Arch", className: "orbit-chip-5" },
  { label: "Next.js", className: "orbit-chip-6" },
];

export default function About() {
  const [lead, ...rest] = paragraphs;

  return (
    <section id="about" className="about-section">
      <SectionGhost text="ABOUT" />
      <Parallax speed={0.035}>
        <BlurFade>
          <div className="eyebrow mono">{"// 01 about"}</div>
          <ScrambleText text="Engineering that feels effortless." />
        </BlurFade>
      </Parallax>

      <Parallax className="about-hero" speed={0.055}>
        <BlurFade className="about-lead" delay={0.05}>
          <p>{lead}</p>
        </BlurFade>

        <div className="about-orbit" aria-hidden="true">
          <div className="orbit-ring orbit-ring-1">
            <i />
          </div>
          <div className="orbit-ring orbit-ring-2">
            <i />
          </div>
          <div className="orbit-ring orbit-ring-3">
            <i />
          </div>
          {orbitChips.map((chip) => (
            <span key={chip.label} className={`orbit-chip mono ${chip.className}`}>
              {chip.label}
            </span>
          ))}
          <div className="orbit-core">
            <span className="mono">&lt;NHT/&gt;</span>
            <small className="mono">mobile engineer</small>
          </div>
        </div>
      </Parallax>

      <Parallax className="about-log" speed={0.025}>
        {rest.map((p, i) => (
          <BlurFade key={p.slice(0, 24)} className="about-log-line" delay={i * 0.06}>
            <span className="mono about-log-index">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p>{p}</p>
          </BlurFade>
        ))}
      </Parallax>

      <Parallax speed={0.02}>
        <BentoGrid>
        {stats.map((s) => (
          <MagicCard key={s.label} className="bento-stat" tilt>
            <NumberTicker
              value={s.to}
              suffix={s.suffix}
              decimals={Number.isInteger(s.to) ? 0 : 1}
              className="num"
            />
            <div className="lbl">{s.label}</div>
          </MagicCard>
        ))}

        {skillGroups.map((group) => (
          <MagicCard key={group.label} className="bento-skills bento-span-2" tilt>
            <h3 className="mono">{group.label.toUpperCase()}</h3>
            <div className="pills">
              {group.items.map((item) => (
                <Pill key={item}>{item}</Pill>
              ))}
            </div>
          </MagicCard>
        ))}

        <MagicCard className="bento-cta bento-span-2" tilt>
          <h3 className="mono">HAVE A PROJECT IN MIND?</h3>
          <p className="lbl">Let&apos;s build it together.</p>
          <ShimmerButton href="#contact" className="tile-cta-btn">
            Let&apos;s Talk →
          </ShimmerButton>
        </MagicCard>
        </BentoGrid>
      </Parallax>
    </section>
  );
}
