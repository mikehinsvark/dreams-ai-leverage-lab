import { useScrollReveal } from "@/hooks/useScrollReveal";

const TOOLS_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663540400260/NPKEju6a8tZEcsR375b28w/hero-tools-4HWCWkUkvUfT4PVf3JxS8d.webp";

const tools = [
  {
    icon: "🧠",
    name: "Claude",
    tag: "Home Base",
    tagColor: "var(--lab-ink-415bc7c0)",
    tagBg: "var(--lab-fill-658f85cc)",
    tagBorder: "var(--lab-line-50aeb09f)",
    cardClass: "glow-card-teal",
    nameColor: "var(--lab-ink-415bc7c0)",
    desc: "Your thinking partner for writing, strategy, scripts, and research.",
    features: [
      "Projects keep your business context loaded",
      "Free to start — upgrade when you're getting results",
      "Used every single week of the program",
    ],
    week: "Start Week 1",
  },
  {
    icon: "⚙️",
    name: "Claude Cowork",
    tag: "The Doer",
    tagColor: "var(--lab-ink-49cec45e)",
    tagBg: "var(--lab-fill-0a93b9a1)",
    tagBorder: "var(--lab-line-ab17ec77)",
    cardClass: "glow-card-purple",
    nameColor: "var(--lab-ink-49cec45e)",
    desc: "Builds real documents, spreadsheets, and decks — and runs tasks on a schedule.",
    features: [
      "Automatic morning briefings",
      "Works with your actual files",
      "Scheduled tasks run while you sleep",
    ],
    week: "Introduced Week 8",
  },
  {
    icon: "💬",
    name: "ChatGPT",
    tag: "Second Opinion",
    tagColor: "var(--lab-ink-425a60be)",
    tagBg: "var(--lab-fill-2c534b9e)",
    tagBorder: "var(--lab-line-d51cbfcb)",
    cardClass: "glow-card-blue",
    nameColor: "var(--lab-ink-425a60be)",
    desc: "Voice mode for practicing scripts and objections out loud, plus image generation.",
    features: [
      "Role-play your toughest objection",
      "Practice phone scripts in the car",
      "Free to start",
    ],
    week: "Start Week 1",
  },
  {
    icon: "🚀",
    name: "Manus",
    tag: "The Delegator",
    tagColor: "var(--lab-ink-29cbe045)",
    tagBg: "var(--lab-fill-b658a2c2)",
    tagBorder: "var(--lab-line-3af7a51a)",
    cardClass: "glow-card-gold",
    nameColor: "var(--lab-ink-29cbe045)",
    desc: "Hand it whole projects and get back finished work — reports, decks, simple pages.",
    features: [
      "Reports, decks & pages from one prompt",
      "Browses the web and delivers finished work",
      "Free credits to start",
    ],
    week: "Introduced Week 9",
  },
  {
    icon: "📚",
    name: "NotebookLM",
    tag: "Learning Engine",
    tagColor: "var(--lab-ink-224954bd)",
    tagBg: "var(--lab-fill-12f7976b)",
    tagBorder: "var(--lab-line-b0322dcc)",
    cardClass: "glow-card-green",
    nameColor: "var(--lab-ink-224954bd)",
    desc: "Turn your documents into podcasts, quizzes, and a personal tutor that only knows YOUR business.",
    features: [
      "Audio Overviews — learn in the car",
      "Flashcards and quizzes from your docs",
      "Free from Google",
    ],
    week: "Introduced Week 7",
  },
];

export default function ToolStackSection() {
  const ref = useScrollReveal();

  return (
    <section id="tools" className="py-24" ref={ref} style={{ background: "var(--lab-fill-04c2bc37)" }}>
      <div className="container">
        <div className="sec-divider reveal">
          <div className="sec-divider-line" />
          <span className="sec-divider-label">The Tool Stack</span>
          <div className="sec-divider-line-rev" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2
              className="mb-4 reveal"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                fontWeight: 800,
                color: "var(--lab-ink-698f925b)",
                lineHeight: 1.15,
              }}
            >
              Five Tools.{" "}
              <span style={{ color: "var(--lab-ink-415bc7c0)", textShadow: "0 0 30px var(--lab-shadow-bad1c3d9)" }}>
                All Start Free.
              </span>
            </h2>
            <p
              className="mb-6 text-base leading-relaxed reveal"
              style={{ color: "var(--lab-ink-376fb9df)", fontFamily: "'DM Sans', sans-serif" }}
            >
              Students need only free accounts for Weeks 1–6. Paid upgrades are introduced only when you're already getting results and know exactly what you're paying for.
            </p>
            <div
              className="p-4 rounded-xl reveal"
              style={{
                background: "var(--lab-fill-830690a3)",
                border: "1px solid var(--lab-line-7cebec22)",
              }}
            >
              <p
                className="text-sm font-semibold"
                style={{ color: "var(--lab-ink-29cbe045)", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                💡 No tool overwhelm. We introduce each tool only when you're ready for it — and only when it will immediately make you money.
              </p>
            </div>
          </div>
          <div className="reveal rounded-2xl overflow-hidden" style={{ boxShadow: "0 0 40px var(--lab-shadow-b0dd3ee6)" }}>
            <img
              src={TOOLS_IMAGE}
              alt="AI Tool Stack"
              className="w-full h-64 object-cover"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map((tool, i) => (
            <div
              key={i}
              className={`${tool.cardClass} reveal rounded-2xl p-6`}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{
                    background: tool.tagBg,
                    boxShadow: `0 0 14px ${tool.tagBorder}`,
                  }}
                >
                  {tool.icon}
                </div>
                <div>
                  <div
                    className="text-lg font-black"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", color: tool.nameColor }}
                  >
                    {tool.name}
                  </div>
                  <div
                    className="text-xs px-2 py-0.5 rounded-full inline-block mt-0.5"
                    style={{
                      background: tool.tagBg,
                      color: tool.tagColor,
                      border: `1px solid ${tool.tagBorder}`,
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}
                  >
                    {tool.tag}
                  </div>
                </div>
              </div>
              <p
                className="text-sm mb-4 leading-relaxed"
                style={{ color: "var(--lab-ink-376fb9df)", fontFamily: "'DM Sans', sans-serif" }}
              >
                {tool.desc}
              </p>
              <ul className="space-y-2 mb-4">
                {tool.features.map((f, fi) => (
                  <li key={fi} className="flex items-start gap-2 text-xs" style={{ color: "var(--lab-ink-376fb9df)", fontFamily: "'DM Sans', sans-serif" }}>
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5"
                      style={{ background: tool.nameColor, boxShadow: `0 0 6px ${tool.tagBorder}` }}
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <div
                className="text-xs font-semibold"
                style={{ color: "var(--lab-ink-62952d30)", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {tool.week}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
