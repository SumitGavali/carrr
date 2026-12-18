"use client";

import { useState } from "react";
import { config } from "../../../config";

const links = [
  ["Services", "#services"],
  ["Gallery", "#gallery"],
  ["Reviews", "#reviews"],
  ["Location", "#location"],
  ["Contact", "#contact"],
].filter(([label]) => label !== "Reviews" || config.reviews.length >= 3);

function messageUrl() {
  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${config.businessName}, I’d like to enquire about detailing for my car.`,
  )}`;
}

function Brand() {
  return (
    <a className="brand-lockup" href="#home" aria-label={`${config.businessName}, home`}>
      <span className="brand-symbol">{config.businessName.charAt(0)}<span>.</span></span>
      <span className="brand-name">{config.businessName}</span>
    </a>
  );
}

export function SiteNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="navigation page-gutter" aria-label="Main navigation">
        <Brand />
        <div className={`nav-links${menuOpen ? " is-open" : ""}`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="button button-gold nav-mobile-cta"
            href={messageUrl()}
            target="_blank"
            rel="noreferrer"
          >
            Book on WhatsApp
          </a>
        </div>
        <a
          className="button button-gold nav-desktop-cta"
          href={messageUrl()}
          target="_blank"
          rel="noreferrer"
        >
          Book on WhatsApp <span aria-hidden="true">↗</span>
        </a>
        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
      </nav>
    </header>
  );
}

export function MobileActionBar() {
  return (
    <div className="mobile-action-bar" aria-label="Quick contact">
      <a href={messageUrl()} target="_blank" rel="noreferrer">
        <span aria-hidden="true">↗</span> WhatsApp
      </a>
      <a href={`tel:${config.phone.replace(/[^\d+]/g, "")}`}>
        <span aria-hidden="true">⌕</span> Call
      </a>
    </div>
  );
}
