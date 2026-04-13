"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui", padding: 24, background: "#faf9fc", color: "#173f65" }}>
        <h1 style={{ fontSize: 20 }}>FitFuel hit a fatal error</h1>
        <p style={{ fontSize: 14, opacity: 0.85 }}>{error.message}</p>
        <button
          type="button"
          onClick={() => reset()}
          style={{
            marginTop: 16,
            padding: "12px 20px",
            borderRadius: 12,
            border: "none",
            background: "#173f65",
            color: "#fff",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Reload
        </button>
      </body>
    </html>
  );
}
