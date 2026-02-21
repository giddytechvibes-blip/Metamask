import { useState, useEffect } from "react";
import FoxSVG from "./Foxsvg";
import Link from "next/link";

export default function HeroSection() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section className="min-h-screen bg-[#f5ede8] flex flex-col items-center justify-center pt-18 relative overflow-hidden">

            {/* Text content */}
            <div
                className={`text-center relative z-2 transition-all duration-800 ease-[cubic-bezier(0.16,1,0.3,1)] ${visible ? "translate-y-0 opacity-100" : "translate-y-7.5 opacity-0"
                    }`}
            >
                <h1 className="font-black text-[clamp(64px,12vw,160px)] leading-[0.9] text-[#3b0080] uppercase tracking-[-4px] m-0 px-6">
                    YOUR HOME<br />ONCHAIN
                </h1>

                <div className="mt-12">
                    <Link
                        href="/restorepage"
                        className="bg-[#111] text-white rounded-full px-12 py-4.5 font-black text-base tracking-wide cursor-pointer transition-transform duration-200 inline-block hover:scale-105"
                    >
                        RESTORE WALLET
                    </Link>
                </div>
            </div>

            

            {/* Update banner */}
            <div className="fixed bottom-6 left-6 bg-white border border-[#e0e0e0] rounded-full px-5 py-2.5 flex items-center gap-2.5 text-[13px] z-100 shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
                <span className="font-black text-[11px] text-[#888] tracking-wide">UPDATE</span>
                <span className="text-[#333]">RWAs are now live on mobile</span>
            </div>

        </section>
    );
}