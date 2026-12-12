/* Electric Blueprint navigation: compact, high-contrast, and consistent across desktop and mobile routes. */
import { useState, useEffect } from "react";
import { Menu, X, Download, ChevronDown } from "lucide-react";
import { PDF_URLS, TOPIC_PAGES } from "@/lib/constants";
import brandLogo from "@/assets/brand/ai-leverage-lab-logo-dark.svg";

import ThemeToggle from "@/components/ThemeToggle";
import brandLogoLight from "@/assets/brand/ai-leverage-lab-logo-light.svg";

const mainLinks = [
  { label: "About", href: "#about" },
  { label: "Curriculum", href: "#curriculum" },
  { label: "Tool Stack", href: "#tools" },
  { label: "B2B Opportunity", href: "#b2b" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [topicsOpen, setTopicsOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setTopicsOpen(false);
  };

  return (
    <header
      data-theme-island="dark"
      className="lab-nav sticky top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "var(--lab-fill-4e9613d7)"
          : "var(--lab-fill-f52c1d33)",
        backdropFilter: "blur(14px)",
        borderBottom: scrolled
          ? "1px solid var(--lab-line-71f7c2b1)"
          : "1px solid transparent",
      }}
    >
      <div className="container">
        <div className="lab-theme-rail"><span className="lab-theme-rail__label">Viewing mode</span><ThemeToggle /></div>
        <div className="flex h-[68px] items-center justify-between md:h-[72px]">
          {/* Quantum Bolt brand lockup — official dark-header artwork. */}
          <a
            href="/"
            aria-label="AI Leverage Lab home"
            onClick={closeMenus}
            className="group inline-flex shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E7E0]/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#03090D]"
          >
            <img
              src={brandLogo}
              alt="AI Leverage Lab — While You Sleep"
              className="lab-brand-dark h-auto w-[230px] transition-opacity duration-200 group-hover:opacity-90 sm:w-[260px]"
            />
            <img src={brandLogoLight} alt="AI Leverage Lab — While You Sleep" className="lab-brand-light h-auto w-[230px] sm:w-[260px]" />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-4 xl:flex">
            {mainLinks.map((link) => (
              <a
                key={link.href}
                href={`/${link.href}`}
                onClick={closeMenus}
                className="text-sm font-medium transition-colors duration-150"
                style={{ color: "var(--lab-ink-66753642)", fontFamily: "'DM Sans', sans-serif" }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--lab-ink-415bc7c0)")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--lab-ink-66753642)")}
              >
                {link.label}
              </a>
            ))}

            <a
              href="/whileyousleep/"
              onClick={closeMenus}
              className="text-sm font-bold transition-all duration-150"
              style={{ color: "var(--lab-ink-29cbe045)", fontFamily: "'Space Grotesk', sans-serif" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = "var(--lab-ink-f0ab5842)";
                (e.currentTarget as HTMLElement).style.textShadow = "0 0 14px var(--lab-shadow-c637213f)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = "var(--lab-ink-29cbe045)";
                (e.currentTarget as HTMLElement).style.textShadow = "none";
              }}
            >
              While You Sleep
            </a>

            {/* Topics dropdown */}
            <div className="relative">
              <button
                className="flex items-center gap-1 text-sm font-medium transition-colors duration-150"
                style={{ color: "var(--lab-ink-66753642)", fontFamily: "'DM Sans', sans-serif" }}
                onClick={() => setTopicsOpen(!topicsOpen)}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--lab-ink-415bc7c0)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--lab-ink-66753642)")}
              >
                Topics
                <ChevronDown
                  size={14}
                  style={{
                    transform: topicsOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s",
                  }}
                />
              </button>
              {topicsOpen && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 rounded-xl overflow-hidden z-50"
                  style={{
                    background: "var(--lab-fill-68182319)",
                    border: "1px solid var(--lab-line-9357156d)",
                    boxShadow: "0 16px 48px var(--lab-shadow-52cd2a43)",
                    backdropFilter: "blur(16px)",
                  }}
                >
                  {TOPIC_PAGES.map((t) => (
                    <a
                      key={t.id}
                      href={`${t.path}/`}
                      onClick={closeMenus}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors duration-150"
                      style={{ borderBottom: "1px solid var(--lab-line-6486cdb5)" }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.background = `color-mix(in oklch, ${t.color} 8%, transparent)`;
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.background = "transparent";
                      }}
                    >
                      <span className="text-base">{t.emoji}</span>
                      <div>
                        <div className="text-xs font-bold" style={{ color: t.color, fontFamily: "'Space Grotesk', sans-serif" }}>
                          {t.label}
                        </div>
                        <div className="text-xs" style={{ color: "var(--lab-ink-62952d30)", fontFamily: "'DM Sans', sans-serif" }}>
                          {t.desc}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Downloads */}
            <a
              href={PDF_URLS.starterGuide}
              download="DBR-AI-Starter-Guide.pdf"
              className="flex items-center gap-1.5 text-sm font-medium transition-colors duration-150"
              style={{ color: "var(--lab-ink-66753642)", fontFamily: "'DM Sans', sans-serif" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--lab-ink-29cbe045)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--lab-ink-66753642)")}
            >
              <Download size={13} />
              Starter Guide
            </a>

            <a
              href="/savemyseat/"
              className="inline-flex shrink-0 items-center justify-center rounded-xl font-bold transition-all duration-200"
              style={{
                background: "var(--lab-fill-e1965260)",
                color: "var(--lab-ink-50baacb8)",
                fontFamily: "'Space Grotesk', sans-serif",
                boxShadow: "0 0 18px var(--lab-shadow-2a86d3bc)",
                fontSize: "13px",
                lineHeight: 1,
                padding: "9px 15px",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "scale(1.04)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 32px var(--lab-shadow-8d2ad478)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "scale(1)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px var(--lab-shadow-2a86d3bc)";
              }}
            >
              Save My Seat →
            </a>
          </nav>

          {/* Mobile toggle */}
          <button
            className="xl:hidden p-2"
            type="button" aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileOpen}
            style={{ color: "var(--lab-ink-415bc7c0)" }}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="xl:hidden border-t"
          style={{
            background: "var(--lab-fill-959801fa)",
            borderColor: "var(--lab-line-71f7c2b1)",
          }}
        >
          <div className="container py-4 flex flex-col gap-2">
            {mainLinks.map((link) => (
              <a
                key={link.href}
                href={`/${link.href}`}
                onClick={closeMenus}
                className="block text-left text-sm font-medium py-2"
                style={{ color: "var(--lab-ink-66753642)", fontFamily: "'DM Sans', sans-serif" }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/whileyousleep/"
              onClick={closeMenus}
              className="block text-left text-sm font-bold py-2"
              style={{ color: "var(--lab-ink-29cbe045)", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              While You Sleep →
            </a>
            <div
              className="py-2 border-t"
              style={{ borderColor: "var(--lab-line-095264fe)" }}
            >
              <div
                className="text-xs uppercase tracking-widest font-bold mb-2"
                style={{ color: "var(--lab-ink-62952d30)", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Topics
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {TOPIC_PAGES.map((t) => (
                  <a
                    key={t.id}
                    href={`${t.path}/`}
                    onClick={closeMenus}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold text-left"
                    style={{
                      background: `color-mix(in oklch, ${t.color} 8%, transparent)`,
                      border: `1px solid color-mix(in oklch, ${t.color} 20%, transparent)`,
                      color: t.color,
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    <span>{t.emoji}</span>
                    {t.label}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex gap-2 mt-2">
              <a
                href={PDF_URLS.starterGuide}
                download="DBR-AI-Starter-Guide.pdf"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold"
                style={{
                  background: "var(--lab-fill-b658a2c2)",
                  color: "var(--lab-ink-29cbe045)",
                  border: "1px solid var(--lab-line-916853d5)",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                <Download size={12} />
                Starter Guide
              </a>
              <a
                href="/savemyseat/"
                className="flex-1 inline-flex items-center justify-center rounded-xl text-xs font-bold text-center"
                style={{
                  background: "var(--lab-fill-e1965260)",
                  color: "var(--lab-ink-50baacb8)",
                  fontFamily: "'Space Grotesk', sans-serif",
                  padding: "9px 13px",
                  whiteSpace: "nowrap",
                }}
              >
                Save My Seat →
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Close topics dropdown on outside click */}
      {topicsOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setTopicsOpen(false)}
        />
      )}
    </header>
  );
}
