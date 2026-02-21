
import { useState } from "react";
import FoxSVG from "./Foxsvg";

interface FeatureCardProps {
  feature: {
    title: string;
    bg: string;
    color: string;
    isCenterCard?: boolean;
    content: React.ReactNode;
  };
}

function FeatureCard({ feature }: FeatureCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: feature.bg,
        borderRadius: 24,
        padding: 28,
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        boxShadow: hovered ? "0 20px 40px rgba(0,0,0,0.15)" : "none",
        cursor: "default",
      }}
    >
      <h3
        style={{
          fontFamily: feature.isCenterCard
            ? "'Arial Black', Impact, sans-serif"
            : "'Arial', sans-serif",
          fontWeight: 900,
          fontSize: feature.isCenterCard ? 32 : 20,
          color: feature.color,
          margin: 0,
          lineHeight: 1.1,
          whiteSpace: "pre-line",
          textTransform: feature.isCenterCard ? "uppercase" : "none",
          letterSpacing: feature.isCenterCard ? -1 : 0,
        }}
      >
        {feature.title}
      </h3>
      {feature.content}
    </div>
  );
}

export default function FeaturesGridSection() {
  const features = [
    {
      title: "Buy & swap tokens\nTrade perps",
      bg: "#3b0080",
      color: "#fff",
      content: (
        <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
          <div
            style={{
              background: "#fff",
              borderRadius: 12,
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              gap: 12,
              width: "fit-content",
            }}
          >
            <div
              style={{
                background: "#f97316",
                borderRadius: 10,
                width: 36,
                height: 36,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontWeight: 900,
                fontSize: 18,
              }}
            >
              $
            </div>
            <span style={{ color: "#111", fontWeight: 600 }}>Pay USD</span>
          </div>
          <div
            style={{
              background: "#111",
              borderRadius: 12,
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              gap: 12,
              width: "fit-content",
              marginLeft: 40,
            }}
          >
            <div
              style={{
                background: "#627EEA",
                borderRadius: 10,
                width: 36,
                height: 36,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontWeight: 900,
                fontSize: 14,
              }}
            >
              Ξ
            </div>
            <span style={{ color: "#fff", fontWeight: 600 }}>ETH</span>
          </div>
        </div>
      ),
    },
    {
      title: "THE\nEVERYTHING\nWALLET",
      bg: "#f5ede8",
      color: "#3b0080",
      isCenterCard: true,
      content: (
        <div style={{ textAlign: "center", marginTop: 16 }}>
          <FoxSVG />
        </div>
      ),
    },
    {
      title: "Get rewarded for\ntrades & swaps",
      bg: "#0a3d2e",
      color: "#fff",
      content: (
        <div style={{ marginTop: 16 }}>
          <div style={{ background: "#fff", borderRadius: 12, padding: "12px 16px" }}>
            <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>
              Rewards · Level 2 · Frontier
            </div>
            <div
              style={{
                height: 8,
                background: "#e0e0e0",
                borderRadius: 4,
                overflow: "hidden",
              }}
            >
              <div
                style={{ height: "100%", width: "70%", background: "#ff6b35", borderRadius: 4 }}
              />
            </div>
            <div style={{ fontSize: 18, fontWeight: 900, color: "#111", marginTop: 8 }}>
              ♥ 22,578 points
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "All your networks\nAll your assets\nAll in one place",
      bg: "#1a1080",
      color: "#fff",
      content: (
        <div style={{ marginTop: 16 }}>
          <div
            style={{
              background: "#fff",
              borderRadius: 12,
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                background: "#627EEA",
                borderRadius: 8,
                width: 28,
                height: 28,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: 12,
                fontWeight: 900,
              }}
            >
              Ξ
            </div>
            <div>
              <div style={{ fontSize: 13, color: "#888" }}>Crypto ⓘ</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#111" }}>
                3.00254 ETH ≈ 5,896.63 mUSD
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Earn on your\ncrypto",
      bg: "#ff8060",
      color: "#111",
      content: (
        <div style={{ marginTop: 16, position: "relative", height: 80 }}>
          <svg viewBox="0 0 200 80" style={{ position: "absolute", bottom: 0, left: 0, right: 0, width: "100%" }}>
            <path
              d="M0,60 Q50,60 80,40 Q120,10 160,30 Q180,40 200,20 L200,80 L0,80Z"
              fill="rgba(255,255,255,0.3)"
            />
            <circle cx="160" cy="30" r="5" fill="#fff" />
            <circle cx="80" cy="40" r="5" fill="#fff" />
          </svg>
        </div>
      ),
    },
  ];

  return (
    <section style={{ background: "#f5ede8", padding: "80px 24px" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 16,
        }}
      >
        {features.map((feature, i) => (
          <FeatureCard key={i} feature={feature} />
        ))}
      </div>
    </section>
  );
}