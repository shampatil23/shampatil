import type { ReactNode } from 'react';

interface SectionHeaderProps {
  label: string;
  heading: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  label,
  heading,
  description,
  action,
  className = '',
}: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium tracking-[0.14em] text-[#71717A] uppercase">
          {label}
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl">
          {heading}
        </h2>
        {description && (
          <p className="text-base leading-relaxed text-[#52525B]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
