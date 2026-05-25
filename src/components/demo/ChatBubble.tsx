import { cn } from "@/lib/cn";

type Props = {
  role: "student" | "tutor";
  children: React.ReactNode;
  kind?: "text" | "equation";
};

export function ChatBubble({ role, children, kind = "text" }: Props) {
  const isStudent = role === "student";
  return (
    <div className={cn("flex w-full", isStudent ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "flex flex-col gap-1 max-w-[88%] md:max-w-[78%]",
          isStudent ? "items-end" : "items-start",
        )}
      >
        <span
          className={cn(
            "font-sans text-[11px] uppercase tracking-[0.18em] font-medium",
            isStudent ? "text-muted" : "text-quanta",
          )}
        >
          {isStudent ? "Student" : "Quanta"}
        </span>
        <div
          className={cn(
            "rounded-2xl px-5 py-3.5 leading-relaxed text-[15px] md:text-base shadow-sm",
            isStudent
              ? "bg-ink text-paper rounded-tr-sm"
              : "bg-white border border-mist text-ink rounded-tl-sm",
            kind === "equation" &&
              "!font-serif italic text-lg !bg-paper-warm/70 !border-photon/30",
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export function TypingBubble() {
  return (
    <div className="flex justify-start">
      <div className="flex flex-col gap-1 items-start">
        <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-quanta font-medium">
          Quanta
        </span>
        <div className="rounded-2xl rounded-tl-sm bg-white border border-mist px-5 py-4 inline-flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-muted"
              style={{ animation: `typing-dot 1.2s ease-in-out ${i * 0.18}s infinite` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
