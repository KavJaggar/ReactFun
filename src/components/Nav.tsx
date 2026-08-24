import { useEffect, useState } from "react";
import "./Nav.css";

const links = [
  { href: "#collections", label: "Collections" },
  { href: "#story", label: "Atelier" },
  { href: "#journal", label: "Journal" },
  { href: "#visit", label: "Visit" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav--solid" : ""}`}>
      <a className="nav__logo" href="#top">
        <span className="nav__mark" aria-hidden="true" />
        Hearth Atelier
      </a>

      <nav className={`nav__links ${open ? "is-open" : ""}`} aria-label="Primary">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>

      <a className="btn btn-primary nav__cta" href="#visit">
        Book a sitting
      </a>

      <button
        className="nav__menu"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
