import React from "react";

interface MindCompassMarkProps {
  size?: number;
  className?: string;
  withText?: boolean;
  subtitle?: string;
}

/**
 * MindCompass brand mark: a compass star inside a ring.
 * The artwork is the official logo asset shipped with the project.
 */
export const MindCompassMark: React.FC<MindCompassMarkProps> = ({
  size = 44,
  className = "",
  withText = false,
  subtitle,
}) => (
  <span className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
    <span
      className="relative inline-flex items-center justify-center rounded-full bg-white/80 dark:bg-slate-900/70 ring-1 ring-purple-200/70 dark:ring-purple-500/30"
      style={{ width: size, height: size, boxShadow: "0 8px 24px -12px rgba(124, 58, 237, 0.55)" }}
    >
      <img
        src="/mindcompass-logo.svg"
        alt="لوگوی MindCompass"
        width={size}
        height={size}
        className="h-[78%] w-[78%] object-contain"
      />
    </span>
    {withText && (
      <span className="flex flex-col text-start leading-tight">
        <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
          Mind<span className="text-purple-600 dark:text-violet-300">Compass</span>
        </span>
        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 font-body">
          {subtitle ?? "قطب‌نمای ذهن"}
        </span>
      </span>
    )}
  </span>
);
