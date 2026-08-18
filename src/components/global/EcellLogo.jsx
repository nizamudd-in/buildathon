import React from "react";
import "./EcellLogo.css";

/**
 * Reusable E-CELL BIET Logo component using the official uploaded logo.
 */
export default function EcellLogo({ className = "", size = "medium" }) {
  return (
    <div className={`ecell-logo-wrap ecell-logo-wrap--${size} ${className}`}>
      <img
        src="/images/branding/ChatGPT Image Aug 18, 2026, 01_36_26 PM.png"
        alt="E-CELL BIET Logo"
        className="ecell-logo-img"
        loading="eager"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "/images/branding/ecell-biet-logo.png";
        }}
      />
    </div>
  );
}
