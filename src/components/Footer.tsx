import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div>
          <p className="footer__brand">Hearth Atelier</p>
          <p>Placeholder address · Ojai, CA 93023</p>
        </div>
        <div className="footer__cols">
          <div>
            <h4>Studio</h4>
            <a href="#collections">Collections</a>
            <a href="#story">Atelier</a>
            <a href="#journal">Journal</a>
          </div>
          <div>
            <h4>Visit</h4>
            <a href="#visit">Book a sitting</a>
            <a href="#visit">Private dinners</a>
            <a href="#visit">Workshops</a>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <span>© 2026 Hearth Atelier — fictional concept</span>
        <span>Warm palette practice file</span>
      </div>
    </footer>
  );
}
