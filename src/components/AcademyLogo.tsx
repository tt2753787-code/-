import React from 'react';

interface AcademyLogoProps {
  size?: number;
  className?: string;
  showText?: boolean;
  textDark?: boolean;
}

export const AcademyLogo: React.FC<AcademyLogoProps> = ({
  size = 48,
  className = '',
  showText = false,
  textDark = true
}) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Modern Minimalist Vector Emblem */}
      <div 
        className="relative flex items-center justify-center shrink-0"
        style={{ width: size, height: size }}
      >
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-md"
        >
          <defs>
            {/* Rich Dark Slate Gradient */}
            <linearGradient id="logoBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="50%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#090d16" />
            </linearGradient>

            {/* Radiant Gold Gradient */}
            <linearGradient id="logoGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="45%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>

            {/* Vibrant Emerald/Lime Gradient */}
            <linearGradient id="logoLimeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#bef264" />
              <stop offset="100%" stopColor="#65a30d" />
            </linearGradient>

            {/* Subtle glow filter */}
            <filter id="logoGlow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#d4af37" floodOpacity="0.35" />
            </filter>
          </defs>

          {/* Base Rounded Hexagon/Squircle with Gold Ring */}
          <rect
            x="6"
            y="6"
            width="108"
            height="108"
            rx="28"
            fill="url(#logoBgGrad)"
            stroke="url(#logoGoldGrad)"
            strokeWidth="2.5"
          />

          {/* Minimalist Shopping Bag Body */}
          <path
            d="M34 44 C34 40 37 38 41 38 H79 C83 38 86 40 86 44 L92 84 C92.5 89 88.5 93 83.5 93 H36.5 C31.5 93 27.5 89 28 84 L34 44 Z"
            fill="url(#logoBgGrad)"
            stroke="url(#logoGoldGrad)"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Modern Shopping Bag Handle */}
          <path
            d="M47 38 V30 C47 22.8 52.8 17 60 17 C67.2 17 73 22.8 73 30 V38"
            stroke="url(#logoGoldGrad)"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Geometric Dynamic Growth Trend & Cart Arrow (Upward Momentum) */}
          <path
            d="M40 74 L54 60 L65 67 L80 48"
            stroke="url(#logoLimeGrad)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Trend Arrow Head */}
          <path
            d="M71 48 H80 V57"
            stroke="url(#logoLimeGrad)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Central Star / Diamond of Excellence */}
          <circle cx="60" cy="77" r="3.5" fill="#fde047" filter="url(#logoGlow)" />
          <circle cx="42" cy="74" r="2.5" fill="#bef264" />
          <circle cx="54" cy="60" r="2.5" fill="#bef264" />
          <circle cx="65" cy="67" r="2.5" fill="#bef264" />
        </svg>
      </div>

      {/* Optional Typography */}
      {showText && (
        <div className="flex flex-col text-right">
          <span className={`text-xl sm:text-2xl font-black tracking-tight font-heading leading-tight ${
            textDark ? 'text-slate-900' : 'text-white'
          }`}>
            عشاق التجارة الإلكترونية بالتطبيق
          </span>
          <span className="text-xs font-bold text-[#84cc16] tracking-wider font-heading">
            أكاديمية التطبيق العملي والمرافقة
          </span>
        </div>
      )}
    </div>
  );
};
