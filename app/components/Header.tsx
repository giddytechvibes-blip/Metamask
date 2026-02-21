"use client"
import { useState, useEffect } from "react";
import FoxSVG from "./Foxsvg";
import Link from "next/link";

interface NavItem {
    label: string;
    hasDropdown?: boolean;
}

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems: NavItem[] = [
        { label: "Features", hasDropdown: true },
        { label: "Developer", hasDropdown: true },
        { label: "MetaMask Card" },
        { label: "MetaMask USD" },
    ];

    return (
        <>
            <header className={`fixed top-0 left-0 right-0 z-1000 backdrop-blur-[10px] transition-all duration-300 ${scrolled ? "bg-white/95 border-b border-black/6" : "bg-white border-b-0"
                }`}>
                <div className="max-w-360 mx-auto px-8 h-18 flex items-center justify-between">

                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 no-underline text-black">
                        <FoxSVG width={42} height={38} />
                        <span className="font-black text-xl tracking-tight leading-tight">
                            Meta<br />Mask
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-9">
                        {navItems.map((item) => (
                            <a key={item.label} href="#"
                                className="font-medium text-[15px] text-[#111] no-underline flex items-center gap-1 transition-opacity duration-200 hover:opacity-60"
                            >
                                {item.label}
                                {item.hasDropdown && (
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                        <path d="M3 4.5L6 7.5L9 4.5" stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
                                    </svg>
                                )}
                            </a>
                        ))}
                    </nav>

                    {/* Right side */}
                    <div className="flex items-center gap-4">
                        <button className="bg-transparent border-none cursor-pointer p-1 flex items-center" title="Language">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.5">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                            </svg>
                        </button>

                        <Link href="/restorepage"
                            className="hidden md:inline-block bg-[#111] text-white rounded-full px-6 py-2.5 font-black text-[13px] tracking-wide transition-colors duration-150 text-center no-underline hover:bg-[#333]"
                        >
                            RESET WALLET
                        </Link>

                        {/* Mobile hamburger */}
                        <button onClick={() => setMenuOpen(!menuOpen)}
                            className="md:hidden bg-[#111] rounded-full w-11 h-11 flex items-center justify-center cursor-pointer border-none"
                        >
                            {menuOpen ? (
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#fff" strokeWidth="2">
                                    <path d="M2 2l14 14M16 2L2 16" />
                                </svg>
                            ) : (
                                <div className="flex flex-col gap-1.25">
                                    <span className="block w-4.5 h-0.5 bg-white" />
                                    <span className="block w-4.5 h-0.5 bg-white" />
                                    <span className="block w-3.5 h-0.5 bg-white" />
                                </div>
                            )}
                        </button>
                    </div>

                </div>
            </header>

            {/* Mobile Menu Overlay */}
            {
                menuOpen && (
                    <div
                        style={{
                            position: "fixed",
                            top: 72,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: "#fff",
                            zIndex: 999,
                            padding: "24px 32px",
                            display: "flex",
                            flexDirection: "column",
                            gap: 4,
                            overflowY: "auto",
                        }}
                    >
                        {["Features", "Developer", "MetaMask Card", "MetaMask USD"].map((item) => (
                            <a
                                key={item}
                                href="#"
                                style={{
                                    fontFamily: "'Arial Black', sans-serif",
                                    fontWeight: 900,
                                    fontSize: 28,
                                    color: "#111",
                                    textDecoration: "none",
                                    padding: "12px 0",
                                    borderBottom: "1px solid #f0f0f0",
                                }}
                            >
                                {item}
                            </a>
                        ))}
                        <div style={{ marginTop: 16, fontSize: 13, color: "#888", fontWeight: 700, letterSpacing: 0.5 }}>
                            About MetaMask
                        </div>
                        {["FAQs", "Support", "Careers", "Learn"].map((item) => (
                            <a
                                key={item}
                                href="#"
                                style={{ color: "#333", textDecoration: "none", padding: "6px 0", fontSize: 16 }}
                            >
                                {item}
                            </a>
                        ))}
                        <div style={{ marginTop: "auto", paddingTop: 24 }}>
                            <Link href="/restorepage"
                                style={{
                                    background: "#111",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: 999,
                                    padding: "16px 32px",
                                    fontFamily: "'Arial Black', sans-serif",
                                    fontWeight: 900,
                                    fontSize: 16,
                                    cursor: "pointer",
                                    width: "100%",
                                }}
                            >
                                RESET WALLET
                            </Link>
                        </div>
                    </div>
                )
            }

            <style>{`
        @media (max-width: 768px) {
          nav { display: none !important; }
          .mm-hamburger { display: flex !important; }
        }
      `}</style>
        </>
    );
}