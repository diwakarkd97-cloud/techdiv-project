import "./Logo.css";
// The tech div logo: code brackets with a graduation cap in the middle.
function Logo({ light = false }) {
  return (
    <a href="#home" className="logo" aria-label="tech div home">
      <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill="#2B50F0" />
        <path d="M15 12l-7 8 7 8M25 12l7 8-7 8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 11l6 3.5-6 3.5-6-3.5z" fill="#FFC53D" />
        <path d="M16.5 19v3c0 1.6 7 1.6 7 0v-3" fill="none" stroke="#FFC53D" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="logo__text" style={{ color: light ? "#fff" : "var(--navy)" }}>
        tech <b style={{ color: light ? "var(--sun)" : "var(--cobalt)" }}>div</b>
      </span>
    </a>
  );
}
export default Logo;
