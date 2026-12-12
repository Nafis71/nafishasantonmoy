import Parallax from "@/components/interaction/Parallax";
import { marquee } from "@/data/skills";

export default function Marquee() {
  const items = [...marquee, ...marquee];

  return (
    <Parallax className="marquee" speed={0.04} ariaHidden>
      <div className="track mono">
        {items.map((item, i) => (
          <span key={`${item}-${i}`}>{item}</span>
        ))}
      </div>
    </Parallax>
  );
}
