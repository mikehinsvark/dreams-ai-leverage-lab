import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Download } from "lucide-react";
import { PDF_URLS } from "@/lib/constants";

export default function CTASection() {
  const ref = useScrollReveal();

  return (
    <section id="register" className="py-24" ref={ref} style={{ background: "var(--lab-fill-04c2bc37)" }}>
      <div className="container">
        <div
          className="relative rounded-3xl overflow-hidden p-10 md:p-16 text-center reveal"
          style={{
            background: "linear-gradient(135deg, var(--lab-fill-77576b0c) 0%, var(--lab-fill-01136c20) 100%)",
            border: "1px solid var(--lab-line-428b84f2)",
            boxShadow: "0 0 80px var(--lab-shadow-e7be3843), 0 0 80px var(--lab-shadow-76aa4e5e)",
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse 60% 50% at 50% 50%, var(--lab-fill-51d8dd2a) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10">
            <div className="text-5xl mb-6">🚀</div>
            <h2
              className="mb-4"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                fontWeight: 800,
                color: "var(--lab-ink-698f925b)",
                lineHeight: 1.15,
              }}
            >
              Ready to Build Your{" "}
              <span style={{ color: "var(--lab-ink-415bc7c0)", textShadow: "0 0 30px var(--lab-shadow-8d2ad478)" }}>
                AI Advantage?
              </span>
            </h2>
            <p
              className="text-base max-w-xl mx-auto mb-8 leading-relaxed"
              style={{ color: "var(--lab-ink-376fb9df)", fontFamily: "'DM Sans', sans-serif" }}
            >
              Seats are limited to keep classes interactive. Register now and get the Week 1 Starter Guide the moment you join. Live on Zoom · Recordings included · Free tools to start.
            </p>

            {/* Value props */}
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              {[
                { icon: "⏱️", text: "Save Time" },
                { icon: "📈", text: "Grow Revenue" },
                { icon: "🤝", text: "Build Partnerships" },
                { icon: "🎯", text: "Create Freedom" },
                { icon: "🏆", text: "Live Your Dreams" },
              ].map((v, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
                  style={{
                    background: "var(--lab-fill-ed6188af)",
                    border: "1px solid var(--lab-line-9357156d)",
                    color: "var(--lab-ink-c5fa8595)",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  <span>{v.icon}</span>
                  <span>{v.text}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center mb-6">
              <a
                href="mailto:mikeceo@gmail.com?subject=Register%20Me%20for%20the%20DBR%20AI%20Accelerator"
                className="px-10 py-4 rounded-full font-bold text-lg transition-all duration-200"
                style={{
                  background: "var(--lab-fill-e1965260)",
                  color: "var(--lab-ink-50baacb8)",
                  fontFamily: "'Space Grotesk', sans-serif",
                  boxShadow: "0 0 40px var(--lab-shadow-8d2ad478), 0 4px 20px var(--lab-shadow-590ba4d5)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "scale(1.05)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 0 60px var(--lab-shadow-66cee293), 0 6px 28px var(--lab-shadow-8d2ad478)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "scale(1)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px var(--lab-shadow-8d2ad478), 0 4px 20px var(--lab-shadow-590ba4d5)";
                }}
              >
                Save My Seat — It's Free to Start →
              </a>
            </div>

            {/* PDF Downloads */}
            <div className="flex flex-wrap gap-3 justify-center mb-6">
              <a
                href={PDF_URLS.starterGuide}
                download="DBR-AI-Starter-Guide.pdf"
                className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all duration-200"
                style={{
                  background: "var(--lab-fill-b658a2c2)",
                  color: "var(--lab-ink-29cbe045)",
                  border: "1px solid var(--lab-line-19e50766)",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "var(--lab-fill-bb747028)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px var(--lab-shadow-6ea3eacd)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "var(--lab-fill-b658a2c2)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                <Download size={15} />
                Download AI Starter Guide PDF
              </a>
              <a
                href={PDF_URLS.week1Deck}
                download="DBR-AI-Accelerator-Week1-Deck.pdf"
                className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all duration-200"
                style={{
                  background: "var(--lab-fill-0a93b9a1)",
                  color: "var(--lab-ink-49cec45e)",
                  border: "1px solid var(--lab-line-dca8d6c3)",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "var(--lab-fill-4d6b0d94)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px var(--lab-shadow-0eda3207)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "var(--lab-fill-0a93b9a1)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                <Download size={15} />
                Download Week 1 Deck PDF
              </a>
              <a
                href="https://dreamsfaststart.com"
                className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all duration-200"
                style={{
                  background: "transparent",
                  color: "var(--lab-ink-66753642)",
                  border: "1px solid var(--lab-line-9357156d)",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "var(--lab-fill-ed6188af)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                }}
              >
                ← Back to DBR Fast Start
              </a>
            </div>

            <p
              className="text-xs"
              style={{ color: "var(--lab-ink-62952d30)", fontFamily: "'DM Sans', sans-serif" }}
            >
              Live on Zoom · Recordings included · Free tools to start · Bring a colleague
            </p>
          </div>
        </div>

        {/* Disclaimer */}
        <p
          className="text-center text-xs mt-8 max-w-2xl mx-auto leading-relaxed"
          style={{
            color: "var(--lab-ink-6884b65b)",
            fontFamily: "'DM Sans', sans-serif",
            borderTop: "1px solid oklch(0.78 0.15 175 / 0.08)",
            paddingTop: "2rem",
          }}
        >
          This page is for educational purposes only. Claude, ChatGPT, Manus, and NotebookLM are products of their respective companies; DBR is not affiliated with or compensated by them. Income results vary. DBR training materials are provided for informational use only.
        </p>
      </div>
    </section>
  );
}
