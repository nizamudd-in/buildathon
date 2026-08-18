import React from "react";
import { Link } from "react-router-dom";
import EcellLogo from "./EcellLogo";
import { event, navigation } from "../../data/event";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner">
        {/* Left Column: Brand & Tagline */}
        <div className="footer__brand-col">
          <EcellLogo size="medium" />
          <div className="footer__title-group">
            <span className="footer__event text-display">{event.name} {event.year}</span>
            <span className="footer__tagline text-technical">{event.tagline}</span>
          </div>
        </div>

        {/* Center Column: Navigation */}
        <div className="footer__nav-col">
          <p className="footer__heading text-technical">// NAVIGATION</p>
          <nav className="footer__nav">
            {navigation.items.map((item) => (
              <a key={item.label} href={item.href} className="footer__link text-technical">
                {item.label}
              </a>
            ))}
            <Link to="/register" className="footer__link footer__link--highlight text-technical">
              REGISTER
            </Link>
          </nav>
        </div>

        {/* Right Column: Meta Info */}
        <div className="footer__meta-col">
          <p className="footer__heading text-technical">// ORGANIZATION</p>
          <p className="footer__org-text text-body">
            Entrepreneurship Cell (E-CELL)<br />
            Bapuji Institute of Engineering & Technology
          </p>
          <p className="footer__copyright text-technical">
            © {event.year} {event.organization}. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
