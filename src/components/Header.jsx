import { LogoMark } from "../lib/icons";

const NAV_LINKS = [
  { href: "#features", label: "System" },
  { href: "#pricing", label: "Pricing" },
  { href: "#proof", label: "Proof" },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__row">
        <a href="#top" className="site-header__brand" aria-label="Cadence home">
          <LogoMark />
          <span>Cadence</span>
        </a>
        <nav className="site-header__nav" aria-label="Primary">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#pricing" className="site-header__cta">
          Start free
        </a>
      </div>
    </header>
  );
}
