import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import NavItem from "./NavItem";
import MobileMenu from "./MobileMenu";
import EcellLogo from "../global/EcellLogo";
import { navigation, event } from "../../data/event";
import "./Navigation.css";

export default function Navigation({ ready, onPlaceholderAction }) {
  const navRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useGSAP(
    () => {
      if (!ready) return;
      gsap.set(navRef.current, { visibility: "visible", pointerEvents: "auto" });
      gsap.fromTo(
        navRef.current,
        { opacity: 0, y: -15 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
      );
    },
    { dependencies: [ready], scope: navRef }
  );

  return (
    <>
      <header className="nav" ref={navRef}>
        <div className="nav__inner">
          {/* Left brand block: E-CELL BIET logo | BUILTATHON 2026 */}
          <a href="#hero" className="nav__brand-link" aria-label="E-CELL BIET BUILTATHON 2026 Home">
            <EcellLogo size="small" />
            <span className="nav__brand-divider" aria-hidden="true">|</span>
            <span className="nav__brand-event text-display">
              {event.name} <span className="nav__brand-year">{event.year}</span>
            </span>
          </a>

          {/* Center navigation */}
          <nav className="nav__center" aria-label="Primary">
            {navigation.items.map((item) => (
              <NavItem key={item.label} {...item} />
            ))}
          </nav>

          {/* Right action CTAs */}
          <div className="nav__right">
            <button
              type="button"
              className="nav__login text-technical"
              onClick={() => onPlaceholderAction?.(`${navigation.login.label} — coming soon`)}
            >
              {navigation.login.label}
            </button>
            <Link to="/register" className="nav__register text-technical">
              {navigation.primaryCTA.label}
            </Link>
            <button
              type="button"
              className="nav__toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        items={navigation.items}
        login={navigation.login}
        onClose={() => setMenuOpen(false)}
        onLoginClick={() => onPlaceholderAction?.(`${navigation.login.label} — coming soon`)}
      />
    </>
  );
}
