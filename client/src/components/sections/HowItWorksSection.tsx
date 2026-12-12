import { useScrollReveal } from "@/hooks/useScrollReveal";

const steps = [
  {
    num: "📅",
    title: "Show Up Weekly",
    desc: "One live 45–60 min class, same day and time every week",
    color: "var(--lab-ink-c5fa8595)",
  },
  {
    num: "👀",
    title: "Watch It Built Live",
    desc: "Real demos for YOUR industry — no theory-only slides",
    color: "var(--lab-ink-49cec45e)",
  },
  {
    num: "✅",
    title: "Apply It That Week",
    desc: "One homework assignment that makes you money before next class",
    color: "var(--lab-ink-415bc7c0)",
  },
  {
    num: "🏆",
    title: "Share Your Win",
    desc: "We open every class with recognition — celebrate every result",
    color: "var(--lab-ink-29cbe045)",
  },
];

export default function HowItWorksSection() {
  const ref = useScrollReveal();

  return (
    <section id="how" className="py-24" ref={ref} style={{ background: "var(--lab-fill-04c2bc37)" }}>
      <div className="container">
        <div className="sec-divider reveal">
          <div className="sec-divider-line" />
          <span className="sec-divider-label">How It Works</span>
          <div className="sec-divider-line-rev" />
        </div>

        <div className="text-center mb-12">
          <h2
            className="mb-4 reveal"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
              fontWeight: 800,
              color: "var(--lab-ink-698f925b)",
            }}
          >
            The Weekly Rhythm
          </h2>
          <p
            className="text-base max-w-xl mx-auto reveal"
            style={{ color: "var(--lab-ink-376fb9df)", fontFamily: "'DM Sans', sans-serif" }}
          >
            Simple. Consistent. Results-driven. Every week builds on the last.
          </p>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 rounded-2xl overflow-hidden reveal"
          style={{ border: "1px solid var(--lab-line-9357156d)", boxShadow: "0 0 40px var(--lab-shadow-142889a2)" }}
        >
          {steps.map((step, i) => (
            <div
              key={i}
              className="p-8 text-center transition-colors duration-200"
              style={{
                background: "var(--lab-fill-2ac98ed8)",
                borderRight: i < steps.length - 1 ? "1px solid var(--lab-line-af879ab3)" : "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--lab-fill-20a9e3b8)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--lab-fill-2ac98ed8)";
              }}
            >
              <div className="text-4xl mb-4">{step.num}</div>
              <div
                className="text-sm font-bold mb-2"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: step.color }}
              >
                {step.title}
              </div>
              <div
                className="text-xs leading-relaxed"
                style={{ color: "var(--lab-ink-62952d30)", fontFamily: "'DM Sans', sans-serif" }}
              >
                {step.desc}
              </div>
            </div>
          ))}
        </div>

        {/* Class format breakdown */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { time: "5 min", label: "Wins & Recognition", desc: "Students share results. Celebrate every win publicly.", color: "var(--lab-ink-29cbe045)" },
            { time: "10–15 min", label: "Teach", desc: "One concept, plain English, with industry examples.", color: "var(--lab-ink-415bc7c0)" },
            { time: "20–25 min", label: "Live Demo", desc: "Mike builds it live on screen. No slides-only theory.", color: "var(--lab-ink-49cec45e)" },
            { time: "10 min", label: "Homework + Q&A", desc: "One specific assignment due before next class.", color: "var(--lab-ink-425a60be)" },
          ].map((item, i) => (
            <div
              key={i}
              className="reveal rounded-xl p-5"
              style={{
                background: "var(--lab-fill-2ac98ed8)",
                border: "1px solid var(--lab-line-095264fe)",
                transitionDelay: `${i * 60}ms`,
              }}
            >
              <div
                className="text-2xl font-black mb-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: item.color }}
              >
                {item.time}
              </div>
              <div
                className="text-sm font-bold mb-1"
                style={{ color: "var(--lab-ink-698f925b)", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {item.label}
              </div>
              <div
                className="text-xs leading-relaxed"
                style={{ color: "var(--lab-ink-86a2f68a)", fontFamily: "'DM Sans', sans-serif" }}
              >
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
