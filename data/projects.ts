export type Project = {
  title: string;
  stack: string[];
  description: string;
  badges: string[];
  images: string[];
  imageWidth: number;
  imageHeight: number;
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    title: "Kabbik",
    stack: ["Flutter", "Dart", "REST API"],
    description:
      "Bangladesh's #1 Bengali audiobook and podcast platform, offering premium digital literary content. As a Flutter Developer, I modernized the Android and iOS apps with redesigned interfaces from Figma, REST API integrations, and stabilized payment gateways.",
    badges: ["Payments"],
    images: [
      "/mobilepictures/kabbik/1.jpeg",
      "/mobilepictures/kabbik/2.jpeg",
      "/mobilepictures/kabbik/3.jpeg",
    ],
    imageWidth: 736,
    imageHeight: 1600,
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.kabbik.app&hl=en",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/kabbik-audiobooks-podcast/id6459885875",
      },
    ],
  },
  {
    title: "GINZA XIAOMA",
    stack: ["Flutter", "Dart", "REST API", "Firebase", "GetX"],
    description:
      "A luxury resale app for Hermès products, enabling users to buy, sell, and consign premium items across Japan and Hong Kong. Successfully published on App Store & Play Store.",
    badges: ["App Store", "Play Store", "REST API"],
    images: [
      "/mobilepictures/ginxaxioma/1.png",
      "/mobilepictures/ginxaxioma/2.png",
      "/mobilepictures/ginxaxioma/3.png",
    ],
    imageWidth: 1170,
    imageHeight: 2532,
    links: [],
  },
  {
    title: "TailorHive",
    stack: ["Flutter", "Dart", "Firebase", "GetX"],
    description:
      "A tailor discovery app connecting users with verified local tailors via location-based search, style catalogs, and real-time chat. Integrated Google Maps API for better conversions.",
    badges: ["Google Maps", "Real-time Chat", "Firebase"],
    images: [
      "/mobilepictures/tailorhive/1.png",
      "/mobilepictures/tailorhive/2.png",
      "/mobilepictures/tailorhive/3.png",
    ],
    imageWidth: 1170,
    imageHeight: 2532,
    links: [],
  },
  {
    title: "TrackaTail",
    stack: ["Flutter", "Dart", "Firebase", "REST API", "GetX"],
    description:
      "An all-in-one pet care app that helps owners track health data, set reminders, and connect with local services. Optimized for 35% better engagement.",
    badges: ["Health Tracking", "Reminders", "REST API"],
    images: [
      "/mobilepictures/trackatail/1.png",
      "/mobilepictures/trackatail/2.png",
      "/mobilepictures/trackatail/3.png",
    ],
    imageWidth: 1170,
    imageHeight: 2532,
    links: [],
  },
  {
    title: "CamScanify",
    stack: ["Flutter", "Dart", "REST API", "Sqflite", "GetX"],
    description:
      "A PDF management app for scanning, creating, and organizing PDFs with secure offline access and cloud sync. Improved file access speed by 40%.",
    badges: ["Offline Access", "Cloud Sync", "PDF Tools"],
    images: [
      "/mobilepictures/camscanify/1.png",
      "/mobilepictures/camscanify/2.png",
      "/mobilepictures/camscanify/3.png",
    ],
    imageWidth: 1170,
    imageHeight: 2532,
    links: [],
  },
];
