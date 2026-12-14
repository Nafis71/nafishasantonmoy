import EmailCopy from "@/components/ui/EmailCopy";
import { BlurFade } from "@/components/magicui/blur-fade";
import { MagicCard } from "@/components/magicui/magic-card";
import { Meteors } from "@/components/magicui/meteors";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import Parallax from "@/components/interaction/Parallax";
import SectionGhost from "@/components/ui/SectionGhost";
import { site } from "@/data/site";

export default function Contact() {
  return (
    <section id="contact" className="contact contact-immersive">
      <SectionGhost text="CONTACT" />
      <Meteors number={18} />

      <Parallax speed={0.03}>
        <BlurFade>
          <div className="eyebrow mono contact-eyebrow">{"// 04 contact"}</div>
        </BlurFade>
      </Parallax>

      <Parallax speed={0.05}>
        <BlurFade delay={0.05}>
          <h2>
            Let&apos;s build something{" "}
            <span className="grad">extraordinary.</span>
          </h2>
        </BlurFade>
      </Parallax>

      <Parallax speed={0.06}>
        <BlurFade delay={0.1}>
          <p className="contact-sub">
            Currently available for new opportunities and interesting projects.
            Feel free to reach out through any of these channels.
          </p>
        </BlurFade>
      </Parallax>

      <Parallax className="contact-panel-wrap" speed={0.03}>
        <BlurFade delay={0.15}>
        <MagicCard className="contact-panel" glow="rgba(var(--rgb), 0.2)">
          <div className="contact-actions">
            <ShimmerButton href={`mailto:${site.email}`} className="contact-primary">
              Say Hello
            </ShimmerButton>
            <a
              href={site.linkedin}
              className="btn g"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href={site.github}
              className="btn g"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href={site.leetcode}
              className="btn g"
              target="_blank"
              rel="noopener noreferrer"
            >
              LeetCode
            </a>
            <a
              href={site.facebook}
              className="btn g"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </div>

          <div className="contact-meta mono">
            <EmailCopy email={site.email} />
            <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a>
          </div>
        </MagicCard>
        </BlurFade>
      </Parallax>
    </section>
  );
}
