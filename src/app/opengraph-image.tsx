import { ImageResponse } from "next/og";

export const alt = "Samuel Abolo, AI Platform Engineer. I turn AI strategy into production AI platforms.";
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
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#f8f6f1",
          color: "#1f1c18",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 1 }}>
          <span>Samuel Abolo</span>
          <span style={{ color: "#6b655c" }}>, AI Platform Engineer</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 78, lineHeight: 1.05, fontFamily: "serif", maxWidth: 980 }}>
            I turn AI strategy into production AI platforms.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#5b554c", maxWidth: 1000 }}>
            Built Boostr&apos;s agent platform from zero on Google Cloud. Previously cut AI latency 90% at Tripadvisor.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#5b554c" }}>
          <span>samuelabolo.dev</span>
          <span style={{ color: "#b2481f" }}>Lagos / Nairobi · Remote</span>
        </div>
      </div>
    ),
    size,
  );
}
