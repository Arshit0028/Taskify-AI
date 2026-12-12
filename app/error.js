"use client";

export default function Error({ error, reset }) {
  return (
    <main style={{ maxWidth: 480, margin: "4rem auto", padding: "0 1.25rem", textAlign: "center" }}>
      <h1 style={{ fontSize: "1.4rem" }}>Something went wrong</h1>
      <p style={{ color: "var(--text-muted)" }}>
        {error?.message || "An unexpected error occurred."}
      </p>
      <button
        type="button"
        onClick={reset}
        style={{
          marginTop: "1rem",
          padding: "0.6rem 1.2rem",
          border: "none",
          borderRadius: 8,
          background: "var(--accent)",
          color: "var(--accent-contrast)",
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        Try again
      </button>
    </main>
  );
}
