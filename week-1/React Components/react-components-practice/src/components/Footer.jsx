/**
 * Footer component
 * Props:
 *  - companyName (string)
 *  - links (array): [{ label, href }]
 *  - year (number): defaults to current year
 */
function Footer({ companyName = "My App", links = [], year = new Date().getFullYear() }) {
  return (
    <footer style={styles.footer}>
      <div style={styles.linksRow}>
        {links.map((link) => (
          <a key={link.href} href={link.href} style={styles.link}>
            {link.label}
          </a>
        ))}
      </div>
      <p style={styles.copy}>
        &copy; {year} {companyName}. All rights reserved.
      </p>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#1e293b",
    color: "#94a3b8",
    textAlign: "center",
    padding: "2rem 1rem",
    marginTop: "auto",
  },
  linksRow: {
    display: "flex",
    justifyContent: "center",
    gap: "1.5rem",
    marginBottom: "0.75rem",
    flexWrap: "wrap",
  },
  link: {
    color: "#64748b",
    textDecoration: "none",
    fontSize: "0.9rem",
    transition: "color 0.2s",
  },
  copy: {
    margin: 0,
    fontSize: "0.85rem",
  },
};

export default Footer;
