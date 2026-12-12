/* Electric Blueprint × Quantum Bolt footer: official brand lockup, restrained cyan accents, and clear DBR parent-company attribution. */
import brandLogo from "@/assets/brand/ai-leverage-lab-logo-dark.svg";

import brandLogoLight from "@/assets/brand/ai-leverage-lab-logo-light.svg";

const footerLinks = [
  { label: "Fast Start", href: "https://dreamsfaststart.com" },
  { label: "Renewals For Life", href: "https://renewalsforlife.com/" },
  { label: "AI Genie Bundle", href: "/bundle/", featured: true },
  { label: "B2B Income Calculator", href: "https://dreamsincal-lifetime.manus.space/#quantum" },
];

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--lab-fill-76a76fc5)",
        borderTop: "1px solid var(--lab-line-af879ab3)",
      }}
    >
      <div className="container py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Quantum Bolt brand */}
          <div className="text-center md:text-left">
            <a
              href="/"
              aria-label="AI Leverage Lab home"
              className="inline-block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E7E0]/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#03090D]"
            >
              <img
                src={brandLogo}
                alt="AI Leverage Lab — While You Sleep"
                className="lab-brand-dark h-auto w-[280px] max-w-full"
              />
              <img src={brandLogoLight} alt="AI Leverage Lab — While You Sleep" className="lab-brand-light h-auto w-[280px] max-w-full" />
            </a>
            <div
              className="mt-1 text-xs"
              style={{ color: "var(--lab-ink-62952d30)", fontFamily: "'DM Sans', sans-serif" }}
            >
              A Dreams Business Resources innovation · dreamsfaststart.com
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-4 md:gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.featured ? undefined : "_blank"}
                rel={link.featured ? undefined : "noopener noreferrer"}
                className="text-sm font-semibold rounded-full px-1.5 py-0.5 transition-all duration-150"
                style={{
                  color: link.featured ? "var(--lab-ink-668141aa)" : "var(--lab-ink-415bc7c0)",
                  fontFamily: "'DM Sans', sans-serif",
                  textShadow: link.featured ? "0 0 12px var(--lab-shadow-5f7e454a)" : "none",
                  borderBottom: link.featured
                    ? "1px solid var(--lab-line-696b8c57)"
                    : "1px solid transparent",
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.opacity = "0.7")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.opacity = "1")}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div
          className="mt-6 pt-6 text-center text-xs leading-relaxed"
          style={{
            color: "var(--lab-ink-6884b65b)",
            borderTop: "1px solid var(--lab-line-46538ef9)",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          © 2026 Dreams Business Resources · Mike Hinsvark, Senior Agency Partner ·{" "}
          <a
            href="mailto:mikeceo@gmail.com"
            style={{ color: "var(--lab-ink-415bc7c0)" }}
          >
            mikeceo@gmail.com
          </a>
          <br />
          All rights reserved. Income results vary. This training material is for educational purposes only.
        </div>
      </div>
    </footer>
  );
}
