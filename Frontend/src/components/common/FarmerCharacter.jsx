import React from "react";

export function FarmerCharacter({ className = "", x = 0, y = 0, scale = 1 }) {
  return (
    <g
      id="farmer-character"
      transform={`translate(${x}, ${y}) scale(${scale})`}
      className={className}
    >
      {/* 1. GROUND SHADOW UNDER BOOTS */}
      <ellipse cx="60" cy="242" rx="42" ry="8" fill="#2d4f36" fillOpacity="0.35" />

      {/* ============================================================== */}
      {/* 2. FARMING TOOL: PITCHFORK (Behind/held in right hand)         */}
      {/* ============================================================== */}
      <g id="farmer-pitchfork" transform="translate(108, 30)">
        {/* Long Wooden Handle */}
        <rect x="-3" y="20" width="6" height="192" rx="3" fill="#5c3818" stroke="#3d220b" strokeWidth="1" />
        
        {/* Metal Ferrule Socket */}
        <path d="M -5 20 L 5 20 L 4 10 L -4 10 Z" fill="#718096" stroke="#4a5568" strokeWidth="1" />

        {/* Pitchfork Head: 3-Pronged Silver Fork */}
        <g id="pitchfork-head" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
          {/* Base Curved Bridge */}
          <path d="M -18 10 C -18 2, 18 2, 18 10" fill="none" stroke="#64748b" strokeWidth="3.5" />
          
          {/* Left Tine */}
          <path d="M -18 8 Q -19 -15 -17 -38 Q -16 -44 -16 -48 Q -15 -44 -14 -38 Q -15 -15 -14 8 Z" fill="#e2e8f0" />
          {/* Center Tine */}
          <path d="M -2 5 Q -2 -18 0 -44 Q 0 -50 0 -54 Q 1 -50 2 -44 Q 2 -18 2 5 Z" fill="#f8fafc" />
          {/* Right Tine */}
          <path d="M 14 8 Q 15 -15 14 -38 Q 15 -44 16 -48 Q 16 -44 17 -38 Q 19 -15 18 8 Z" fill="#cbd5e1" />
          
          {/* Metallic Highlight Glint */}
          <line x1="0" y1="-46" x2="0" y2="0" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      </g>

      {/* ============================================================== */}
      {/* 3. FARMING BOOTS                                               */}
      {/* ============================================================== */}
      <g id="farmer-boots">
        {/* Left Boot */}
        <g id="boot-left" transform="translate(32, 212)">
          {/* Sole */}
          <path d="M 0 24 L 28 24 C 30 24, 30 20, 26 20 L 0 20 Z" fill="#301808" />
          {/* Main Leather Shoe */}
          <path
            d="M 2 0 L 18 0 L 19 14 C 23 14, 27 16, 28 21 L 0 21 L 0 10 C 0 4, 1 0, 2 0 Z"
            fill="#6d401e"
            stroke="#47260e"
            strokeWidth="1.2"
          />
          {/* Boot Cuff Fold */}
          <rect x="0" y="-2" width="18" height="4" rx="2" fill="#522e14" />
        </g>

        {/* Right Boot */}
        <g id="boot-right" transform="translate(62, 212)">
          {/* Sole */}
          <path d="M 0 24 L 28 24 C 30 24, 30 20, 26 20 L 0 20 Z" fill="#301808" />
          {/* Main Leather Shoe */}
          <path
            d="M 2 0 L 18 0 L 19 14 C 23 14, 27 16, 28 21 L 0 21 L 0 10 C 0 4, 1 0, 2 0 Z"
            fill="#7a4923"
            stroke="#47260e"
            strokeWidth="1.2"
          />
          {/* Boot Cuff Fold */}
          <rect x="0" y="-2" width="18" height="4" rx="2" fill="#5a3317" />
        </g>
      </g>

      {/* ============================================================== */}
      {/* 4. BLUE OVERALLS (Pants & Bib)                                 */}
      {/* ============================================================== */}
      <g id="farmer-overalls">
        {/* Left Pant Leg */}
        <path
          d="M 30 148 L 50 148 L 50 214 L 32 214 Z"
          fill="#2b5584"
          stroke="#1e3b5c"
          strokeWidth="1.2"
        />
        {/* Right Pant Leg */}
        <path
          d="M 54 148 L 76 148 L 80 214 L 62 214 Z"
          fill="#326399"
          stroke="#1e3b5c"
          strokeWidth="1.2"
        />
        {/* Inseam Shadow */}
        <path d="M 50 148 L 54 148 L 54 185 L 50 185 Z" fill="#1e3b5c" opacity="0.6" />

        {/* Overalls Torso / Waist & Bib */}
        <path
          d="M 28 112 L 78 112 L 80 152 L 28 152 Z"
          fill="#326399"
          stroke="#1e3b5c"
          strokeWidth="1.2"
        />

        {/* Bib Chest Pocket */}
        <path
          d="M 43 118 L 63 118 L 61 136 L 45 136 Z"
          fill="#29517e"
          stroke="#1e3b5c"
          strokeWidth="1"
        />
        {/* Pocket Stitch Detail */}
        <line x1="45" y1="122" x2="61" y2="122" stroke="#4878af" strokeWidth="1" strokeDasharray="2 1" />

        {/* Left Shoulder Strap */}
        <path d="M 33 80 L 41 80 L 41 114 L 33 114 Z" fill="#29517e" stroke="#1e3b5c" strokeWidth="1" />
        {/* Left Brass Buckle & Button */}
        <circle cx="37" cy="112" r="3" fill="#d4a237" stroke="#8c6517" strokeWidth="0.8" />

        {/* Right Shoulder Strap */}
        <path d="M 67 80 L 75 80 L 75 114 L 67 114 Z" fill="#326399" stroke="#1e3b5c" strokeWidth="1" />
        {/* Right Brass Buckle & Button */}
        <circle cx="71" cy="112" r="3" fill="#d4a237" stroke="#8c6517" strokeWidth="0.8" />
      </g>

      {/* ============================================================== */}
      {/* 5. WHITE SHIRT (Under overalls)                                */}
      {/* ============================================================== */}
      <g id="farmer-shirt">
        {/* Shirt Body (Sides & Neck) */}
        <path
          d="M 26 80 L 80 80 L 82 114 L 24 114 Z"
          fill="#f8fafc"
          stroke="#cbd5e1"
          strokeWidth="1"
        />
        {/* Shirt Collar */}
        <path d="M 44 78 L 54 86 L 64 78 L 54 82 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />

        {/* Left Arm & Sleeve */}
        <g id="arm-left">
          {/* White Sleeve */}
          <path d="M 28 82 L 14 112 L 24 116 L 34 88 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
          <rect x="14" y="110" width="11" height="5" rx="2" fill="#e2e8f0" />
          {/* Forearm (Skin tone) */}
          <path d="M 16 114 L 18 142 L 26 142 L 23 114 Z" fill="#be8558" stroke="#8c5b35" strokeWidth="1" />
          {/* Left Hand resting at side / pocket */}
          <path
            d="M 16 140 C 16 150, 26 150, 26 140 C 26 137, 24 135, 18 136 Z"
            fill="#be8558"
            stroke="#8c5b35"
            strokeWidth="1"
          />
        </g>

        {/* Right Arm & Sleeve (Holding pitchfork) */}
        <g id="arm-right">
          {/* White Sleeve */}
          <path d="M 76 82 L 94 104 L 86 112 L 70 88 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
          <rect x="85" y="103" width="11" height="5" rx="2" transform="rotate(30 85 103)" fill="#e2e8f0" />
          {/* Forearm extending to pitchfork handle */}
          <path d="M 90 108 L 105 132 L 112 128 L 96 104 Z" fill="#cb9366" stroke="#8c5b35" strokeWidth="1" />
          {/* Right Hand wrapped around handle */}
          <path
            d="M 103 126 C 101 122, 114 118, 115 127 C 116 133, 108 136, 103 126 Z"
            fill="#cb9366"
            stroke="#8c5b35"
            strokeWidth="1"
          />
          {/* Thumb & Fingers contour on handle */}
          <path d="M 104 124 Q 109 122 113 126" stroke="#8c5b35" strokeWidth="1" fill="none" />
          <path d="M 105 128 Q 110 126 114 130" stroke="#8c5b35" strokeWidth="1" fill="none" />
        </g>
      </g>

      {/* ============================================================== */}
      {/* 6. HEAD, FACE, HAIR & MOUSTACHE                                */}
      {/* ============================================================== */}
      <g id="farmer-head-and-face">
        {/* Neck */}
        <rect x="48" y="66" width="12" height="15" rx="4" fill="#be8558" stroke="#8c5b35" strokeWidth="1" />

        {/* Head Base / Face Shape */}
        <path
          d="M 38 42 C 38 28, 70 28, 70 42 C 70 58, 66 68, 54 68 C 42 68, 38 58, 38 42 Z"
          fill="#cb9366"
          stroke="#8c5b35"
          strokeWidth="1.2"
        />

        {/* Ears */}
        {/* Left Ear */}
        <ellipse cx="37" cy="46" rx="4" ry="5.5" fill="#be8558" stroke="#8c5b35" strokeWidth="1" />
        {/* Right Ear */}
        <ellipse cx="71" cy="46" rx="4" ry="5.5" fill="#cb9366" stroke="#8c5b35" strokeWidth="1" />

        {/* Side Hair Peeking under Hat */}
        <path d="M 37 36 Q 36 44 38 48 Q 40 42 41 36 Z" fill="#2d1c12" />
        <path d="M 71 36 Q 72 44 70 48 Q 68 42 67 36 Z" fill="#2d1c12" />

        {/* Eyebrows */}
        <path d="M 43 38 Q 47 35 50 38" stroke="#2d1c12" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M 58 38 Q 61 35 65 38" stroke="#2d1c12" strokeWidth="1.8" strokeLinecap="round" fill="none" />

        {/* Friendly Smiling Eyes */}
        <circle cx="47" cy="42" r="2.2" fill="#2d1c12" />
        <circle cx="61" cy="42" r="2.2" fill="#2d1c12" />
        {/* Eye Twinkle Highlights */}
        <circle cx="46.3" cy="41.3" r="0.7" fill="#ffffff" />
        <circle cx="60.3" cy="41.3" r="0.7" fill="#ffffff" />

        {/* Friendly Nose */}
        <path d="M 54 41 Q 56 46 54 48" stroke="#9a623a" strokeWidth="1.6" strokeLinecap="round" fill="none" />

        {/* Small Neat Moustache */}
        <path
          d="M 45 52 Q 54 50 54 53 Q 54 50 63 52 Q 58 56 54 54 Q 50 56 45 52 Z"
          fill="#2d1c12"
        />

        {/* Simple Warm Smile */}
        <path d="M 48 56 Q 54 62 60 56" stroke="#682a1b" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        
        {/* Gentle Rosy Cheeks */}
        <ellipse cx="42" cy="47" rx="3.5" ry="2" fill="#e07a5f" opacity="0.35" />
        <ellipse cx="66" cy="47" rx="3.5" ry="2" fill="#e07a5f" opacity="0.35" />
      </g>

      {/* ============================================================== */}
      {/* 7. LARGE BEIGE FARMER HAT                                      */}
      {/* ============================================================== */}
      <g id="farmer-hat">
        {/* Hat Dome / Crown */}
        <path
          d="M 36 28 C 36 10, 72 10, 72 28 Z"
          fill="#eedbb4"
          stroke="#b89a67"
          strokeWidth="1.4"
        />
        {/* Hat Crown Highlight */}
        <path d="M 42 22 Q 54 14 66 22" stroke="#fff8ea" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.8" />

        {/* Hatband (Dark olive/brown band) */}
        <path
          d="M 35 25 Q 54 29 73 25 L 74 30 Q 54 34 34 30 Z"
          fill="#52391e"
        />

        {/* Wide Beige Hat Brim (Smooth rounded wide oval) */}
        <ellipse
          cx="54"
          cy="31"
          rx="44"
          ry="11"
          fill="#e4ce9e"
          stroke="#b89a67"
          strokeWidth="1.5"
        />
        {/* Brim Inner Shadow Under Crown */}
        <ellipse cx="54" cy="30" rx="26" ry="6" fill="#c9ae78" opacity="0.5" />
        {/* Brim Edge Light Ring */}
        <ellipse cx="54" cy="30.5" rx="42" ry="9.5" fill="none" stroke="#fff4db" strokeWidth="1" opacity="0.7" />
      </g>

    </g>
  );
}

export default FarmerCharacter;
