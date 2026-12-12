import { useEffect, useState, useCallback } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

// Design: Electric Blueprint — vertical section scroll navigator
// Fixed to right edge of the boxed container, up/down arrows + active dot indicator

const SECTIONS = [
  { id: "hero",       label: "Home" },
  { id: "about",      label: "About" },
  { id: "who",        label: "Who It's For" },
  { id: "master",     label: "Skills" },
  { id: "how",        label: "How It Works" },
  { id: "curriculum", label: "Curriculum" },
  { id: "tools",      label: "Tool Stack" },
  { id: "b2b",        label: "B2B Opportunity" },
  { id: "register",   label: "Get Started" },
];

export default function SectionScrollNav() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  // Track which section is in view
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach((section, i) => {
      const el = document.getElementById(section.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveIndex(i);
        },
        { threshold: 0.35 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Show nav after scrolling past hero
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = useCallback((index: number) => {
    const id = SECTIONS[index]?.id;
    if (!id) return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const goUp = () => {
    const next = Math.max(0, activeIndex - 1);
    scrollTo(next);
  };

  const goDown = () => {
    const next = Math.min(SECTIONS.length - 1, activeIndex + 1);
    scrollTo(next);
  };

  return (
    <div
      className="fixed z-40 flex flex-col items-center gap-2 transition-all duration-500"
      style={{
        right: "max(calc((100vw - 1100px) / 2 - 44px), 8px)",
        top: "50%",
        transform: "translateY(-50%)",
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      {/* Up button */}
      <button
        onClick={goUp}
        disabled={activeIndex === 0}
        className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
        style={{
          background: activeIndex === 0 ? "var(--lab-fill-01d536f2)" : "var(--lab-fill-6dc641bc)",
          border: "1px solid var(--lab-line-d2fdc639)",
          backdropFilter: "blur(10px)",
          color: activeIndex === 0 ? "var(--lab-ink-6884b65b)" : "var(--lab-ink-415bc7c0)",
          boxShadow: activeIndex === 0 ? "none" : "0 0 14px var(--lab-shadow-b0dd3ee6)",
          cursor: activeIndex === 0 ? "default" : "pointer",
        }}
        onMouseEnter={(e) => {
          if (activeIndex === 0) return;
          (e.currentTarget as HTMLElement).style.boxShadow = "0 0 22px var(--lab-shadow-590ba4d5)";
          (e.currentTarget as HTMLElement).style.background = "var(--lab-fill-f2ef9fa4)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.boxShadow = activeIndex === 0 ? "none" : "0 0 14px var(--lab-shadow-b0dd3ee6)";
          (e.currentTarget as HTMLElement).style.background = activeIndex === 0 ? "var(--lab-fill-01d536f2)" : "var(--lab-fill-6dc641bc)";
        }}
        title="Previous section"
        aria-label="Scroll to previous section"
      >
        <ChevronUp size={16} />
      </button>

      {/* Dot indicators */}
      <div className="flex flex-col items-center gap-2 py-1">
        {SECTIONS.map((section, i) => (
          <button
            key={section.id}
            onClick={() => scrollTo(i)}
            title={section.label}
            aria-label={`Go to ${section.label}`}
            className="relative flex items-center justify-center transition-all duration-300"
            style={{
              width: i === activeIndex ? "10px" : "7px",
              height: i === activeIndex ? "10px" : "7px",
            }}
          >
            <span
              className="rounded-full block transition-all duration-300"
              style={{
                width: "100%",
                height: "100%",
                background: i === activeIndex
                  ? "var(--lab-fill-e1965260)"
                  : "var(--lab-fill-4466fd20)",
                boxShadow: i === activeIndex
                  ? "0 0 10px var(--lab-shadow-2c5d1f4f), 0 0 20px var(--lab-shadow-bad1c3d9)"
                  : "none",
              }}
            />
            {/* Tooltip on hover */}
            <span
              className="absolute right-full mr-3 px-2 py-1 rounded text-xs font-medium whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150"
              style={{
                background: "var(--lab-fill-61eb4769)",
                color: "var(--lab-ink-415bc7c0)",
                border: "1px solid var(--lab-line-9357156d)",
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "10px",
              }}
            >
              {section.label}
            </span>
          </button>
        ))}
      </div>

      {/* Down button */}
      <button
        onClick={goDown}
        disabled={activeIndex === SECTIONS.length - 1}
        className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
        style={{
          background: activeIndex === SECTIONS.length - 1
            ? "var(--lab-fill-01d536f2)"
            : "var(--lab-fill-6dc641bc)",
          border: `1px solid ${activeIndex === SECTIONS.length - 1 ? "var(--lab-line-095264fe)" : "var(--lab-line-72dfcad7)"}`,
          backdropFilter: "blur(10px)",
          color: activeIndex === SECTIONS.length - 1 ? "var(--lab-ink-6884b65b)" : "var(--lab-ink-415bc7c0)",
          boxShadow: activeIndex === SECTIONS.length - 1 ? "none" : "0 0 18px var(--lab-shadow-2a86d3bc)",
          cursor: activeIndex === SECTIONS.length - 1 ? "default" : "pointer",
        }}
        onMouseEnter={(e) => {
          if (activeIndex === SECTIONS.length - 1) return;
          (e.currentTarget as HTMLElement).style.boxShadow = "0 0 28px var(--lab-shadow-8d2ad478)";
          (e.currentTarget as HTMLElement).style.background = "var(--lab-fill-f2ef9fa4)";
        }}
        onMouseLeave={(e) => {
          const isLast = activeIndex === SECTIONS.length - 1;
          (e.currentTarget as HTMLElement).style.boxShadow = isLast ? "none" : "0 0 18px var(--lab-shadow-2a86d3bc)";
          (e.currentTarget as HTMLElement).style.background = isLast ? "var(--lab-fill-01d536f2)" : "var(--lab-fill-6dc641bc)";
        }}
        title="Next section"
        aria-label="Scroll to next section"
      >
        <ChevronDown size={16} />
      </button>
    </div>
  );
}
