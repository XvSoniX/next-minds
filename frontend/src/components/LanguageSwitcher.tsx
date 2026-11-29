import React from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { Globe } from 'lucide-react';

export const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  const currentLang = i18n.language.startsWith('en') ? 'en' : 'fa';
  const targetLang = currentLang === 'fa' ? 'en' : 'fa';
  // When in English mode, avoid any Persian script: display 'Persian'
  const displayLabel = currentLang === 'fa' ? 'English' : 'Persian';

  const handleToggle = () => {
    i18n.changeLanguage(targetLang);
    // Replace current lang prefix in path
    const pathParts = location.pathname.split('/').filter(Boolean);
    if (pathParts.length > 0 && (pathParts[0] === 'fa' || pathParts[0] === 'en')) {
      pathParts[0] = targetLang;
    } else {
      pathParts.unshift(targetLang);
    }
    const newPath = '/' + pathParts.join('/') + location.search + location.hash;
    navigate(newPath);
  };

  return (
    <button
      onClick={handleToggle}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-white/10 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer font-sans"
      aria-label={currentLang === 'fa' ? 'تغییر زبان به انگلیسی' : 'Switch language to Persian'}
    >
      <Globe className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
      <span>{displayLabel}</span>
    </button>
  );
};
