import { LogoMark } from "../lib/icons";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__row">
        <div className="site-footer__brand">
          <LogoMark />
          <span>Cadence</span>
        </div>
        <nav aria-label="Footer">
          <ul className="site-footer__links">
            <li>
              <a href="#features">System</a>
            </li>
            <li>
              <a href="#pricing">Pricing</a>
            </li>
            <li>
              <a href="#proof">Proof</a>
            </li>
          </ul>
        </nav>
        <p className="site-footer__copy">&copy; {new Date().getFullYear()} Cadence Systems, Inc.</p>
      </div>
    </footer>
  );
}
