/* Electric Blueprint × Quantum Bolt: compact mission-control hero preserving the live countdown, six-tool carousel, status rail, conversion actions, and topic strip. */
import { useEffect, useState, type CSSProperties } from "react";
import { BookOpen, CalendarDays, Download, Film, FolderOpen, Zap } from "lucide-react";
import ClassCountdown from "@/components/ClassCountdown";
import HeroCarousel, { AI_TOOL_LOGOS } from "@/components/HeroCarousel";
import { PDF_URLS, TOPIC_PAGES } from "@/lib/constants";
import quantumBolt from "@/assets/brand/ai-leverage-lab-icon.svg";

const HERO_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663540400260/NPKEju6a8tZEcsR375b28w/hero-main-6pXgkmpBShCiMeNcqm3tLH.webp";

const statusCards = [
  { label: "SYSTEM STATUS", value: "ONLINE", color: "var(--lab-ink-415bc7c0)", icon: "⚡", pulse: true },
  { label: "ACTIVE PRODUCERS", value: "11,000+", color: "var(--lab-ink-49cec45e)", icon: "👥" },
  { label: "NETWORK STRENGTH", value: "98.7%", color: "var(--lab-ink-29cbe045)", icon: "🌐" },
  { label: "AI TOOLS READY", value: "5 FREE", color: "var(--lab-ink-425a60be)", icon: "🤖" },
];

const resourceLinks = [
  {
    label: "Docs",
    ariaLabel: "Open AI Leverage Lab Google Drive documents",
    href: "https://drive.google.com/drive/folders/1tR2fmwFxFq9xd3RYwWYO3OJdZ07YMojA?usp=sharing",
    icon: FolderOpen,
    color: "var(--lab-ink-fe08e893)",
    external: true,
  },
  {
    label: "Film",
    ariaLabel: "Watch the AI Era film",
    href: "/ai-era/",
    icon: Film,
    color: "var(--lab-ink-29a7d192)",
    external: false,
  },
  {
    label: "Genie Team",
    ariaLabel: "Open the AI Genie Team",
    href: "/genies/",
    icon: Zap,
    color: "var(--lab-ink-51d91e12)",
    external: false,
  },
  {
    label: "Library",
    ariaLabel: "Explore the AI Leverage Lab field guide library",
    href: "https://dbrlibrary.com/aileveragelab/",
    icon: BookOpen,
    color: "var(--lab-ink-55953eb9)",
    external: true,
  },
  {
    label: "Agenda",
    ariaLabel: "View the AI Learning Lab class agenda",
    href: "/agenda/#overview",
    icon: CalendarDays,
    color: "var(--lab-ink-3305b7ee)",
    external: false,
  },
];

export default function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 100);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section data-theme-island="dark" className="lab-hero relative flex flex-col overflow-hidden" style={{ background: "var(--lab-fill-df808076)" }}>
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <img src={HERO_IMAGE} alt="" className="h-full w-full object-cover" style={{ opacity: 0.18 }} />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, var(--lab-fill-57194185) 0%, var(--lab-fill-e6b21d75) 55%, var(--lab-fill-1c223ad9) 100%)" }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(65% 55% at 62% 42%, var(--lab-fill-adea3081) 0%, transparent 65%)" }}
        />
      </div>

      <div className="relative z-10 flex flex-col">
        <div className="container flex flex-col py-4 md:py-5">
          <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-[160px_1fr] lg:grid-cols-[160px_1fr_400px] lg:gap-4">
            <aside
              className="hidden flex-col gap-1.5 md:flex"
              aria-label="AI Leverage Lab system status"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateX(0)" : "translateX(-16px)",
                transition: "opacity 0.6s cubic-bezier(0.23,1,0.32,1) 0.15s, transform 0.6s cubic-bezier(0.23,1,0.32,1) 0.15s",
              }}
            >
              {statusCards.map((card) => (
                <div
                  key={card.label}
                  className="rounded-lg px-3 py-2"
                  style={{ background: "var(--lab-fill-0be67358)", border: "1px solid var(--lab-line-98d7b8ad)", backdropFilter: "blur(8px)" }}
                >
                  <div className="mb-0.5 flex items-center gap-1.5">
                    <span style={{ fontSize: "11px" }}>{card.icon}</span>
                    <span className="text-xs uppercase tracking-wider" style={{ color: "var(--lab-ink-374d3e6e)", fontFamily: "'Space Grotesk', sans-serif", fontSize: "9px" }}>
                      {card.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {card.pulse && (
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: card.color, boxShadow: `0 0 6px ${card.color}`, animation: "pulse-anim 2s infinite" }}
                      />
                    )}
                    <span className="font-black leading-none" style={{ fontFamily: "'Space Grotesk', sans-serif", color: card.color, fontSize: "clamp(0.9rem, 1.4vw, 1.15rem)" }}>
                      {card.value}
                    </span>
                  </div>
                  <div className="mt-1.5 h-px rounded-full" style={{ background: `linear-gradient(90deg, ${card.color}, transparent)`, opacity: 0.35 }} />
                </div>
              ))}
              <a
                href={PDF_URLS.starterGuide}
                download="DBR-AI-Starter-Guide.pdf"
                className="mt-0.5 flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-all duration-200"
                style={{ background: "var(--lab-fill-77576b0c)", border: "1px solid var(--lab-line-ad906694)", color: "var(--lab-ink-415bc7c0)", fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px" }}
              >
                <Download size={11} /> AI Starter Guide PDF
              </a>
            </aside>

            <div
              className="min-w-0 text-center md:text-left"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(14px)",
                transition: "opacity 0.6s cubic-bezier(0.23,1,0.32,1) 0.05s, transform 0.6s cubic-bezier(0.23,1,0.32,1) 0.05s",
              }}
            >
              <div
                className="mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-widest"
                style={{ background: "var(--lab-fill-adea3081)", border: "1px solid var(--lab-line-bf0055b5)", color: "var(--lab-ink-29a7d192)", fontFamily: "'Space Grotesk', sans-serif", fontSize: "10px" }}
              >
                <img src={quantumBolt} alt="" aria-hidden="true" className="h-4 w-4" />
                Quantum Bolt · Live AI Accelerator
              </div>

              <div className="mb-3 flex justify-center md:justify-start">
                <ClassCountdown />
              </div>

              <div className="mb-2 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3 md:justify-start">
                <div
                  className="flex h-[82px] w-[82px] shrink-0 items-center justify-center sm:h-[92px] sm:w-[92px]"
                  style={{ background: "radial-gradient(circle, var(--lab-fill-f4ca63fe) 0%, var(--lab-fill-c9b0bcbd) 52%, transparent 72%)" }}
                >
                  <img src={quantumBolt} alt="" aria-hidden="true" className="h-[84%] w-[84%] object-contain" />
                </div>
                <h1
                  className="leading-[0.88]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2.2rem, 4.8vw, 3.6rem)", fontWeight: 800, letterSpacing: "-0.045em" }}
                >
                  <span style={{ color: "var(--lab-ink-29a7d192)", textShadow: "0 0 28px var(--lab-shadow-e41bea96)" }}>AI</span>{" "}
                  <span style={{ color: "var(--lab-ink-8fca3120)" }}>Leverage</span>
                  <br />
                  <span style={{ color: "var(--lab-ink-29a7d192)", textShadow: "0 0 28px var(--lab-shadow-398da392)" }}>Lab</span>
                  <sup className="ml-1 align-top text-[0.28em] tracking-normal" style={{ color: "var(--lab-ink-29a7d192)" }}>™</sup>
                </h1>
              </div>

              <div className="mb-2 flex items-center justify-center gap-2 md:justify-start">
                <div className="h-px w-6" style={{ background: "var(--lab-fill-198e9968)" }} />
                <span className="text-xs font-bold uppercase tracking-[0.23em]" style={{ color: "var(--lab-ink-b687147c)", fontFamily: "'Space Grotesk', sans-serif", fontSize: "9px" }}>
                  Leverage · Speed · Action
                </span>
                <div className="h-px w-6" style={{ background: "var(--lab-fill-198e9968)" }} />
              </div>

              <p className="mx-auto mb-3 max-w-md leading-snug md:mx-0" style={{ color: "var(--lab-ink-6c3435a1)", fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(0.8rem, 1.4vw, 0.93rem)" }}>
                12-week live training for independent producers. <strong style={{ color: "var(--lab-ink-8fca3120)" }}>USE AI</strong> to prospect more, follow up better, and automate the busywork. <span style={{ color: "var(--lab-ink-fe08e893)", fontWeight: 600 }}>No coding. Just more business.</span>
              </p>

              <div className="flex flex-col items-center gap-2 md:items-start">
                <a
                  href="https://myhumanos.pro/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full px-5 py-2.5 font-bold transition-all duration-200 hover:scale-[1.04]"
                  style={{ background: "var(--lab-fill-ca2c6120)", color: "var(--lab-ink-cca2f1e8)", fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.78rem, 1.3vw, 0.88rem)", boxShadow: "0 0 24px var(--lab-shadow-f9eaa5d2)" }}
                >
                  Human Intelligence Operating System →
                </a>

                <nav className="hero-resource-dock" aria-label="AI Leverage Lab resources">
                  <span className="hero-resource-dock__label" aria-hidden="true">Resources</span>
                  <div className="hero-resource-dock__scroller">
                    {resourceLinks.map((resource) => {
                      const Icon = resource.icon;
                      return (
                        <a
                          key={resource.label}
                          href={resource.href}
                          target={resource.external ? "_blank" : undefined}
                          rel={resource.external ? "noopener noreferrer" : undefined}
                          aria-label={resource.ariaLabel}
                          className="hero-resource-dock__link"
                          style={{ "--resource-color": resource.color } as CSSProperties}
                        >
                          <Icon size={14} strokeWidth={2} aria-hidden="true" />
                          <span>{resource.label}</span>
                        </a>
                      );
                    })}
                  </div>
                </nav>
              </div>

              <div className="mt-4 lg:hidden">
                <div className="mb-2 text-center text-xs font-bold uppercase tracking-widest md:text-left" style={{ color: "var(--lab-ink-3cb05f29)", fontFamily: "'Space Grotesk', sans-serif", fontSize: "9px" }}>
                  Master These AI Tools
                </div>
                <div className="flex flex-wrap justify-center gap-2 md:justify-start">
                  {AI_TOOL_LOGOS.map((tool) => (
                    <div
                      key={tool.name}
                      className="flex items-center justify-center overflow-hidden"
                      style={{ width: "52px", height: "52px", borderRadius: "14px", background: "var(--lab-fill-51f855a1)", border: "1px solid var(--lab-line-9357156d)" }}
                      title={tool.name}
                    >
                      <img src={tool.src} alt={tool.name} className="h-full w-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div
              className="relative hidden items-center justify-center lg:flex"
              style={{
                minHeight: "380px",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateX(0)" : "translateX(18px)",
                transition: "opacity 0.7s cubic-bezier(0.23,1,0.32,1) 0.25s, transform 0.7s cubic-bezier(0.23,1,0.32,1) 0.25s",
              }}
            >
              <HeroCarousel />
            </div>
          </div>

          <div
            className="mt-2 pb-3 pt-2"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(10px)",
              transition: "opacity 0.6s cubic-bezier(0.23,1,0.32,1) 0.45s, transform 0.6s cubic-bezier(0.23,1,0.32,1) 0.45s",
              borderTop: "1px solid var(--lab-line-095264fe)",
            }}
          >
            <div className="mb-2 text-center text-xs font-bold uppercase tracking-widest" style={{ color: "var(--lab-ink-3cb05f29)", fontFamily: "'Space Grotesk', sans-serif", fontSize: "9px" }}>
              Explore Topics
            </div>
            <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
              {TOPIC_PAGES.map((topic, index) => (
                <a
                  key={topic.id}
                  href={`${topic.path}/`}
                  className="flex flex-col items-center gap-1 rounded-lg px-1 py-2 text-center transition-all duration-200"
                  style={{
                    background: "var(--lab-fill-0a8f1459)",
                    border: `1px solid color-mix(in oklch, ${topic.color} 18%, transparent)`,
                    backdropFilter: "blur(8px)",
                    transitionDelay: `${index * 30}ms`,
                  }}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.background = `color-mix(in oklch, ${topic.color} 9%, var(--lab-fill-14f3c060))`;
                    event.currentTarget.style.transform = "translateY(-2px)";
                    event.currentTarget.style.boxShadow = `0 0 18px color-mix(in oklch, ${topic.color} 18%, transparent)`;
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.background = "var(--lab-fill-0a8f1459)";
                    event.currentTarget.style.transform = "translateY(0)";
                    event.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <span className="flex items-center gap-1" aria-hidden="true">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: topic.color, boxShadow: `0 0 7px ${topic.color}` }} />
                    <span className="tabular-nums" style={{ color: "var(--lab-ink-eedcc7cd)", fontFamily: "'IBM Plex Mono', monospace", fontSize: "8px" }}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className="font-bold leading-tight" style={{ color: topic.color, fontFamily: "'Space Grotesk', sans-serif", fontSize: "9px" }}>
                    {topic.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
