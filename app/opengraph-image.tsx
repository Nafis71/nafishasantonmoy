import { ImageResponse } from "next/og";

export const alt = "Nafis Hasan Tonmoy — Flutter Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#060812",
          color: "#eaf0ff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 6, color: "#00e5ff" }}>
          {"<NHT/> · FLUTTER DEVELOPER"}
        </div>
        <div style={{ fontSize: 76, fontWeight: 700, marginTop: 24 }}>
          Nafis Hasan Tonmoy
        </div>
        <div style={{ fontSize: 34, color: "#8b5cf6", marginTop: 16 }}>
          Cross-platform apps with Flutter, Dart & Firebase
        </div>
        <div style={{ fontSize: 24, color: "#7f8aa8", marginTop: 40 }}>
          Dhaka, Bangladesh · nafishasantonmoy.vercel.app
        </div>
      </div>
    ),
    size,
  );
}
