"use client";

import { useEffect } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app] unhandled error", error);
  }, [error]);

  return (
    <div className="container-gg grid min-h-[70dvh] place-items-center py-20">
      <div className="max-w-md text-center">
        <p className="overline">Something broke</p>
        <h1 className="heading-display mt-3">This page could not load</h1>
        <p className="mt-3 text-base leading-relaxed text-steel">
          The API may be unavailable, or the request failed unexpectedly. Try
          again — if it keeps happening, check that the server is running.
        </p>
        {error.digest ? (
          <p className="mt-3 text-xs font-medium text-steel">
            ref: {error.digest}
          </p>
        ) : null}
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className={buttonVariants({ size: "lg" })}
          >
            Try again
          </button>
          <Link
            href="/"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}
