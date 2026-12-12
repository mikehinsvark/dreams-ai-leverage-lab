/* Dreams ecosystem finish: official partner artwork, colorful destinations and preserved Lab links. */
import type { MouseEvent } from "react";
import ecosystemMarkup from "@/assets/brand/dbr-ecosystem-footer.html?raw";

const footerLinks = [
  { label: "Fast Start", href: "https://dreamsfaststart.com" },
  { label: "Renewals For Life", href: "https://renewalsforlife.com/" },
  { label: "AI Genie Bundle", href: "/bundle/", featured: true },
  { label: "B2B Income Calculator", href: "https://dreamsincal-lifetime.manus.space/#quantum" },
];

export default function Footer() {
  function handleFooterClick(event: MouseEvent<HTMLElement>) {
    const link = (event.target as HTMLElement).closest("[data-dbr-back-top]");
    if (!link) return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  return (
    <footer aria-label="AI Leverage Lab and Dreams ecosystem" onClick={handleFooterClick}>
      <div dangerouslySetInnerHTML={{ __html: ecosystemMarkup }} />
      <div className="lab-footer-tail">
        <nav aria-label="AI Leverage Lab resources">
          {footerLinks.map((link) => (
            <a key={link.href} href={link.href} target={link.featured ? undefined : "_blank"} rel={link.featured ? undefined : "noopener noreferrer"}
              style={link.featured ? { color: "var(--lab-ink-668141aa)", textShadow: "0 0 12px var(--lab-shadow-5f7e454a)", borderBottom: "1px solid var(--lab-line-696b8c57)", fontWeight: 700 } : undefined}>
              {link.label}
            </a>
          ))}
        </nav>
        <p>A Dreams Business Resources innovation · dreamsfaststart.com</p>
        <p>© 2026 Dreams Business Resources · Mike Hinsvark, Senior Agency Partner · <a href="mailto:mikeceo@gmail.com">mikeceo@gmail.com</a></p>
        <p>All rights reserved. Income results vary. This training material is for educational purposes only.</p>
      </div>
    </footer>
  );
}
