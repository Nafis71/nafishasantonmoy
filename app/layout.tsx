import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import BootLoader from "@/components/boot/BootLoader";
import ScanlineOverlay from "@/components/background/ScanlineOverlay";
import ParticleNetwork from "@/components/background/ParticleNetwork";
import CursorGlow from "@/components/background/CursorGlow";
import ScrollProgress from "@/components/interaction/ScrollProgress";
import MagneticButtons from "@/components/interaction/MagneticButtons";
import SmoothScroll from "@/components/providers/SmoothScroll";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-grotesk",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = "https://nafishasantonmoy.vercel.app";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Nafis Hasan Tonmoy",
      description:
        "Portfolio of Nafis Hasan Tonmoy, Flutter developer in Dhaka, Bangladesh.",
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Nafis Hasan Tonmoy",
      alternateName: "Md. Nafis Hasan Tonmoy",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/tonmoy.png`,
      jobTitle: "Flutter Developer",
      worksFor: {
        "@type": "Organization",
        name: "SaraTech Ltd.",
        url: "https://saratech.com.bd",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Bangladesh University of Business and Technology",
        url: "https://www.bubt.edu.bd/",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
      sameAs: [
        "https://www.wikidata.org/wiki/Q142442317",
        "https://www.linkedin.com/in/nafishasantonmoy",
        "https://github.com/Nafis71",
      ],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Nafis Hasan Tonmoy — Flutter Developer",
  description:
    "Nafis Hasan Tonmoy — Flutter developer building cross-platform mobile apps in Dhaka, Bangladesh.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Nafis Hasan Tonmoy — Flutter Developer",
    description: "Cross-platform mobile apps with Flutter, Dart & Firebase.",
    url: "/",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const initScript = `(function(){try{
  var d=document.documentElement;
  d.dataset.mode = 'dark';
  d.dataset.theme = localStorage.getItem('theme') || 'matrix';
  if (sessionStorage.getItem('booted')) { d.dataset.ready = 'true'; d.dataset.boot = 'skip'; }
}catch(e){document.documentElement.dataset.mode='dark';document.documentElement.dataset.theme='matrix';document.documentElement.dataset.ready='true';document.documentElement.dataset.boot='skip';}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-mode="dark"
      data-theme="matrix"
      suppressHydrationWarning
      className={`${grotesk.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <noscript>
          <style>{`html:not([data-ready]) .enter{opacity:1!important;transform:none!important} #boot{display:none!important} .rv{opacity:1!important;transform:none!important} .hero-title .line-inner{transform:none!important}`}</style>
        </noscript>
        <div className="aurora" aria-hidden="true" />
        <BootLoader />
        <ScanlineOverlay />
        <div className="grain" aria-hidden="true" />
        <ParticleNetwork />
        <CursorGlow />
        <ScrollProgress />
        <MagneticButtons />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
