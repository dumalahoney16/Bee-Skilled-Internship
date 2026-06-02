import { useState } from "react";

/**
 * Header component
 * Props:
 *  - title (string): site/app title
 *  - navLinks (array): [{ label, href }]
 */
function Header({ title = "My App", navLinks = [] }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header style={styles.header}>
      <div style={styles.brand}>{title}</div>

      {/* Hamburger toggle (visible on narrow screens via inline style trick) */}
      <button
        style={styles.hamburger}
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav
        style={{
          ...styles.nav,
          display: menuOpen ? "flex" : undefined,
        }}
        aria-label="Main navigation"
      >
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} style={styles.navLink}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

const styles = {
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 2rem",
    height: "64px",
    background: "#1e293b",
    color: "#f8fafc",
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
  },
  brand: {
    fontSize: "1.4rem",
    fontWeight: 700,
    letterSpacing: "0.5px",
  },
  hamburger: {
    background: "none",
    border: "none",
    color: "#f8fafc",
    fontSize: "1.5rem",
    cursor: "pointer",
    display: "none", // hidden by default; shown via media query in index.css
  },
  nav: {
    display: "flex",
    gap: "1.5rem",
  },
  navLink: {
    color: "#94a3b8",
    textDecoration: "none",
    fontSize: "0.95rem",
    transition: "color 0.2s",
  },
};

export default Header;
