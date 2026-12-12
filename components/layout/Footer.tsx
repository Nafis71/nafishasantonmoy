import Reveal from "@/components/ui/Reveal";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mono">
      <Reveal>
        © {year} Nafis Hasan Tonmoy · built with Flutter-grade precision
      </Reveal>
    </footer>
  );
}
