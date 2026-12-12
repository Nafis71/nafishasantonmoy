import Image from "next/image";
import TypedLines from "@/components/ui/TypedLines";

export default function Hero() {
  return (
    <div className="hero">
      <div>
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
      </div>

      <div className="stage enter enter-stage">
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
      </div>
    </div>
  );
}
