import { useState } from "react";
import Logo from "./Logo.jsx";
import Button from "./Button.jsx";
import { navLinks } from "../data/content.js";
import "./Navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false); // is the mobile menu open?
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Logo />
        <nav id="main-menu" className={open ? "navbar__menu navbar__menu--open" : "navbar__menu"} aria-label="Main">
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.label}><a href={link.href} onClick={close}>{link.label}</a></li>
            ))}
          </ul>
          <Button href="#contact" onClick={close}>Enroll now</Button>
        </nav>
        <button className="navbar__burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-menu" aria-label={open ? "Close menu" : "Open menu"}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
export default Navbar;
