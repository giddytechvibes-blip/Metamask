const tokens = [
  { name: "Ethereum", sub: "2.7107 ETH", val: "$5,323.49", change: "+0.09%", color: "#627EEA", symbol: "Ξ" },
  { name: "mUSD", sub: "1110.20 mUSD", val: "$1,110.20", change: "+0.00%", color: "#f97316", symbol: "$" },
  { name: "Solana", sub: "0.931 SOL", val: "$77.84", change: "-0.17%", color: "#9945FF", symbol: "S" },
];

export default function AppPreviewSection() {
  return (
    <section style={{ background: "#f5ede8", padding: "100px 24px" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "center",
        }}
      >
        {/* Copy */}
        <div>
          <h2
            style={{
              fontFamily: "'Arial Black', Impact, sans-serif",
              fontWeight: 900,
              fontSize: "clamp(40px, 5vw, 72px)",
              color: "#3b0080",
              textTransform: "uppercase",
              lineHeight: 0.95,
              letterSpacing: -2,
              marginBottom: 32,
              margin: "0 0 32px",
            }}
          >
            YOUR HOME<br />ONCHAIN
          </h2>
          <p
            style={{
              color: "#555",
              fontSize: 18,
              lineHeight: 1.7,
              maxWidth: 420,
              margin: "0 0 32px",
            }}
          >
            MetaMask is the leading self-custodial wallet. The safe and simple way to access
            blockchain applications and web3.
          </p>
          <button
            style={{
              background: "#111",
              color: "#fff",
              border: "none",
              borderRadius: 999,
              padding: "16px 36px",
              fontFamily: "'Arial Black', sans-serif",
              fontWeight: 900,
              fontSize: 14,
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

        {/* Phone mockup */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div
            style={{
              background: "#1a1a2e",
              borderRadius: 32,
              padding: 24,
              width: 300,
              boxShadow: "0 40px 80px rgba(0,0,0,0.25)",
            }}
          >
            {/* Account row */}
            <div
              style={{
                fontSize: 13,
                color: "#aaa",
                marginBottom: 16,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>Account 1 ∨</span>
              <div style={{ display: "flex", gap: 12 }}>
                <span>⧉</span>
                <span>🔔</span>
              </div>
            </div>

            {/* Balance */}
            <div style={{ color: "#fff", fontSize: 36, fontWeight: 900, lineHeight: 1 }}>
              $6,511.53
            </div>
            <div style={{ color: "#4ade80", fontSize: 14, marginBottom: 24 }}>
              +$4.73 (+0.07%)
            </div>

            {/* Actions */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 8,
                marginBottom: 24,
              }}
            >
              {[
                { label: "Buy", icon: "$" },
                { label: "Swap", icon: "⇅" },
                { label: "Send", icon: "▷" },
                { label: "Receive", icon: "↙" },
              ].map(({ label, icon }) => (
                <div key={label} style={{ textAlign: "center" }}>
                  <div
                    style={{
                      background: "rgba(255,255,255,0.1)",
                      borderRadius: 12,
                      padding: "10px 0",
                      color: "#ccc",
                      fontSize: 18,
                      marginBottom: 4,
                    }}
                  >
                    {icon}
                  </div>
                  <div style={{ color: "#aaa", fontSize: 12 }}>{label}</div>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div
              style={{
                display: "flex",
                gap: 16,
                borderBottom: "1px solid rgba(255,255,255,0.1)",
                marginBottom: 16,
                paddingBottom: 8,
              }}
            >
              {["Tokens", "Perps", "DeFi", "NFTs"].map((tab, i) => (
                <span
                  key={tab}
                  style={{
                    color: i === 0 ? "#fff" : "#888",
                    fontSize: 13,
                    fontWeight: i === 0 ? 700 : 400,
                    borderBottom: i === 0 ? "2px solid #627EEA" : "none",
                    paddingBottom: 4,
                    cursor: "pointer",
                  }}
                >
                  {tab}
                </span>
              ))}
            </div>

            {/* Token list */}
            {tokens.map((token) => (
              <div
                key={token.name}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      background: token.color,
                      borderRadius: "50%",
                      width: 32,
                      height: 32,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      fontSize: 14,
                      fontWeight: 900,
                      flexShrink: 0,
                    }}
                  >
                    {token.symbol}
                  </div>
                  <div>
                    <div style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>{token.name}</div>
                    <div style={{ color: "#888", fontSize: 12 }}>{token.sub}</div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>{token.val}</div>
                  <div
                    style={{
                      color: token.change.startsWith("+") ? "#4ade80" : "#f87171",
                      fontSize: 12,
                    }}
                  >
                    {token.change}
                  </div>
                </div>
              </div>
            ))}
          </div>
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