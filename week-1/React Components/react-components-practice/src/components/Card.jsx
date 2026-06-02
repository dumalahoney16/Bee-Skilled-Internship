import { useState } from "react";
import Button from "./Button";

/**
 * Card component
 * Props:
 *  - title (string)
 *  - description (string)
 *  - image (string): URL
 *  - badge (string): optional badge label
 *  - onAction (func): callback for the action button
 *  - actionLabel (string): label for the action button
 */
function Card({
  title = "Card Title",
  description = "Card description goes here.",
  image,
  badge,
  onAction,
  actionLabel = "Learn More",
}) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  function handleLike() {
    setLiked((prev) => !prev);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  }

  return (
    <article style={styles.card}>
      {image && (
        <img src={image} alt={title} style={styles.image} />
      )}

      <div style={styles.body}>
        {badge && <span style={styles.badge}>{badge}</span>}
        <h3 style={styles.title}>{title}</h3>
        <p style={styles.description}>{description}</p>
      </div>

      <div style={styles.footer}>
        {/* Like button — local state demo */}
        <button
          style={{ ...styles.likeBtn, color: liked ? "#ef4444" : "#94a3b8" }}
          onClick={handleLike}
          aria-label={liked ? "Unlike" : "Like"}
        >
          {liked ? "♥" : "♡"} {likeCount}
        </button>

        {onAction && (
          <Button variant="primary" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        )}
      </div>
    </article>
  );
}

const styles = {
  card: {
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    transition: "transform 0.2s, box-shadow 0.2s",
    maxWidth: "320px",
    width: "100%",
  },
  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  },
  body: {
    padding: "1rem 1.25rem",
    flex: 1,
  },
  badge: {
    display: "inline-block",
    background: "#dbeafe",
    color: "#1d4ed8",
    fontSize: "0.72rem",
    fontWeight: 700,
    padding: "0.2rem 0.6rem",
    borderRadius: "999px",
    marginBottom: "0.5rem",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  title: {
    margin: "0 0 0.4rem",
    fontSize: "1.05rem",
    color: "#1e293b",
  },
  description: {
    margin: 0,
    fontSize: "0.88rem",
    color: "#64748b",
    lineHeight: 1.5,
  },
  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0.75rem 1.25rem",
    borderTop: "1px solid #f1f5f9",
  },
  likeBtn: {
    background: "none",
    border: "none",
    fontSize: "1rem",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "0.3rem",
    fontWeight: 600,
  },
};

export default Card;
