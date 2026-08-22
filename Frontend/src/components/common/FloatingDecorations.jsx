import React from "react";

export function FloatingDecorations() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-30 select-none">
      {/* Floating Water Droplet 1 (Top Left) */}
      <svg
        className="absolute top-20 left-10 h-16 w-16 text-[#1b5e91] animate-pulse"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>

      {/* Floating Well / Groundwater Icon (Top Right) */}
      <svg
        className="absolute top-36 right-16 h-20 w-20 text-[#2d7a46] opacity-40"
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="32" cy="32" r="24" strokeDasharray="4 2" />
        <rect x="22" y="16" width="20" height="8" rx="2" fill="#eaf5ee" />
        <path d="M32 24 L32 40" stroke="#1b5e91" strokeWidth="2.5" />
        <circle cx="32" cy="42" r="4" fill="#1b5e91" />
        <path d="M16 48 Q32 54 48 48" stroke="#2d7a46" strokeWidth="2" />
      </svg>

      {/* Floating Sprout / Crop Leaf (Mid Left) */}
      <svg
        className="absolute top-[45%] left-6 h-20 w-20 text-[#2d7a46] opacity-35"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 20h10" />
        <path d="M10 20c5.5-2.5.8-6.4 3-10" />
        <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4.1 5.5.8z" />
        <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
      </svg>

      {/* Floating Irrigation Pipe with Drip Emitters (Bottom Right) */}
      <svg
        className="absolute bottom-32 right-12 h-24 w-32 text-[#1b5e91] opacity-30"
        viewBox="0 0 100 60"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M5 25 L95 25" stroke="#63503e" strokeWidth="4" strokeLinecap="round" />
        {/* Drip Nozzles */}
        <circle cx="25" cy="25" r="3" fill="#1b5e91" />
        <path d="M25 28 L25 42" stroke="#1b5e91" strokeDasharray="2 2" strokeWidth="1.5" />
        <circle cx="25" cy="46" r="2" fill="#1b5e91" />

        <circle cx="55" cy="25" r="3" fill="#1b5e91" />
        <path d="M55 28 L55 42" stroke="#1b5e91" strokeDasharray="2 2" strokeWidth="1.5" />
        <circle cx="55" cy="46" r="2" fill="#1b5e91" />

        <circle cx="85" cy="25" r="3" fill="#1b5e91" />
        <path d="M85 28 L85 42" stroke="#1b5e91" strokeDasharray="2 2" strokeWidth="1.5" />
        <circle cx="85" cy="46" r="2" fill="#1b5e91" />
      </svg>

      {/* Floating Map Pin / GIS Marker (Bottom Left) */}
      <svg
        className="absolute bottom-20 left-24 h-16 w-16 text-[#b87009] opacity-35"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>

      {/* Subtle Aquifer Contour wave in the background */}
      <svg
        className="absolute -bottom-10 left-0 right-0 w-full h-36 text-[#ede3d4] opacity-40"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path d="M0,0 C150,90 350,-40 500,40 C650,120 900,10 1200,50 L1200,120 L0,120 Z" />
      </svg>
    </div>
  );
}

