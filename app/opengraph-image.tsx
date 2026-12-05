import { ImageResponse } from "next/og";

export const alt = "Jahangir Weds Rayyan — Walima Invitation, 27 December 2026, Karachi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          color: "#f2e7cb",
          background: "radial-gradient(ellipse at 50% 45%, #38402b 0%, #20291e 42%, #101710 100%)",
          fontFamily: "Georgia, serif"
        }}
      >
        <div style={{ position: "absolute", top: 24, right: 24, bottom: 24, left: 24, border: "1px solid #c7a35b" }} />
        <div style={{ position: "absolute", top: 35, right: 35, bottom: 35, left: 35, border: "1px solid #c7a35b55" }} />
        <div style={{ position: "absolute", width: 430, height: 430, border: "1px solid #c7a35b22", borderRadius: "50%", boxShadow: "0 0 0 25px #c7a35b08, 0 0 0 58px #c7a35b05" }} />
        <div style={{ position: "absolute", top: 52, left: 52, width: 34, height: 34, borderTop: "1px solid #e6d09a", borderLeft: "1px solid #e6d09a" }} />
        <div style={{ position: "absolute", top: 52, right: 52, width: 34, height: 34, borderTop: "1px solid #e6d09a", borderRight: "1px solid #e6d09a" }} />
        <div style={{ position: "absolute", bottom: 52, left: 52, width: 34, height: 34, borderBottom: "1px solid #e6d09a", borderLeft: "1px solid #e6d09a" }} />
        <div style={{ position: "absolute", bottom: 52, right: 52, width: 34, height: 34, borderBottom: "1px solid #e6d09a", borderRight: "1px solid #e6d09a" }} />

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", position: "relative", textAlign: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, color: "#e6d09a", fontFamily: "Arial, sans-serif", fontSize: 15, letterSpacing: "0.32em" }}>
            <span style={{ width: 52, height: 1, background: "#c7a35b" }} />
            A WALIMA CELEBRATION
            <span style={{ width: 52, height: 1, background: "#c7a35b" }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 70, height: 70, marginTop: 28, border: "1px solid #dfc27b", borderRadius: "50%", boxShadow: "inset 0 0 0 5px #c7a35b18", color: "#f0d99c", fontSize: 25, letterSpacing: "-0.08em" }}>
            J<span style={{ fontSize: 17, fontStyle: "italic", padding: "0 2px" }}>&</span>R
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 19, marginTop: 22, color: "#f4ecd8", fontSize: 67, lineHeight: 1.05, letterSpacing: "-0.035em" }}>
            <span>Jahangir</span>
            <span style={{ color: "#d7bd7b", fontSize: 20, fontFamily: "Arial, sans-serif", letterSpacing: "0.22em" }}>WEDS</span>
            <span>Rayyan</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 29, color: "#d9c58f", fontFamily: "Arial, sans-serif", fontSize: 17, letterSpacing: "0.21em" }}>
            <span style={{ width: 50, height: 1, background: "#c7a35b88" }} />
            SUNDAY · 27 DECEMBER 2026
            <span style={{ width: 50, height: 1, background: "#c7a35b88" }} />
          </div>
          <div style={{ display: "flex", marginTop: 14, color: "#bcb398", fontFamily: "Arial, sans-serif", fontSize: 13, letterSpacing: "0.22em" }}>
            FOUR SEASON BANQUET “C” · KARACHI
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 48, color: "#a99c77", fontFamily: "Arial, sans-serif", fontSize: 11, letterSpacing: "0.3em" }}>
          WITH LOVE, PRAYERS & BLESSINGS
        </div>
      </div>
    ),
    { ...size }
  );
}
