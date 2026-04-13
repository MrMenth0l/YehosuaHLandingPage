import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  align?: "start" | "split";
  size?: "default" | "compact";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = "start",
  size = "default",
}: SectionHeadingProps) {
  return (
    <div
      className={`section-heading section-heading--${align} section-heading--${size}`}
    >
      <div className="section-heading__copy">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {description ? <p className="section-copy">{description}</p> : null}
      </div>
      {action ? <div className="section-heading__action">{action}</div> : null}
    </div>
  );
}
