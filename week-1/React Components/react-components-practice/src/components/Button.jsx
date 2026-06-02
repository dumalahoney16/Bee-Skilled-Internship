/**
 * Button component
 * Props:
 *  - children (node): button label
 *  - variant ("primary" | "secondary" | "danger"): visual style
 *  - size ("sm" | "md" | "lg")
 *  - disabled (bool)
 *  - onClick (func)
 *  - type ("button" | "submit" | "reset")
 */
function Button({
  children = "Click me",
  variant = "primary",
  size = "md",
  disabled = false,
  onClick,
  type = "button",
}) {
  const baseStyle = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.4rem",
    border: "none",
    borderRadius: "6px",
    fontWeight: 600,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.55 : 1,
    transition: "background 0.2s, transform 0.1s",
    ...sizeStyles[size],
    ...variantStyles[variant],
  };

  return (
    <button type={type} style={baseStyle} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}

const sizeStyles = {
  sm: { padding: "0.35rem 0.85rem", fontSize: "0.8rem" },
  md: { padding: "0.55rem 1.25rem", fontSize: "0.95rem" },
  lg: { padding: "0.75rem 1.75rem", fontSize: "1.05rem" },
};

const variantStyles = {
  primary: { background: "#3b82f6", color: "#fff" },
  secondary: { background: "#e2e8f0", color: "#1e293b" },
  danger: { background: "#ef4444", color: "#fff" },
};

export default Button;
