/* Dynamic Open Graph image — /og?title=...&kind=case */
import { ImageResponse } from "@vercel/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get("title") ?? "Cajá — Senior Product Designer";
  const kind = searchParams.get("kind") ?? "site";
  const subtitle = searchParams.get("subtitle") ?? "caja.work";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FAFAF7",
          color: "#0F0F0F",
          padding: 80,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, fontWeight: 700, letterSpacing: -0.5 }}>
          <span>CAJÁ</span>
          <span style={{ width: 1, height: 22, background: "#E8E8E5" }} />
          <span style={{ color: "#6B6B6B", fontWeight: 400, fontSize: 18 }}>Senior Product Designer 🇧🇷</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 20, color: "#6B6B6B", textTransform: "uppercase", letterSpacing: 2 }}>{kind}</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1000 }}>
            {title}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", color: "#6B6B6B", fontSize: 20 }}>
          <span>{subtitle}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 10, height: 10, borderRadius: 999, background: "#22C55E" }} />
            <span>Available</span>
          </span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
