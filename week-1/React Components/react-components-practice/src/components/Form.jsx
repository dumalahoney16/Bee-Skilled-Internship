import { useState } from "react";
import Button from "./Button";

/**
 * Form component — Contact / Sign-up form
 * Props:
 *  - fields (array): [{ name, label, type, required, placeholder }]
 *  - onSubmit (func): receives the form data object
 *  - submitLabel (string)
 *  - title (string)
 */
function Form({
  fields = defaultFields,
  onSubmit,
  submitLabel = "Submit",
  title = "Contact Us",
}) {
  // Build initial state from fields array
  const initialValues = Object.fromEntries(fields.map((f) => [f.name, ""]));
  const initialErrors = Object.fromEntries(fields.map((f) => [f.name, ""]));

  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState(initialErrors);
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const newErrors = {};
    fields.forEach(({ name, label, required, type }) => {
      const val = values[name].trim();
      if (required && !val) {
        newErrors[name] = `${label} is required.`;
      } else if (type === "email" && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        newErrors[name] = "Enter a valid email address.";
      } else {
        newErrors[name] = "";
      }
    });
    return newErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    const hasErrors = Object.values(newErrors).some(Boolean);
    if (hasErrors) return;

    setSubmitted(true);
    onSubmit?.(values);
  }

  function handleReset() {
    setValues(initialValues);
    setErrors(initialErrors);
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div style={styles.successBox} role="alert">
        <span style={styles.successIcon}>✓</span>
        <p style={styles.successText}>Thanks! Your form was submitted successfully.</p>
        <Button variant="secondary" size="sm" onClick={handleReset}>
          Submit another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate style={styles.form} aria-label={title}>
      <h2 style={styles.formTitle}>{title}</h2>

      {fields.map(({ name, label, type = "text", required, placeholder }) => (
        <div key={name} style={styles.fieldGroup}>
          <label htmlFor={name} style={styles.label}>
            {label}
            {required && <span style={styles.required}> *</span>}
          </label>

          {type === "textarea" ? (
            <textarea
              id={name}
              name={name}
              value={values[name]}
              onChange={handleChange}
              placeholder={placeholder}
              rows={4}
              style={{
                ...styles.input,
                resize: "vertical",
                ...(errors[name] ? styles.inputError : {}),
              }}
              aria-describedby={errors[name] ? `${name}-error` : undefined}
              aria-invalid={!!errors[name]}
            />
          ) : (
            <input
              id={name}
              name={name}
              type={type}
              value={values[name]}
              onChange={handleChange}
              placeholder={placeholder}
              style={{
                ...styles.input,
                ...(errors[name] ? styles.inputError : {}),
              }}
              aria-describedby={errors[name] ? `${name}-error` : undefined}
              aria-invalid={!!errors[name]}
            />
          )}

          {errors[name] && (
            <span id={`${name}-error`} style={styles.errorText} role="alert">
              {errors[name]}
            </span>
          )}
        </div>
      ))}

      <div style={styles.actions}>
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
        <Button type="button" variant="secondary" onClick={handleReset}>
          Reset
        </Button>
      </div>
    </form>
  );
}

// Default fields used when no `fields` prop is passed
const defaultFields = [
  { name: "name", label: "Full Name", type: "text", required: true, placeholder: "Jane Doe" },
  { name: "email", label: "Email", type: "email", required: true, placeholder: "jane@example.com" },
  { name: "message", label: "Message", type: "textarea", required: true, placeholder: "Write your message…" },
];

const styles = {
  form: {
    background: "#fff",
    borderRadius: "12px",
    padding: "2rem",
    boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
    maxWidth: "480px",
    width: "100%",
  },
  formTitle: {
    margin: "0 0 1.5rem",
    fontSize: "1.3rem",
    color: "#1e293b",
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    marginBottom: "1.1rem",
  },
  label: {
    fontSize: "0.88rem",
    fontWeight: 600,
    color: "#374151",
    marginBottom: "0.35rem",
  },
  required: {
    color: "#ef4444",
  },
  input: {
    padding: "0.55rem 0.85rem",
    border: "1.5px solid #e2e8f0",
    borderRadius: "6px",
    fontSize: "0.95rem",
    color: "#1e293b",
    outline: "none",
    transition: "border-color 0.2s",
    fontFamily: "inherit",
  },
  inputError: {
    borderColor: "#ef4444",
  },
  errorText: {
    color: "#ef4444",
    fontSize: "0.78rem",
    marginTop: "0.25rem",
  },
  actions: {
    display: "flex",
    gap: "0.75rem",
    marginTop: "1.25rem",
  },
  successBox: {
    background: "#f0fdf4",
    border: "1.5px solid #86efac",
    borderRadius: "12px",
    padding: "2rem",
    textAlign: "center",
    maxWidth: "480px",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.75rem",
  },
  successIcon: {
    fontSize: "2.5rem",
    color: "#22c55e",
  },
  successText: {
    margin: 0,
    color: "#166534",
    fontWeight: 500,
  },
};

export default Form;
