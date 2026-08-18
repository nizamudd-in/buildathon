import { useEffect } from "react";
import NavItem from "./NavItem";

export default function MobileMenu({ open, items, login, onClose, onLoginClick }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      className={`mobile-menu${open ? " mobile-menu--open" : ""}`}
      aria-hidden={!open}
    >
      <nav className="mobile-menu__nav" aria-label="Mobile navigation">
        {items.map((item) => (
          <NavItem key={item.label} {...item} onClick={onClose} />
        ))}
        <button type="button" className="mobile-menu__login text-technical" onClick={() => { onLoginClick(); onClose(); }}>
          {login.label}
        </button>
      </nav>
    </div>
  );
}
