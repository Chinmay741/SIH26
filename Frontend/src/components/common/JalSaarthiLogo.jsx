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
        {/* Light Blue Water Shield Gradient */}
        <linearGradient id="jsLightBlueGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>

        {/* Aquifer Sky Water Flow Gradient */}
        <linearGradient id="jsWaterGrad" x1="10" y1="12" x2="38" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="50%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>

        {/* Bright Aqua Leaf/Water Sprout Gradient */}
        <linearGradient id="jsLeafGrad" x1="16" y1="8" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="60%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>

        {/* Golden Harvest Amber Accent */}
        <linearGradient id="jsGoldGrad" x1="20" y1="26" x2="36" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Rounded Emblem Shield Base — Light Blue */}
      <rect width="48" height="48" rx="10" fill="url(#jsLightBlueGrad)" />

      {/* Outer Aquifer Halo Ring */}
      <circle cx="24" cy="24" r="19" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1.5" />

      {/* Left Leaf / Sprout Contour */}
      <path
        d="M24 10C24 10 14 18 14 27C14 33 18.5 37 24 37C24 33 24 24 24 10Z"
        fill="url(#jsLeafGrad)"
      />

      {/* Right Water Droplet Contour */}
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
      <circle cx="19" cy="18" r="1.2" fill="#ffffff" fillOpacity="0.9" />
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
            className={`font-extrabold tracking-tight ${titleSizes[size]} ${
              isDark ? "text-white" : "text-[#0C4A6E]"
            }`}
          >
            Jal<span className={isDark ? "text-[#7DD3FC]" : "text-[#0284C7]"}>Saarthi</span>
          </span>
          <span
            className={`text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-sm ${
              isDark
                ? "bg-white/15 text-[#7DD3FC]"
                : "bg-[#E0F2FE] text-[#0284C7] border border-[#7DD3FC]"
            }`}
          >
            MIS
          </span>
        </div>

        {showSubtitle && (
          <span
            className={`text-[10px] sm:text-[11px] font-medium tracking-tight mt-0.5 leading-tight ${
              isDark ? "text-[#BAE6FD]" : "text-[#334155]"
            }`}
          >
            {t("brandSubtitle")}
          </span>
        )}
      </div>
    </div>
  );
}

export default JalSaarthiLogo;
