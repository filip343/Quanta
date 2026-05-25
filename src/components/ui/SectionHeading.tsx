import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && <div className="eyebrow mb-4">{eyebrow}</div>}
      <h2 className="text-4xl md:text-5xl font-medium leading-[1.05] tracking-tight">
        {title}
      </h2>
      {lede && (
        <p className="mt-5 text-lg text-muted leading-relaxed">{lede}</p>
      )}
    </div>
  );
}
