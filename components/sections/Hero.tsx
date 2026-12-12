import Image from "next/image";
import Parallax from "@/components/interaction/Parallax";
import TypedLines from "@/components/ui/TypedLines";
import LocalTime from "@/components/ui/LocalTime";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <div className="hero">
      <span className="hero-side mono" aria-hidden="true">
        {`PORTFOLIO // ${new Date().getFullYear()} // DHAKA`}
      </span>
      <Parallax speed={-0.05}>
        <span className="badge mono">
          <i className="dot" />
          SYSTEM ONLINE · open to work
        </span>
        <h1 className="hero-title">
          <span className="line">
            <span className="line-inner">I build</span>
          </span>
          <span className="line">
            <span className="line-inner grad glitch" data-t="next-gen">
              next-gen
            </span>
          </span>
          <span className="line">
            <span className="line-inner">mobile experiences.</span>
          </span>
        </h1>
        <p className="sub">
          Nafis Hasan — Flutter engineer crafting fast, scalable
          cross-platform apps with clean architecture and 100% crash-free
          releases.
        </p>
        <TypedLines />
        <div className="btns">
          <a href="#projects" className="btn p">
            Explore Projects
          </a>
          <a
            href="/resume.pdf"
            className="btn g"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download Resume ↓
          </a>
        </div>
        <div className="hero-meta mono">
          <span>{site.location}</span>
          <span className="sep" aria-hidden="true" />
          <LocalTime />
          <span className="sep" aria-hidden="true" />
          <span className="available">
            <i className="dot" />
            open to work
          </span>
        </div>
      </Parallax>

      <div className="stage enter enter-stage">
        <Parallax className="stage-parallax" speed={0.1}>
          <div className="ring r1" aria-hidden="true">
            <i />
          </div>
          <div className="ring r2" aria-hidden="true">
            <i />
          </div>
          <div className="portrait">
            <Image
              src="/hero-portrait.png"
              alt="Nafis Hasan Tonmoy"
              width={1043}
              height={1040}
              priority
              className="portrait-img"
            />
          </div>
          <div className="hud-chips mono" aria-hidden="true">
            <span className="hud-chip chip-1">FLUTTER</span>
            <span className="hud-chip chip-2">DART</span>
            <span className="hud-chip chip-3">FIREBASE</span>
            <span className="hud-chip chip-4">CLEAN ARCH</span>
          </div>
        </Parallax>
      </div>

      <div className="scroll-hint mono" aria-hidden="true">
        <span>SCROLL</span>
        <i />
      </div>
    </div>
  );
}
