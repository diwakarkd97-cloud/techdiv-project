import Logo from "./Logo.jsx";
import { footerLinks, socials, contactInfo } from "../data/content.js";
import "./Footer.css";

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>{links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>Live, project-based tech courses that help you build skills and a portfolio.</p>
          <ul className="footer__socials">
            {socials.map((s) => <li key={s.label}><a href={s.href} aria-label={s.label}>{s.short}</a></li>)}
          </ul>
        </div>
        <FooterColumn title="Company" links={footerLinks.company} />
        <FooterColumn title="Courses" links={footerLinks.courses} />
        <div>
          <h3>Contact</h3>
          <ul>{contactInfo.slice(0, 3).map((c) => <li key={c.label}>{c.value}</li>)}</ul>
        </div>
      </div>
      <div className="container footer__bottom">© {new Date().getFullYear()} tech div. All rights reserved.</div>
    </footer>
  );
}
export default Footer;
