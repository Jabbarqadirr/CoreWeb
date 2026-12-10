import { ImageResponse } from "next/og";
import { business, heroHeadlines, activeHeadline } from "@/data/content";

export const alt = `${business.name}: web design and development studio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const headline = heroHeadlines[activeHeadline].map((p) => p.text).join(" ");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#131110", color: "#f2ece3", padding: 72 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 32 }}>
          <div style={{ width: 44, height: 44, background: "#f2ece3", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 10 }}>
            <div style={{ width: 16, height: 16, background: "#131110" }} />
          </div>
          {business.name}
        </div>
        <div style={{ fontSize: 104, lineHeight: 0.95, letterSpacing: -4, fontWeight: 700, maxWidth: 900 }}>{headline}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, opacity: 0.7 }}>
          <span>WordPress · Next.js · Stores · Dashboards · AI chatbots</span>
          <span style={{ color: "#ff5b22" }}>From $299</span>
        </div>
      </div>
    ),
    size,
  );
}
