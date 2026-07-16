import type { ReactNode } from "react";

// Section heading. Replit-style: warm charcoal (not the accent color),
// medium weight, tight tracking. w-fit keeps it sized to the text.
export function AccentHeading({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`w-fit text-[2rem] font-normal leading-tight tracking-[-0.04em] text-[hsl(222deg,5%,22.15%)] dark:text-neutral-100 md:text-[4rem] ${className}`}
    >
      {children}
    </h2>
  );
}
