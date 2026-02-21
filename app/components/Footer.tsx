"use client"
const footerLinks: Record<string, string[]> = {
  MetaMask: ["Get MetaMask", "Buy", "Earn", "Swaps", "RWAs", "Rewards", "Predict"],
  Features: ["Perps", "Transaction Shield", "Snaps", "MetaMask Card", "MetaMask USD", "Learn"],
  Developer: [
    "View the Docs",
    "Developer Home",
    "Dashboard",
    "Smart Accounts Kit",
    "Embedded Wallets",
    "MetaMask SDK",
    "Snaps",
    "Web3 Services",
  ],
  About: ["Security", "Support", "Blog", "Careers", "Contact"],
};

const NEW_BADGES = new Set(["RWAs", "Predict", "Perps"]);

const socialLinks = [
  { label: "X / Twitter", icon: "✕", href: "#" },
  { label: "GitHub", icon: "⊙", href: "#" },
  { label: "YouTube", icon: "▶", href: "#" },
  { label: "Instagram", icon: "◎", href: "#" },
  { label: "Discord", icon: "◈", href: "#" },
  { label: "Reddit", icon: "◉", href: "#" },
  { label: "TikTok", icon: "♪", href: "#" },
  { label: "RSS", icon: "⊕", href: "#" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#fff", borderTop: "1px solid #f0f0f0", padding: "64px 32px 40px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Logo */}
        <div style={{ marginBottom: 52 }}>
          <span
            style={{
              fontFamily: "'Arial Black', sans-serif",
              fontWeight: 900,
              fontSize: 28,
              letterSpacing: -1,
              lineHeight: 1.05,
              display: "inline-block",
            }}
          >
            Meta<br />Mask
          </span>
        </div>

        {/* Link columns */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 40,
            marginBottom: 64,
          }}
        >
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4
                style={{
                  fontFamily: "'Arial Black', sans-serif",
                  fontWeight: 900,
                  fontSize: 14,
                  color: "#111",
                  marginBottom: 18,
                  marginTop: 0,
                  letterSpacing: -0.2,
                }}
              >
                {category}
              </h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {links.map((link) => (
                  <li key={link} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <a
                      href="#"
                      style={{
                        color: "#555",
                        fontSize: 14,
                        textDecoration: "none",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#111")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#555")}
                    >
                      {link}
                    </a>
                    {NEW_BADGES.has(link) && (
                      <span
                        style={{
                          background: "#b6f542",
                          color: "#111",
                          fontSize: 10,
                          fontWeight: 900,
                          padding: "2px 6px",
                          borderRadius: 4,
                          letterSpacing: 0.4,
                          lineHeight: 1.4,
                        }}
                      >
                        NEW
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid #f0f0f0",
            paddingTop: 32,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          {/* Language */}
          <button
            style={{
              background: "none",
              border: "none",
              display: "flex",
              alignItems: "center",
              gap: 6,
              color: "#666",
              fontSize: 14,
              cursor: "pointer",
              padding: 0,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            English
          </button>

          {/* Social icons */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                title={social.label}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  border: "1px solid #e0e0e0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#555",
                  textDecoration: "none",
                  fontSize: 15,
                  transition: "border-color 0.2s, color 0.2s, background 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#111";
                  e.currentTarget.style.color = "#111";
                  e.currentTarget.style.background = "#f5f5f5";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#e0e0e0";
                  e.currentTarget.style.color = "#555";
                  e.currentTarget.style.background = "transparent";
                }}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div > div:nth-child(2) { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </footer>
  );
}