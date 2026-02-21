import { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [generalUpdates, setGeneralUpdates] = useState(false);
  const [developerUpdates, setDeveloperUpdates] = useState(false);

  return (
    <section style={{ background: "#fff", padding: "80px 24px" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
        }}
      >
        {/* Newsletter signup */}
        <div
          style={{
            background: "#9b59b6",
            borderRadius: 24,
            padding: 48,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative circles */}
          <div
            style={{
              position: "absolute",
              top: -40,
              right: -40,
              width: 200,
              height: 200,
              background: "rgba(255,255,255,0.08)",
              borderRadius: "50%",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: -60,
              left: -20,
              width: 160,
              height: 160,
              background: "rgba(255,255,255,0.06)",
              borderRadius: "50%",
              pointerEvents: "none",
            }}
          />

          <h3
            style={{
              fontFamily: "'Arial Black', sans-serif",
              fontWeight: 900,
              fontSize: 22,
              color: "#fff",
              textTransform: "uppercase",
              marginBottom: 20,
              position: "relative",
              lineHeight: 1.2,
            }}
          >
            Sign up to receive updates and announcements
          </h3>

          <div style={{ display: "flex", gap: 20, marginBottom: 16, position: "relative" }}>
            <label
              style={{
                color: "#e0c8f0",
                display: "flex",
                alignItems: "center",
                gap: 6,
                cursor: "pointer",
                fontSize: 14,
              }}
            >
              <input
                type="checkbox"
                checked={generalUpdates}
                onChange={(e) => setGeneralUpdates(e.target.checked)}
                style={{ accentColor: "#fff", cursor: "pointer" }}
              />
              General updates
            </label>
            <label
              style={{
                color: "#e0c8f0",
                display: "flex",
                alignItems: "center",
                gap: 6,
                cursor: "pointer",
                fontSize: 14,
              }}
            >
              <input
                type="checkbox"
                checked={developerUpdates}
                onChange={(e) => setDeveloperUpdates(e.target.checked)}
                style={{ accentColor: "#fff", cursor: "pointer" }}
              />
              Developer updates
            </label>
          </div>

          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "14px 20px",
              borderRadius: 999,
              border: "none",
              fontSize: 15,
              marginBottom: 16,
              background: "#fff",
              boxSizing: "border-box",
              outline: "none",
            }}
          />

          <button
            style={{
              background: "#111",
              color: "#fff",
              border: "none",
              borderRadius: 999,
              padding: "14px 32px",
              fontFamily: "'Arial Black', sans-serif",
              fontWeight: 900,
              fontSize: 14,
              letterSpacing: 0.5,
              cursor: "pointer",
              transition: "transform 0.15s",
              position: "relative",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            SUBSCRIBE
          </button>

          <p
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,0.6)",
              marginTop: 16,
              lineHeight: 1.5,
              position: "relative",
            }}
          >
            MetaMask may use the contact information you provide to contact you about our products
            and services. By clicking "subscribe" you consent to receive such communications.
          </p>
        </div>

        {/* New to Web3 */}
        <div
          style={{
            background: "#b8d4f0",
            borderRadius: 24,
            padding: 48,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative shapes */}
          <div
            style={{
              position: "absolute",
              top: 16,
              right: 16,
              width: 60,
              height: 60,
              background: "#1a1080",
              borderRadius: 12,
              opacity: 0.5,
              transform: "rotate(15deg)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 24,
              left: 24,
              width: 40,
              height: 40,
              background: "#627EEA",
              borderRadius: 8,
              opacity: 0.4,
              transform: "rotate(-10deg)",
              pointerEvents: "none",
            }}
          />

          <h3
            style={{
              fontFamily: "'Arial Black', Impact, sans-serif",
              fontWeight: 900,
              fontSize: 52,
              color: "#1a1080",
              textTransform: "uppercase",
              lineHeight: 0.9,
              letterSpacing: -2,
              marginBottom: 20,
              position: "relative",
            }}
          >
            NEW TO<br />WEB3?
          </h3>

          <p
            style={{
              color: "#333",
              fontSize: 15,
              lineHeight: 1.6,
              maxWidth: 320,
              marginBottom: 32,
              position: "relative",
            }}
          >
            Through a series of interactive lessons, MetaMask Learn will show you what web3 is,
            why it's important to you, and how to use MetaMask along the way.
          </p>

          <button
            style={{
              background: "#1a1080",
              color: "#fff",
              border: "none",
              borderRadius: 999,
              padding: "14px 32px",
              fontFamily: "'Arial Black', sans-serif",
              fontWeight: 900,
              fontSize: 14,
              letterSpacing: 0.5,
              cursor: "pointer",
              position: "relative",
              transition: "transform 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            START LESSON
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          section > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}