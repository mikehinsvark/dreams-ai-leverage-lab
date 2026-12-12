import { useScrollReveal } from "@/hooks/useScrollReveal";

const industries = [
  {
    emoji: "🛡️",
    title: "Life Insurance Agents",
    desc: "Follow-up that converts, policy explanations, client reviews, and recruiting — all on autopilot.",
    color: "teal",
    cardClass: "glow-card-teal",
    titleColor: "var(--lab-ink-415bc7c0)",
  },
  {
    emoji: "🏠",
    title: "Real Estate Agents",
    desc: "Listing descriptions, buyer/seller nurture sequences, market reports, and open-house follow-up.",
    color: "purple",
    cardClass: "glow-card-purple",
    titleColor: "var(--lab-ink-49cec45e)",
  },
  {
    emoji: "💵",
    title: "Loan Officers",
    desc: "Pre-approval follow-up, program comparisons, and referral partner outreach that gets responses.",
    color: "gold",
    cardClass: "glow-card-gold",
    titleColor: "var(--lab-ink-29cbe045)",
  },
  {
    emoji: "🚀",
    title: "Entrepreneurs",
    desc: "Content creation, customer communication, admin automation, and business development at scale.",
    color: "blue",
    cardClass: "glow-card-blue",
    titleColor: "var(--lab-ink-425a60be)",
  },
  {
    emoji: "🤝",
    title: "DBR B2B Agents",
    desc: "Everything above, plus AI-powered prospecting of business owners for B2B group sales at scale.",
    color: "green",
    cardClass: "glow-card-green",
    titleColor: "var(--lab-ink-224954bd)",
  },
];

export default function WhoSection() {
  const ref = useScrollReveal();

  return (
    <section id="who" className="py-24" ref={ref} style={{ background: "var(--lab-fill-04c2bc37)" }}>
      <div className="container">
        <div className="sec-divider reveal">
          <div className="sec-divider-line" />
          <span className="sec-divider-label">Built For Producers</span>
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
            Who This Is For
          </h2>
          <p
            className="text-base max-w-xl mx-auto reveal"
            style={{ color: "var(--lab-ink-376fb9df)", fontFamily: "'DM Sans', sans-serif" }}
          >
            If you're a working producer who wants more business — not a coding career — this is your program.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((ind, i) => (
            <div
              key={i}
              className={`${ind.cardClass} reveal rounded-2xl p-6`}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="text-4xl mb-4">{ind.emoji}</div>
              <h3
                className="text-lg font-bold mb-2"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: ind.titleColor }}
              >
                {ind.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--lab-ink-376fb9df)", fontFamily: "'DM Sans', sans-serif" }}
              >
                {ind.desc}
              </p>
            </div>
          ))}

          {/* Tagline card */}
          <div
            className="reveal rounded-2xl p-6 flex flex-col justify-center"
            style={{
              background: "linear-gradient(135deg, var(--lab-fill-6571ef28), var(--lab-fill-566d2474))",
              border: "1px solid var(--lab-line-9357156d)",
            }}
          >
            <div className="text-3xl mb-3">✅</div>
            <div
              className="text-base font-bold mb-2"
              style={{ color: "var(--lab-ink-698f925b)", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Practical · Actionable · No Coding · Real Results
            </div>
            <div
              className="text-sm italic"
              style={{ color: "var(--lab-ink-29cbe045)", fontFamily: "'DM Sans', sans-serif" }}
            >
              "Built for entrepreneurs, not developers."
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
