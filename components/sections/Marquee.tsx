import { marquee } from "@/data/skills";

export default function Marquee() {
  const items = [...marquee, ...marquee];

  return (
    <div className="marquee" aria-hidden="true" data-parallax="0.04">
      <div className="track mono">
        {items.map((item, i) => (
          <span key={`${item}-${i}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}
