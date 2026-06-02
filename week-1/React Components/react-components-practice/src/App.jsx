import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Button from "./components/Button";
import Form from "./components/Form";

// ─── Sample data ────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Cards", href: "#cards" },
  { label: "Buttons", href: "#buttons" },
  { label: "Form", href: "#form" },
];

const FOOTER_LINKS = [
  { label: "Privacy", href: "#privacy" },
  { label: "Terms", href: "#terms" },
  { label: "Contact", href: "#contact" },
];

const CARDS_DATA = [
  {
    id: 1,
    title: "React Fundamentals",
    description: "Learn the core concepts of React including components, props, and state management.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=200&fit=crop",
    badge: "Beginner",
  },
  {
    id: 2,
    title: "Advanced Hooks",
    description: "Deep dive into useEffect, useContext, useReducer, and custom hooks.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=200&fit=crop",
    badge: "Intermediate",
  },
  {
    id: 3,
    title: "State Management",
    description: "Explore global state solutions like Redux Toolkit, Zustand, and React Query.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=200&fit=crop",
    badge: "Advanced",
  },
];

const FORM_FIELDS = [
  { name: "firstName", label: "First Name", type: "text", required: true, placeholder: "Jane" },
  { name: "lastName", label: "Last Name", type: "text", required: true, placeholder: "Doe" },
  { name: "email", label: "Email Address", type: "email", required: true, placeholder: "jane@example.com" },
  { name: "subject", label: "Subject", type: "text", required: false, placeholder: "How can we help?" },
  { name: "message", label: "Message", type: "textarea", required: true, placeholder: "Write your message…" },
];

// ─── App ─────────────────────────────────────────────────────────────────────

function App() {
  const [selectedCard, setSelectedCard] = useState(null);
  const [submittedData, setSubmittedData] = useState(null);
  const [clickCount, setClickCount] = useState(0);

  function handleCardAction(card) {
    setSelectedCard(card);
  }

  function handleFormSubmit(data) {
    setSubmittedData(data);
    console.log("Form submitted:", data);
  }

  return (
    <div style={styles.page}>
      {/* ── Header ── */}
      <Header title="⚛ React Practice" navLinks={NAV_LINKS} />

      <main style={styles.main}>

        {/* ── Hero ── */}
        <section id="home" style={styles.hero}>
          <h1 style={styles.heroTitle}>5 Reusable React Components</h1>
          <p style={styles.heroSub}>
            Demonstrating <strong>props</strong> and <strong>state</strong> with Header, Footer, Card, Button &amp; Form.
          </p>
        </section>

        {/* ── Cards Section ── */}
        <section id="cards" style={styles.section}>
          <h2 style={styles.sectionTitle}>Card Component</h2>
          <p style={styles.sectionDesc}>
            Each card tracks its own <code>liked</code> state. The action button passes data up via a callback prop.
          </p>
          <div style={styles.cardGrid}>
            {CARDS_DATA.map((card) => (
              <Card
                key={card.id}
                title={card.title}
                description={card.description}
                image={card.image}
                badge={card.badge}
                actionLabel="View Course"
                onAction={() => handleCardAction(card)}
              />
            ))}
          </div>

          {/* State lifted from Card */}
          {selectedCard && (
            <div style={styles.toast} role="status">
              📚 You selected: <strong>{selectedCard.title}</strong>
              <button style={styles.toastClose} onClick={() => setSelectedCard(null)} aria-label="Dismiss">✕</button>
            </div>
          )}
        </section>

        {/* ── Buttons Section ── */}
        <section id="buttons" style={styles.section}>
          <h2 style={styles.sectionTitle}>Button Component</h2>
          <p style={styles.sectionDesc}>
            Variants: <code>primary</code>, <code>secondary</code>, <code>danger</code>. Sizes: <code>sm</code>, <code>md</code>, <code>lg</code>.
          </p>

          <div style={styles.buttonShowcase}>
            {/* Variants */}
            <div style={styles.buttonRow}>
              <span style={styles.rowLabel}>Variants</span>
              <Button variant="primary" onClick={() => setClickCount((c) => c + 1)}>Primary</Button>
              <Button variant="secondary" onClick={() => setClickCount((c) => c + 1)}>Secondary</Button>
              <Button variant="danger" onClick={() => setClickCount((c) => c + 1)}>Danger</Button>
            </div>

            {/* Sizes */}
            <div style={styles.buttonRow}>
              <span style={styles.rowLabel}>Sizes</span>
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>

            {/* Disabled */}
            <div style={styles.buttonRow}>
              <span style={styles.rowLabel}>Disabled</span>
              <Button disabled>Disabled</Button>
              <Button variant="danger" disabled>Disabled Danger</Button>
            </div>
          </div>

          {/* Click counter — state demo */}
          <p style={styles.counter}>
            Variant buttons clicked: <strong>{clickCount}</strong>
          </p>
        </section>

        {/* ── Form Section ── */}
        <section id="form" style={styles.section}>
          <h2 style={styles.sectionTitle}>Form Component</h2>
          <p style={styles.sectionDesc}>
            Controlled inputs with per-field validation. Fields are driven by a <code>fields</code> prop array.
          </p>

          <div style={styles.formWrapper}>
            <Form
              title="Get in Touch"
              fields={FORM_FIELDS}
              submitLabel="Send Message"
              onSubmit={handleFormSubmit}
            />

            {/* Show submitted data */}
            {submittedData && (
              <div style={styles.dataPreview}>
                <h3 style={{ margin: "0 0 0.75rem", fontSize: "0.95rem", color: "#1e293b" }}>
                  Submitted Data (state):
                </h3>
                <pre style={styles.pre}>{JSON.stringify(submittedData, null, 2)}</pre>
              </div>
            )}
          </div>
        </section>

      </main>

      {/* ── Footer ── */}
      <Footer companyName="React Practice" links={FOOTER_LINKS} />
    </div>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
    background: "#f8fafc",
    color: "#1e293b",
  },
  main: {
    flex: 1,
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "0 1.5rem 3rem",
    width: "100%",
  },
  hero: {
    textAlign: "center",
    padding: "4rem 1rem 2rem",
  },
  heroTitle: {
    fontSize: "2.2rem",
    fontWeight: 800,
    margin: "0 0 0.75rem",
    background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  heroSub: {
    fontSize: "1.05rem",
    color: "#64748b",
    margin: 0,
  },
  section: {
    marginTop: "3.5rem",
  },
  sectionTitle: {
    fontSize: "1.5rem",
    fontWeight: 700,
    margin: "0 0 0.4rem",
    color: "#1e293b",
  },
  sectionDesc: {
    color: "#64748b",
    marginBottom: "1.5rem",
    fontSize: "0.95rem",
  },
  cardGrid: {
    display: "flex",
    gap: "1.5rem",
    flexWrap: "wrap",
  },
  toast: {
    marginTop: "1.25rem",
    background: "#eff6ff",
    border: "1.5px solid #bfdbfe",
    borderRadius: "8px",
    padding: "0.75rem 1rem",
    color: "#1d4ed8",
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    fontSize: "0.9rem",
  },
  toastClose: {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#1d4ed8",
    fontSize: "0.9rem",
    marginLeft: "0.5rem",
  },
  buttonShowcase: {
    background: "#fff",
    borderRadius: "12px",
    padding: "1.5rem",
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    display: "flex",
    flexDirection: "column",
    gap: "1.25rem",
  },
  buttonRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    flexWrap: "wrap",
  },
  rowLabel: {
    fontSize: "0.8rem",
    fontWeight: 600,
    color: "#94a3b8",
    width: "80px",
    flexShrink: 0,
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  counter: {
    marginTop: "1rem",
    color: "#64748b",
    fontSize: "0.9rem",
  },
  formWrapper: {
    display: "flex",
    gap: "2rem",
    flexWrap: "wrap",
    alignItems: "flex-start",
  },
  dataPreview: {
    background: "#fff",
    borderRadius: "12px",
    padding: "1.5rem",
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    flex: 1,
    minWidth: "260px",
  },
  pre: {
    margin: 0,
    fontSize: "0.82rem",
    color: "#334155",
    background: "#f8fafc",
    padding: "0.75rem",
    borderRadius: "6px",
    overflowX: "auto",
  },
};

export default App;
