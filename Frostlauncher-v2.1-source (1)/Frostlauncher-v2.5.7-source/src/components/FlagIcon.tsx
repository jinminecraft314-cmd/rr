import React from 'react';
import type { LanguageCode } from '../types/launcher';

interface FlagIconProps {
  code: LanguageCode;
  className?: string;
}

/**
 * Crisp inline SVG country flags so Windows Chromium always displays real flags
 * instead of fallback two-letter codes like "JP" or "US".
 */
export const FlagIcon: React.FC<FlagIconProps> = ({ code, className = 'w-6 h-4' }) => {
  const base = `${className} rounded-[3px] overflow-hidden shrink-0 border border-white/15 block`;

  switch (code) {
    case 'ja':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#fff" />
          <circle cx="12" cy="8" r="4.6" fill="#bc002d" />
        </svg>
      );
    case 'en':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#b22234" />
          <path d="M0 2h24M0 4.5h24M0 7h24M0 9.5h24M0 12h24M0 14.5h24" stroke="#fff" strokeWidth="1.2" />
          <rect width="10" height="8.6" fill="#3c3b6e" />
          <g fill="#fff">
            <circle cx="2" cy="2" r="0.6" /><circle cx="5" cy="2" r="0.6" /><circle cx="8" cy="2" r="0.6" />
            <circle cx="3.5" cy="4.3" r="0.6" /><circle cx="6.5" cy="4.3" r="0.6" />
            <circle cx="2" cy="6.6" r="0.6" /><circle cx="5" cy="6.6" r="0.6" /><circle cx="8" cy="6.6" r="0.6" />
          </g>
        </svg>
      );
    case 'en-GB':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0l24 16M24 0L0 16" stroke="#fff" strokeWidth="3" />
          <path d="M0 0l24 16M24 0L0 16" stroke="#c8102e" strokeWidth="1.4" />
          <path d="M12 0v16M0 8h24" stroke="#fff" strokeWidth="4.6" />
          <path d="M12 0v16M0 8h24" stroke="#c8102e" strokeWidth="2.6" />
        </svg>
      );
    case 'de-DE':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="5.34" fill="#111" />
          <rect y="5.33" width="24" height="5.34" fill="#dd0000" />
          <rect y="10.66" width="24" height="5.34" fill="#ffce00" />
        </svg>
      );
    case 'de-CH':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#d52b1e" />
          <rect x="10.2" y="3" width="3.6" height="10" fill="#fff" />
          <rect x="7" y="6.2" width="10" height="3.6" fill="#fff" />
        </svg>
      );
    case 'fr':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="8" height="16" fill="#002395" />
          <rect x="8" width="8" height="16" fill="#fff" />
          <rect x="16" width="8" height="16" fill="#ed2939" />
        </svg>
      );
    case 'it':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="8" height="16" fill="#009246" />
          <rect x="8" width="8" height="16" fill="#fff" />
          <rect x="16" width="8" height="16" fill="#ce2b37" />
        </svg>
      );
    case 'pt-BR':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#009c3b" />
          <polygon points="12,1.8 21.6,8 12,14.2 2.4,8" fill="#ffdf00" />
          <circle cx="12" cy="8" r="3.4" fill="#002776" />
          <path d="M8.8 7.5c2-0.7 4.4-0.4 6.4 0.8" stroke="#fff" strokeWidth="0.9" fill="none" />
        </svg>
      );
    case 'pl':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="8" fill="#fff" />
          <rect y="8" width="24" height="8" fill="#dc143c" />
        </svg>
      );
    case 'ru':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="5.34" fill="#fff" />
          <rect y="5.33" width="24" height="5.34" fill="#0039a6" />
          <rect y="10.66" width="24" height="5.34" fill="#d52b1e" />
        </svg>
      );
    case 'uk':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="8" fill="#0057b7" />
          <rect y="8" width="24" height="8" fill="#ffd700" />
        </svg>
      );
    case 'zh-CN':
    case 'zh':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#de2910" />
          <circle cx="5.2" cy="4.8" r="2.1" fill="#ffde00" />
          <circle cx="9.2" cy="2.6" r="0.65" fill="#ffde00" />
          <circle cx="10.4" cy="4.4" r="0.65" fill="#ffde00" />
          <circle cx="10.2" cy="6.5" r="0.65" fill="#ffde00" />
          <circle cx="8.9" cy="7.9" r="0.65" fill="#ffde00" />
        </svg>
      );
    case 'zh-TW':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#fe0000" />
          <rect width="12" height="8" fill="#000095" />
          <circle cx="6" cy="4" r="2.3" fill="#fff" />
          <circle cx="6" cy="4" r="1.3" fill="#000095" />
          <circle cx="6" cy="4" r="1" fill="#fff" />
        </svg>
      );
    case 'ko':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#fff" />
          <circle cx="12" cy="8" r="3.6" fill="#cd2e3a" />
          <path d="M8.4 8a3.6 3.6 0 0 0 7.2 0a1.8 1.8 0 0 0-3.6 0a1.8 1.8 0 0 1-3.6 0z" fill="#0047a0" />
          <path d="M4.2 3.4l2.4-1.6M4.7 4.2l2.4-1.6M17.4 1.8l2.4 1.6M16.9 2.6l2.4 1.6M4.2 12.6l2.4 1.6M4.7 11.8l2.4 1.6M17.4 14.2l2.4-1.6M16.9 13.4l2.4-1.6" stroke="#111" strokeWidth="0.9" />
        </svg>
      );
    case 'es-ES':
    case 'es':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#aa151b" />
          <rect y="4" width="24" height="8" fill="#f1bf00" />
          <rect x="5" y="6" width="2.2" height="4" rx="0.6" fill="#aa151b" />
        </svg>
      );
    case 'es-419':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="8" height="16" fill="#006847" />
          <rect x="8" width="8" height="16" fill="#fff" />
          <rect x="16" width="8" height="16" fill="#ce1126" />
          <circle cx="12" cy="8" r="1.7" fill="#8b5a2b" />
        </svg>
      );
    case 'vi':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#da251d" />
          <polygon points="12,3.4 13.2,7 17,7 13.9,9.2 15.1,12.8 12,10.6 8.9,12.8 10.1,9.2 7,7 10.8,7" fill="#ff0" />
        </svg>
      );
    case 'th':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#a51931" />
          <rect y="2.7" width="24" height="10.6" fill="#f4f5f8" />
          <rect y="5.3" width="24" height="5.4" fill="#2d2a4a" />
        </svg>
      );
    case 'id':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="8" fill="#ce1126" />
          <rect y="8" width="24" height="8" fill="#fff" />
        </svg>
      );
    case 'tr':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#e30a17" />
          <circle cx="9.6" cy="8" r="4" fill="#fff" />
          <circle cx="10.8" cy="8" r="3.2" fill="#e30a17" />
          <polygon points="15.2,6.2 15.8,7.8 17.5,7.8 16.1,8.8 16.6,10.4 15.2,9.4 13.8,10.4 14.3,8.8 12.9,7.8 14.6,7.8" fill="#fff" />
        </svg>
      );
    case 'nl':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="5.34" fill="#ae1c28" />
          <rect y="5.33" width="24" height="5.34" fill="#fff" />
          <rect y="10.66" width="24" height="5.34" fill="#21468b" />
        </svg>
      );
    case 'sv':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#006aa7" />
          <rect x="7" width="3.2" height="16" fill="#fecc00" />
          <rect y="6.4" width="24" height="3.2" fill="#fecc00" />
        </svg>
      );
    case 'ar':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#006c35" />
          <rect x="5" y="10.5" width="14" height="1.3" rx="0.6" fill="#fff" />
          <rect x="7" y="5" width="10" height="3.6" rx="1" fill="#fff" opacity="0.9" />
        </svg>
      );
    case 'hi':
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="5.34" fill="#ff9933" />
          <rect y="5.33" width="24" height="5.34" fill="#fff" />
          <rect y="10.66" width="24" height="5.34" fill="#138808" />
          <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.8" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 16" className={base} aria-hidden="true">
          <rect width="24" height="16" fill="#1e293b" />
          <circle cx="12" cy="8" r="4.5" fill="none" stroke="#38bdf8" strokeWidth="1.2" />
        </svg>
      );
  }
};
