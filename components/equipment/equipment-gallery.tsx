"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function EquipmentGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [active, setActive] = useState(0);
  const count = images.length;

  if (count === 0) {
    return (
      <div className="grid aspect-square w-full place-items-center rounded-2xl border border-border bg-muted text-sm font-medium text-steel">
        No image provided
      </div>
    );
  }

  const current = images[Math.min(active, count - 1)];
  const go = (delta: number) =>
    setActive((index) => (index + delta + count) % count);

  return (
    <div>
      <div
        className="group relative aspect-square w-full overflow-hidden rounded-2xl border border-border bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/30"
        tabIndex={0}
        role="group"
        aria-label={`${name} photo gallery`}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            go(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            go(-1);
          }
        }}
      >
        <Image
          src={current}
          alt={`${name} — photo ${active + 1} of ${count}`}
          fill
          priority={active === 0}
          sizes="(max-width: 1024px) 100vw, 640px"
          className="object-cover"
        />

        {count > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-[0_2px_8px_rgba(21,24,29,0.2)] backdrop-blur transition hover:bg-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-[0_2px_8px_rgba(21,24,29,0.2)] backdrop-blur transition hover:bg-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
            >
              <ChevronRight className="size-5" />
            </button>
            <span className="absolute bottom-3 right-3 rounded-full bg-ink/70 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
              {active + 1} / {count}
            </span>
          </>
        ) : null}
      </div>

      {count > 1 ? (
        <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show photo ${index + 1} of ${count}`}
              aria-current={index === active ? "true" : undefined}
              className={cn(
                "relative size-20 shrink-0 overflow-hidden rounded-xl border-2 bg-muted transition",
                index === active
                  ? "border-signal"
                  : "border-transparent opacity-80 hover:opacity-100",
              )}
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
