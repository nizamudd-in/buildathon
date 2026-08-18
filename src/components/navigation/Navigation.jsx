import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import NavItem from "./NavItem";
import MobileMenu from "./MobileMenu";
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
          <a href="#hero" className="nav__brand text-display">
            {event.name}
          </a>

          <nav className="nav__center" aria-label="Primary">
            {navigation.items.map((item) => (
              <NavItem key={item.label} {...item} />
            ))}
          </nav>

          <div className="nav__right">
            <button
              type="button"
              className="nav__login text-technical"
              onClick={() => onPlaceholderAction(`${navigation.login.label} — coming soon`)}
            >
              {navigation.login.label}
            </button>
            <button
              type="button"
              className="nav__register text-technical"
              onClick={() =>
                onPlaceholderAction(`${navigation.primaryCTA.label} opens soon`)
              }
            >
              {navigation.primaryCTA.label}
            </button>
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
        onLoginClick={() => onPlaceholderAction(`${navigation.login.label} — coming soon`)}
      />
    </>
  );
}
