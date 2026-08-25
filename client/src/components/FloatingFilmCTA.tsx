import { Play } from "lucide-react";

export default function FloatingFilmCTA() {
  return (
    <a
      href="/ai-era/"
      className="floating-film-cta"
      aria-label="Watch the full-color AI Leverage Lab video"
      title="Watch the full-color AI Leverage Lab video"
    >
      <span className="floating-film-cta__icon" aria-hidden="true">
        <Play size={15} fill="currentColor" />
      </span>
      <span className="floating-film-cta__copy">
        <span className="floating-film-cta__kicker">Lead the AI Era</span>
        <span className="floating-film-cta__title">Watch the Full-Color AI Video</span>
      </span>
    </a>
  );
}
