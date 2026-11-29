import React from 'react';
import { useTranslation } from 'react-i18next';

interface BrandMarkProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = '', size = 44, showText = false }) => {
  const { i18n } = useTranslation();
  const isFa = !i18n.language.startsWith('en');

  return (
    <div className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
      {/* Circle Logo with Light/Dark contrast glow */}
      <div 
        className="relative flex items-center justify-center shrink-0"
        style={{ width: size, height: size }}
      >
        {/* Luminous Light Cyan/Sky Halo */}
        <div 
          className="absolute inset-0 rounded-full pointer-events-none transform scale-110 opacity-70 dark:opacity-100"
          style={{
            background: 'radial-gradient(circle, rgba(56, 189, 248, 0.45) 0%, rgba(125, 211, 252, 0.25) 45%, transparent 75%)',
            boxShadow: '0 0 24px rgba(56, 189, 248, 0.45)'
          }}
        />
        
        {/* Transparent Circular Logo */}
        <img
          src="/logo-transparent.png"
          alt={isFa ? "لوگوی شرکت تکاپوگران سپهر مانا" : "Takapoo Garan Sepehr Mana Logo"}
          className="relative z-10 w-full h-full object-contain filter drop-shadow-[0_0_10px_rgba(56,189,248,0.5)] transition-transform duration-300 hover:scale-105"
        />
      </div>

      {showText && (
        <div className="flex flex-col text-start">
          <span 
            className="text-xl font-bold tracking-tight leading-tight text-slate-900 dark:text-white transition-colors"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Next<span className="text-sky-600 dark:text-[#38BDF8]">Minds</span>
          </span>
          <span className="text-[11px] font-medium text-slate-500 dark:text-[#CBD5E1] leading-tight font-body transition-colors">
            {isFa ? 'تکاپوگران سپهر مانا' : 'Takapoo Garan Sepehr Mana'}
          </span>
        </div>
      )}
    </div>
  );
};
