import React from "react";
import { useLanguage } from "../../context/LanguageContext";

export function JalSaarthiEmblem({ size = 36, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-label="JalSaarthi Emblem"
    >
      <defs>
        {/* Deep Forest to Aquifer Green Gradient */}
        <linearGradient id="jsForestGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#163821" />
          <stop offset="100%" stopColor="#236338" />
        </linearGradient>

        {/* Aquifer Water Flow Gradient */}
        <linearGradient id="jsWaterGrad" x1="10" y1="12" x2="38" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#1b5e91" />
        </linearGradient>

        {/* Vibrant Crop Sprout Gradient */}
        <linearGradient id="jsLeafGrad" x1="16" y1="8" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="60%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>

        {/* Golden Harvest Amber Accent */}
        <linearGradient id="jsGoldGrad" x1="20" y1="26" x2="36" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>

      {/* Rounded Emblem Shield Base */}
      <rect width="48" height="48" rx="10" fill="url(#jsForestGrad)" />

      {/* Outer Aquifer Halo Ring */}
      <circle cx="24" cy="24" r="19" stroke="#ffffff" strokeOpacity="0.15" strokeWidth="1.5" />

      {/* Left Leaf / Sprout Contour (Agriculture) */}
      <path
        d="M24 10C24 10 14 18 14 27C14 33 18.5 37 24 37C24 33 24 24 24 10Z"
        fill="url(#jsLeafGrad)"
      />

      {/* Right Water Droplet Contour (Groundwater) */}
      <path
        d="M24 10C24 10 34 18 34 27C34 33 29.5 37 24 37C24 32 28 27 28 22C28 17 24 10 24 10Z"
        fill="url(#jsWaterGrad)"
      />

      {/* Center Vitality Stem & Ripple Line */}
      <path
        d="M24 12V36M18 24C19.5 22.5 22 21.5 24 21.5C26 21.5 28.5 22.5 30 24"
        stroke="#ffffff"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeOpacity="0.9"
      />

      {/* Lower Aquifer Soil Bed Indicator */}
      <circle cx="24" cy="31" r="2.5" fill="url(#jsGoldGrad)" />

      {/* Light Glint Sparkle */}
      <circle cx="19" cy="18" r="1.2" fill="#ffffff" fillOpacity="0.85" />
    </svg>
  );
}

export function JalSaarthiLogo({
  variant = "light", // 'light' | 'dark'
  size = "md", // 'sm' | 'md' | 'lg'
  showSubtitle = true,
  className = "",
}) {
  const { t } = useLanguage();

  const emblemSizes = {
    sm: 28,
    md: 36,
    lg: 44,
  };

  const titleSizes = {
    sm: "text-sm",
    md: "text-base sm:text-lg",
    lg: "text-lg sm:text-xl",
  };

  const isDark = variant === "dark";

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 text-left select-none ${className}`}>
      {/* Vector Emblem */}
      <JalSaarthiEmblem size={emblemSizes[size] || 36} />

      {/* Wordmark Typography */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span
            className={`font-extrabold tracking-tight ${titleSizes[size]} ${isDark ? "text-white" : "text-[#1c1917]"
              }`}
          >
            Jal<span className={isDark ? "text-[#86efac]" : "text-[#236338]"}>Saarthi</span>
          </span>
          <span
            className={`text-[9px] font-bold uppercase tracking-widest px-1 py-0.2 rounded-xs ${isDark
                ? "bg-white/15 text-[#dfa164]"
                : "bg-[#eaf5ee] text-[#236338] border border-[#98cfa7]/40"
              }`}
          >
            MIS
          </span>
        </div>

        {showSubtitle && (
          <span
            className={`text-[10px] sm:text-[11px] font-medium tracking-tight mt-0.5 leading-tight ${isDark ? "text-[#c8ded0]" : "text-[#6e6255]"
              }`}
          >
            {t("brandSubtitle")}
          </span>
        )}
      </div>
    </div>
  );
}
