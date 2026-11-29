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
          background: "#F6F4EF",
          color: "#0E1116",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
          padding: "24px",
        }}
      >
        <div style={{ maxWidth: "28rem", textAlign: "center" }}>
          <p
            style={{
              fontFamily: "ui-monospace, monospace",
              fontSize: "11px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#A32C1E",
            }}
          >
            Fatal error
          </p>
          <h1 style={{ fontSize: "1.6rem", margin: "12px 0 8px" }}>
            GadgetGo failed to start
          </h1>
          <p style={{ fontSize: "0.9rem", lineHeight: 1.6, color: "#6B7178" }}>
            Reload the page. If the problem persists, the application needs to be
            redeployed.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "20px",
              background: "#FF4D1C",
              color: "#1A0B05",
              border: 0,
              padding: "10px 20px",
              fontSize: "11px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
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
