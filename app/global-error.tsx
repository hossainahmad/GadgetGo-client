"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app] fatal error", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
          background: "#faf9f6",
          color: "#15181d",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
          padding: "24px",
        }}
      >
        <div style={{ maxWidth: "28rem", textAlign: "center" }}>
          <p
            style={{
              fontSize: "13px",
              fontWeight: 600,
              color: "#e8481c",
              margin: 0,
            }}
          >
            Fatal error
          </p>
          <h1
            style={{
              fontSize: "1.9rem",
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              margin: "14px 0 10px",
            }}
          >
            GadgetGo failed to start
          </h1>
          <p style={{ fontSize: "1rem", lineHeight: 1.6, color: "#6b7280" }}>
            Reload the page. If the problem persists, the application needs to be
            redeployed.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "24px",
              background: "#e8481c",
              color: "#ffffff",
              border: 0,
              borderRadius: "9999px",
              padding: "12px 24px",
              fontSize: "1rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Reload
          </button>
        </div>
      </body>
    </html>
  );
}
