import "./WhyUs.css";

// Simple line icons, drawn on a 24x24 grid.
const icons = {
  live: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M9 20h6M12 16v4" /></>,
  mentor: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>,
  project: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  career: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V4h6v3" /></>,
  cert: <><circle cx="12" cy="9" r="6" /><path d="M8.5 14L7 22l5-3 5 3-1.5-8" /></>,
  flex: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
};

function FeatureCard({ icon, title, text }) {
  return (
    <article className="feature-card">
      <span className="feature-card__icon">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[icon]}</svg>
      </span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}
export default FeatureCard;
