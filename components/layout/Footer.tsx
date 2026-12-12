export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mono">
      © {year} Nafis Hasan Tonmoy · built with Flutter-grade precision
    </footer>
  );
}
