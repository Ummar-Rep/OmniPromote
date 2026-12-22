import type { ComponentProps, ReactNode } from "react";

export const inputClass =
  "w-full rounded-xl border-2 border-navy-900 bg-white px-3 py-2 text-sm text-navy-900 outline-none transition placeholder:text-navy-500 focus:bg-gold-100 focus:ring-2 focus:ring-gold-500";

/* Buttons follow the pixel hero: square-ish corners, ink outline, hard ink shadow on the main action. */
export const buttonClass = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-xl border-2 border-navy-900 bg-gold-500 px-5 py-2 text-sm font-semibold text-navy-900 shadow-[3px_3px_0_0_#111111] transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#111111] active:translate-y-0 active:shadow-none disabled:opacity-60",
  secondary:
    "inline-flex items-center justify-center gap-2 rounded-xl border-2 border-navy-900 bg-white px-5 py-2 text-sm font-semibold text-navy-900 transition hover:bg-gold-100 disabled:opacity-60",
  dark: "inline-flex items-center justify-center gap-2 rounded-xl border-2 border-navy-900 bg-navy-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-navy-900 disabled:opacity-60",
  danger:
    "inline-flex items-center justify-center gap-2 rounded-xl border-2 border-navy-900 bg-white px-5 py-2 text-sm font-semibold text-navy-900 underline decoration-2 underline-offset-4 transition hover:bg-gold-100 disabled:opacity-60",
};

export function Card({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`rounded-2xl border-2 border-navy-900 bg-white p-6 ${className}`}>{children}</div>;
}

export function Field({
  label,
  hint,
  children,
  optional,
}: {
  label: string;
  hint?: string;
  optional?: string;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-navy-800">
        {label}
        {optional && <span className="ms-1 font-normal text-navy-500">({optional})</span>}
      </span>
      {children}
      {hint && <span className="block text-xs text-navy-500">{hint}</span>}
    </label>
  );
}

export function Input(props: ComponentProps<"input">) {
  return <input {...props} className={`${inputClass} ${props.className ?? ""}`} />;
}

export function Textarea(props: ComponentProps<"textarea">) {
  return <textarea rows={4} {...props} className={`${inputClass} ${props.className ?? ""}`} />;
}

export function Select(props: ComponentProps<"select">) {
  return <select {...props} className={`${inputClass} ${props.className ?? ""}`} />;
}

const badgeTones = {
  gray: "border-navy-900 bg-white text-navy-900",
  gold: "border-navy-900 bg-gold-500 text-navy-900",
  green: "border-navy-900 bg-navy-900 text-gold-500",
  red: "border-navy-900 bg-white text-navy-900 line-through decoration-2",
  blue: "border-navy-900 bg-gold-100 text-navy-900",
} as const;

export function Badge({ tone = "gray", children }: { tone?: keyof typeof badgeTones; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center rounded-md border-2 px-2 py-0.5 text-xs font-semibold ${badgeTones[tone]}`}>
      {children}
    </span>
  );
}

export function Notice({ tone = "info", children }: { tone?: "info" | "error" | "success"; children: ReactNode }) {
  const tones = {
    info: "bg-gold-100",
    error: "bg-white font-semibold before:me-2 before:inline-grid before:h-5 before:w-5 before:place-items-center before:rounded-sm before:bg-navy-900 before:text-xs before:text-gold-500 before:content-['!']",
    success: "bg-gold-500",
  };
  return <div className={`rounded-xl border-2 border-navy-900 px-4 py-3 text-sm text-navy-900 ${tones[tone]}`}>{children}</div>;
}

/* Framed yellow header used at the top of inner pages, matching the pixel home hero. */
export function PageHeader({ title, subtitle, action, label }: { title: string; subtitle?: string; action?: ReactNode; label?: string }) {
  return (
    <div className="relative mb-8 overflow-hidden rounded-[1.75rem] border-2 border-navy-900 bg-gold-500 px-6 py-8 sm:px-8">
      <div className="px-grid pointer-events-none absolute inset-0 opacity-60" />
      <div aria-hidden className="pointer-events-none absolute -bottom-1 end-6 grid grid-cols-3 gap-1 opacity-90">
        {[1, 0, 1, 0, 1, 0, 1, 1, 1].map((on, i) => (
          <span key={i} className={`h-3 w-3 ${on ? "bg-white" : ""}`} />
        ))}
      </div>
      <div className="relative flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-pixel text-xs text-navy-900">{label ?? "[ OMNIPROMOTE ]"}</span>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold uppercase leading-none tracking-tight text-navy-900 sm:text-5xl">
            {title}
          </h1>
          {subtitle && <p className="mt-3 max-w-2xl text-navy-900">{subtitle}</p>}
        </div>
        {action}
      </div>
    </div>
  );
}
