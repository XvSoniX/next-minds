import React from 'react';

interface SectionHeadingProps {
  badge?: string;
  badgeIcon?: React.ReactNode;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  badgeIcon,
  title,
  description,
  align = 'left',
}) => {
  const isCenter = align === 'center';

  return (
    <div className={`space-y-3.5 mb-10 text-start ${isCenter ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'}`}>
      {badge && (
        <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-sky-600 dark:text-sky-400 text-xs font-bold font-mono uppercase tracking-wider ${isCenter ? 'justify-center' : ''}`}>
          {badgeIcon}
          <span>{badge}</span>
        </div>
      )}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight leading-tight font-brand">
        {title}
      </h2>
      {description && (
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-body">
          {description}
        </p>
      )}
    </div>
  );
};
