import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  overline,
  title,
  description,
  align = "left",
  className,
  action,
}: {
  index?: string;
  overline: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  action?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
        align === "center" && "md:flex-col md:items-center md:text-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <p className="overline">
          {index ? `${index} — ` : ""}
          {overline}
        </p>
        <h2 className="heading-display mt-2.5">{title}</h2>
        {description ? (
          <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-steel">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
