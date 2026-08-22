import React from 'react';

interface CategoryIconProps {
  type: 'ecommerce' | 'design' | 'ads' | 'ai' | 'store' | 'website' | 'content' | 'tech_mobile' | 'profile_leaf' | 'hanger_needle' | 'socket_diamond';
  className?: string;
  size?: number;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ type, className = '', size = 100 }) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-sm"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`grad-left-${type}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#eef2f5" />
          </linearGradient>
          <linearGradient id={`grad-right-${type}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#96db24" />
            <stop offset="100%" stopColor="#76b813" />
          </linearGradient>
          <clipPath id={`clip-left-${type}`}>
            <path d="M 50 0 A 50 50 0 0 0 50 100 Q 56 50 50 0 Z" />
          </clipPath>
          <clipPath id={`clip-right-${type}`}>
            <path d="M 50 0 A 50 50 0 0 1 50 100 Q 56 50 50 0 Z" />
          </clipPath>
        </defs>

        {/* Outer Circle Container */}
        <circle cx="50" cy="50" r="48" fill="#f4f6f8" stroke="#e2e8f0" strokeWidth="0.75" />

        {/* Left Semi-Circle (Silver/White gradient with slight organic curve) */}
        <path
          d="M 50 2 A 48 48 0 0 0 50 98 C 55 66 53 34 50 2 Z"
          fill={`url(#grad-left-${type})`}
        />

        {/* Right Semi-Circle (Vibrant Apple-Lime Green with organic curve) */}
        <path
          d="M 50 2 A 48 48 0 0 1 50 98 C 55 66 53 34 50 2 Z"
          fill={`url(#grad-right-${type})`}
        />

        {/* Sub-Icons based on type */}
        {type === 'ecommerce' && (
          <g>
            {/* Left side: Laptop / Screen in grey */}
            <g transform="translate(20, 36) scale(0.65)" stroke="#64748b" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
              <line x1="6" y1="8" x2="18" y2="8" />
              <line x1="6" y1="12" x2="14" y2="12" />
            </g>
            {/* Right side: Shopping Cart with package in white */}
            <g transform="translate(56, 34) scale(0.75)" stroke="#ffffff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1.5" fill="#ffffff" />
              <circle cx="20" cy="21" r="1.5" fill="#ffffff" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              <path d="M12 9l2 2 4-4" />
            </g>
          </g>
        )}

        {type === 'design' && (
          <g>
            {/* Left side: Ruler and Pencil in grey */}
            <g transform="translate(18, 32) scale(0.68)" stroke="#64748b" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="2" x2="2" y2="18" />
              <path d="M17 12l3-3a2.12 2.12 0 1 0-3-3l-3 3" />
              <line x1="10" y1="10" x2="14" y2="14" />
              <line x1="6" y1="14" x2="10" y2="18" />
              <circle cx="8" cy="8" r="3" />
            </g>
            {/* Right side: Eye / Visual perception in white */}
            <g transform="translate(55, 34) scale(0.75)" stroke="#ffffff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3.5" fill="#ffffff" />
            </g>
          </g>
        )}

        {type === 'ads' && (
          <g>
            {/* Left side: Megaphone in grey */}
            <g transform="translate(19, 34) scale(0.7)" stroke="#64748b" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 11l18-5v12L3 14v-3z" />
              <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
              <path d="M21 8a4 4 0 0 1 0 8" />
            </g>
            {/* Right side: Growth Chart & Arrow in white */}
            <g transform="translate(56, 33) scale(0.72)" stroke="#ffffff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
              <polyline points="17 6 23 6 23 12" />
              <rect x="5" y="14" width="3" height="6" fill="#ffffff" fillOpacity="0.4" />
              <rect x="11" y="11" width="3" height="9" fill="#ffffff" fillOpacity="0.6" />
              <rect x="17" y="7" width="3" height="13" fill="#ffffff" />
            </g>
          </g>
        )}

        {type === 'ai' && (
          <g>
            {/* Left side: Brain / Neural chip in grey */}
            <g transform="translate(19, 33) scale(0.7)" stroke="#64748b" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.04z" />
              <circle cx="8" cy="9" r="1" fill="#64748b" />
              <circle cx="6" cy="14" r="1" fill="#64748b" />
            </g>
            {/* Right side: Glowing Star / Sparkles / AI Magic in white */}
            <g transform="translate(56, 32) scale(0.75)" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z" fill="#ffffff" fillOpacity="0.8" />
              <circle cx="19" cy="5" r="1.5" fill="#ffffff" />
              <circle cx="5" cy="19" r="1.5" fill="#ffffff" />
            </g>
          </g>
        )}

        {type === 'store' && (
          <g>
            {/* Left side: Storefront facade in grey */}
            <g transform="translate(19, 34) scale(0.7)" stroke="#64748b" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </g>
            {/* Right side: Isometric 3D Package Box in white */}
            <g transform="translate(56, 33) scale(0.72)" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </g>
          </g>
        )}

        {type === 'website' && (
          <g>
            {/* Left side: Globe meridian in grey */}
            <g transform="translate(19, 33) scale(0.7)" stroke="#64748b" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </g>
            {/* Right side: Click Cursor Arrow / Launch in white */}
            <g transform="translate(56, 33) scale(0.72)" stroke="#ffffff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" fill="#ffffff" fillOpacity="0.7" />
              <path d="M13 13l6 6" />
            </g>
          </g>
        )}

        {type === 'content' && (
          <g>
            {/* Left side: Pen & Document in grey */}
            <g transform="translate(19, 33) scale(0.7)" stroke="#64748b" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </g>
            {/* Right side: Video Play Button / Media Circle in white */}
            <g transform="translate(56, 33) scale(0.72)" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polygon points="10 8 16 12 10 16 10 8" fill="#ffffff" />
            </g>
          </g>
        )}

        {type === 'tech_mobile' && (
          <g>
            {/* Left side: Smartphone & Settings Gear in grey */}
            <g transform="translate(18, 33) scale(0.7)" stroke="#64748b" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="2" width="14" height="20" rx="2" />
              <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3" />
            </g>
            {/* Right side: Binary Code / Computer processor in white */}
            <g transform="translate(55, 33) scale(0.72)" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="4" width="16" height="16" rx="2" />
              <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="3" />
              <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="3" />
              <line x1="9" y1="15" x2="15" y2="15" />
              <line x1="9" y1="1" x2="9" y2="4" />
              <line x1="15" y1="1" x2="15" y2="4" />
              <line x1="9" y1="20" x2="9" y2="23" />
              <line x1="15" y1="20" x2="15" y2="23" />
            </g>
          </g>
        )}

        {type === 'profile_leaf' && (
          <g>
            {/* Left side: Modern Shopping Bag Outline in Slate Grey */}
            <path
              d="M32 44 C32 40 35 38 39 38 H48 V88 H34 C30 88 28 85 29 80 L32 44 Z"
              fill="#334155"
            />
            <path
              d="M40 38 V32 C40 26 44 22 49 22 V38"
              stroke="#64748b"
              strokeWidth="3"
              fill="none"
            />
            {/* Right side: Modern Bag & Growth Arrow in Crisp White over Green */}
            <path
              d="M52 38 H61 C65 38 68 40 68 44 L71 80 C72 85 70 88 66 88 H52 V38 Z"
              fill="#ffffff"
            />
            <path
              d="M51 22 C56 22 60 26 60 32 V38"
              stroke="#ffffff"
              strokeWidth="3"
              fill="none"
            />
            {/* Upward Growth Arrow */}
            <path
              d="M38 68 L48 56 L56 62 L66 48"
              stroke="#bef264"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <circle cx="66" cy="48" r="2.5" fill="#fde047" />
          </g>
        )}

        {type === 'hanger_needle' && (
          <g>
            {/* Left side: Needle & thread in grey */}
            <g transform="translate(20, 28) scale(0.8)" stroke="#64748b" strokeWidth="2.2" fill="none">
              <path d="M15 5 L6 26" strokeLinecap="round" />
              <circle cx="15" cy="5" r="1.5" fill="#64748b" />
              <path d="M15 5 C 10 12, 2 10, 4 20 C 6 30, 16 25, 18 30" strokeDasharray="1 2" />
            </g>
            {/* Right side: Clothes hanger in white */}
            <g transform="translate(54, 34) scale(0.75)" stroke="#ffffff" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 6 a 2.5 2.5 0 0 1 3 2.5 c 0 2 -3 2.5 -3 4.5" />
              <path d="M2 20 L 12 13 L 22 20 Z" />
            </g>
          </g>
        )}

        {type === 'socket_diamond' && (
          <g>
            {/* Left side: Electric socket / outlet in grey */}
            <g transform="translate(18, 30) scale(0.75)" stroke="#64748b" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="4" />
              <circle cx="8" cy="12" r="1.5" fill="#64748b" />
              <circle cx="16" cy="12" r="1.5" fill="#64748b" />
            </g>
            {/* Right side: Sparking Diamond in white */}
            <g transform="translate(54, 30) scale(0.75)" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 3h12l4 7-10 12L2 10l4-7z" fill="#ffffff" fillOpacity="0.2" />
              <line x1="2" y1="10" x2="22" y2="10" />
              <line x1="12" y1="22" x2="8" y2="10" />
              <line x1="12" y1="22" x2="16" y2="10" />
              <line x1="6" y1="3" x2="8" y2="10" />
              <line x1="18" y1="3" x2="16" y2="10" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};
