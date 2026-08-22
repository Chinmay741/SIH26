import React from "react";

export function FarmVisualIllustration() {
  return (
    <div className="w-full flex items-center justify-center select-none py-1">
      <svg
        viewBox="0 0 480 360"
        className="w-full max-w-[480px] h-auto overflow-visible"
        role="img"
        aria-labelledby="farm-svg-title farm-svg-desc"
      >
        <title id="farm-svg-title">
          Water beneath the farm illustration
        </title>
        <desc id="farm-svg-desc">
          Quiet natural cross-section showing crops, a hand pump, organic soil layers, and groundwater beneath the farm.
        </desc>

        <style>{`
          @media (prefers-reduced-motion: no-preference) {
            .water-drop-a {
              animation: gentleSeep 5s ease-in-out infinite;
            }
            .water-drop-b {
              animation: gentleSeep 5.5s ease-in-out infinite 2s;
            }
            .water-drop-c {
              animation: gentleSeep 6s ease-in-out infinite 3.5s;
            }
          }
          @keyframes gentleSeep {
            0% {
              transform: translateY(0px);
              opacity: 0;
            }
            25% {
              opacity: 0.7;
            }
            75% {
              opacity: 0.7;
            }
            100% {
              transform: translateY(120px);
              opacity: 0;
            }
          }
        `}</style>

        {/* 1. SOFT, SMALL SUN IN OPEN SKY */}
        <circle cx="395" cy="48" r="15" fill="#fef3c7" opacity="0.9" />
        <circle cx="395" cy="48" r="9" fill="#fde68a" />

        {/* 2. DISTANT SOFT HILL CONTOUR */}
        <path
          d="M 40 148 Q 130 134 230 144 Q 340 154 440 138"
          fill="none"
          stroke="#e2eee5"
          strokeWidth="24"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* 3. ORGANIC UNDERGROUND SOIL SHAPES (Soft curved shapes that blend naturally) */}
        
        {/* Deep Subsoil / Sand layer (Lightest warm earth) */}
        <path
          d="M 45 158 Q 150 146 250 156 Q 360 166 435 152 C 455 195 448 265 425 295 C 380 318 290 322 210 316 C 120 310 60 285 45 250 Z"
          fill="#ede5d8"
          opacity="0.85"
        />

        {/* Topsoil layer (Soft warm clay/earth beneath the field) */}
        <path
          d="M 45 158 Q 150 146 250 156 Q 360 166 435 152 C 445 188 438 222 415 242 C 365 256 285 252 205 248 C 125 244 65 232 45 205 Z"
          fill="#d8cab6"
          opacity="0.75"
        />

        {/* 4. SOFT DEEP-BLUE GROUNDWATER SHAPE */}
        {/* Soft water body with curved bottom */}
        <path
          d="M 65 285 C 130 278 200 282 270 280 C 340 278 395 284 415 290 C 425 320 395 342 335 348 C 245 354 135 350 75 338 C 55 320 52 300 65 285 Z"
          fill="#236894"
          opacity="0.9"
        />

        {/* Soft Light-Blue Wavy Top Edge of Groundwater */}
        <path
          d="M 65 285 Q 115 278 165 284 Q 215 280 265 282 Q 315 278 365 284 Q 395 282 415 290"
          fill="none"
          stroke="#90c4e8"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* 5. GENTLE CURVED GROUND LINE */}
        <path
          d="M 35 158 Q 145 146 245 156 Q 355 166 445 152"
          fill="none"
          stroke="#477a54"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* 6. THIN QUIET PLANT ROOTS LEADING INTO TOPSOIL */}
        <g stroke="#917c66" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.65">
          {/* Plant 1 roots */}
          <path d="M 80 156 Q 78 178 82 195 M 80 172 Q 72 182 68 190" />
          {/* Plant 2 roots */}
          <path d="M 125 154 Q 128 176 124 202 M 126 174 Q 134 186 138 196" />
          {/* Plant 3 roots */}
          <path d="M 170 153 Q 168 175 174 198 M 170 178 Q 162 188 158 195" />
          {/* Plant 4 roots */}
          <path d="M 315 161 Q 312 182 318 205 M 314 180 Q 306 190 302 198" />
          {/* Plant 5 roots */}
          <path d="M 355 159 Q 358 180 354 204 M 356 178 Q 364 188 368 196" />
          {/* Plant 6 roots */}
          <path d="M 400 155 Q 398 176 404 198 M 400 175 Q 392 185 388 192" />
        </g>

        {/* 7. SIX SIMPLE, QUIET CROPS (2–3 leaves each, fine rounded strokes) */}
        <g stroke="#2d7a46" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Plant 1 */}
          <path d="M 80 156 Q 78 138 82 124" />
          <path d="M 80 142 Q 70 134 66 140" />
          <path d="M 81 135 Q 90 128 94 134" />

          {/* Plant 2 */}
          <path d="M 125 154 Q 123 132 128 116" />
          <path d="M 126 138 Q 114 130 110 136" />
          <path d="M 127 130 Q 138 122 142 128" />

          {/* Plant 3 */}
          <path d="M 170 153 Q 168 136 173 122" />
          <path d="M 170 140 Q 160 132 156 138" />
          <path d="M 171 133 Q 180 126 184 132" />

          {/* Plant 4 */}
          <path d="M 315 161 Q 313 140 318 126" />
          <path d="M 315 146 Q 304 138 300 144" />
          <path d="M 316 138 Q 326 130 330 136" />

          {/* Plant 5 */}
          <path d="M 355 159 Q 353 134 358 118" />
          <path d="M 356 142 Q 344 134 340 140" />
          <path d="M 357 132 Q 368 124 372 130" />

          {/* Plant 6 */}
          <path d="M 400 155 Q 398 136 403 124" />
          <path d="M 400 142 Q 390 134 386 140" />
          <path d="M 401 134 Q 410 128 414 134" />
        </g>

        {/* 8. SMALL, ELEGANT HAND PUMP & PIPE */}
        <g id="minimal-hand-pump">
          {/* Subtle base stone */}
          <path
            d="M 226 156 Q 244 154 262 156"
            stroke="#917c66"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Pump body cylinder */}
          <path
            d="M 244 155 L 244 112"
            stroke="#3a2818"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          {/* Top pump cap */}
          <circle cx="244" cy="110" r="3.5" fill="#3a2818" />
          {/* Spout */}
          <path
            d="M 242 126 L 230 130 L 228 136"
            fill="none"
            stroke="#3a2818"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Single quiet water droplet from spout */}
          <circle cx="228" cy="144" r="1.8" fill="#236894" />
          {/* Pump Handle */}
          <path
            d="M 246 112 L 272 124 L 280 130"
            fill="none"
            stroke="#3a2818"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="280" cy="130" r="2.5" fill="#3a2818" />

          {/* Slender borewell pipe going down into groundwater shape */}
          <line
            x1="244"
            y1="158"
            x2="244"
            y2="292"
            stroke="#63503e"
            strokeWidth="2.5"
            strokeDasharray="4 2"
            opacity="0.8"
          />
        </g>

        {/* 9. SUBTLE WATER SEEPAGE (Only 2-3 small quiet droplets traveling downward) */}
        <g>
          <g className="water-drop-a">
            <circle cx="145" cy="165" r="2.2" fill="#236894" opacity="0.6" />
          </g>
          <g className="water-drop-b">
            <circle cx="275" cy="170" r="2.2" fill="#236894" opacity="0.6" />
          </g>
          <g className="water-drop-c">
            <circle cx="375" cy="168" r="2.2" fill="#236894" opacity="0.6" />
          </g>
        </g>
      </svg>
    </div>
  );
}
