
import { useState } from "react";

const cards = [
  { title: "GET MORE\nOUT OF\nCRYPTO", bg: "#0a3d2e", color: "#fff" },
  { title: "Buy & swap\ntokens\nTrade perps", bg: "#3b0080", color: "#fff" },
  { title: "Connect to\ncrypto dapps", bg: "#1a1080", color: "#fff" },
  { title: "Collect &\ntrade NFTs", bg: "#0a3d2e", color: "#fff" },
  { title: "Privacy-first:\nYou set the terms\nfor your data", bg: "#ff8060", color: "#111" },
];

export default function FeaturesCarouselSection() {
  const [active, setActive] = useState(0);

  return (
    <section style={{ background: "#d4f0b4", padding: "80px 0" }}>
      <div style={{ maxWidth: 500, margin: "0 auto", padding: "0 24px" }}>
        {/* Card */}
        <div
          style={{
            background: cards[active].bg,
            borderRadius: 28,
            padding: "60px 32px 80px",
            minHeight: 340,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            transition: "background 0.4s ease",
          }}
        >
          <h2
            style={{
              fontFamily: "'Arial Black', Impact, sans-serif",
              fontWeight: 900,
              fontSize: 44,
              color: cards[active].color,
              textTransform: "uppercase",
              textAlign: "center",
              whiteSpace: "pre-line",
              lineHeight: 0.95,
              letterSpacing: -2,
              margin: 0,
              transition: "color 0.3s ease",
            }}
          >
            {cards[active].title}
          </h2>

          {/* Next arrow */}
          <button
            onClick={() => setActive((active + 1) % cards.length)}
            style={{
              position: "absolute",
              bottom: 24,
              right: 24,
              background: "#fff",
              border: "none",
              borderRadius: "50%",
              width: 48,
              height: 48,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: 20,
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              transition: "transform 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            →
          </button>
        </div>

        {/* Dot indicators */}
        <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 20 }}>
          {cards.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                width: i === active ? 28 : 8,
                height: 8,
                borderRadius: 999,
                background: i === active ? "#111" : "rgba(0,0,0,0.25)",
                border: "none",
                cursor: "pointer",
                transition: "all 0.3s ease",
                padding: 0,
              }}
            />
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center", marginTop: 32 }}>
          <button
            style={{
              background: "#111",
              color: "#fff",
              border: "none",
              borderRadius: 999,
              padding: "16px 40px",
              fontFamily: "'Arial Black', sans-serif",
              fontWeight: 900,
              fontSize: 14,
              letterSpacing: 1,
              cursor: "pointer",
              transition: "transform 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            GET METAMASK
          </button>
        </div>
      </div>
    </section>
  );
}