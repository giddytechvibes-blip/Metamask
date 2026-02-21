export default function GetStartedSection() {
  return (
    <section
      style={{
        minHeight: "60vh",
        background: "#0d1b3e",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(ellipse at 30% 50%, rgba(98,126,234,0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(226,118,37,0.1) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ textAlign: "center", position: "relative", zIndex: 2, padding: "0 24px" }}>
        <h2
          style={{
            fontFamily: "'Arial Black', Impact, sans-serif",
            fontWeight: 900,
            fontSize: "clamp(64px, 10vw, 140px)",
            color: "#fff",
            textTransform: "uppercase",
            letterSpacing: -4,
            margin: "0 0 48px",
            lineHeight: 0.9,
          }}
        >
          GET<br />STARTED
        </h2>
        <button
          style={{
            background: "#fff",
            color: "#111",
            border: "none",
            borderRadius: 999,
            padding: "18px 48px",
            fontFamily: "'Arial Black', sans-serif",
            fontWeight: 900,
            fontSize: 16,
            letterSpacing: 1,
            cursor: "pointer",
            transition: "transform 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          GET METAMASK
        </button>
      </div>
    </section>
  );
}