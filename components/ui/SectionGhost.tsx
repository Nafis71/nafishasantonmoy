import Parallax from "@/components/interaction/Parallax";

export default function SectionGhost({ text }: { text: string }) {
  return (
    <Parallax className="section-ghost" speed={0.1} ariaHidden>
      <span className="mono">{text}</span>
    </Parallax>
  );
}
