"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "#work", label: "Work" },
  { href: "#ethglobal", label: "ETHGlobal" },
  { href: "#experience", label: "Experience" },
  { href: "#open-source", label: "Open Source" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" }
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark" href="#top" aria-label="Jimkelly Nzioka home">
          <span className="wordmark-bracket">[</span>
          <span>JM</span>
          <span className="wordmark-bracket">]</span>
          <span className="wordmark-tag">NAIROBI // KE</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? "CLOSE" : "MENU"}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-panel"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-nav-link"
              onClick={() => setMenuOpen(false)}
            >
              <span className="mobile-nav-index">0{idx + 1}</span>
              <span>{item.label}</span>
              <span aria-hidden="true">-&gt;</span>
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
