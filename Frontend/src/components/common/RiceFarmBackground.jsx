import React from "react";
import { FarmerCharacter } from "./FarmerCharacter";

export function RiceFarmBackground() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none z-0">
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Indian rice farm landscape with farmer holding pitchfork in flooded paddy"
      >
        <defs>
          {/* Morning Rural Sky: Gentle Sunrise Glow */}
          <linearGradient id="paddySkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fbf7ee" />
            <stop offset="35%" stopColor="#f5f8f3" />
            <stop offset="70%" stopColor="#e8f3eb" />
            <stop offset="100%" stopColor="#dbeee0" />
          </linearGradient>

          {/* Distant Misty Farmland Hills */}
          <linearGradient id="distantHillGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#d5e8dc" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#bddbc7" stopOpacity="0.9" />
          </linearGradient>

          <linearGradient id="distantHillGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#b3d4be" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#96c5a4" stopOpacity="0.85" />
          </linearGradient>

          {/* Flooded Rice Paddy Water Gradient */}
          <linearGradient id="floodedWaterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e7f4ed" />
            <stop offset="40%" stopColor="#d5eedf" />
            <stop offset="75%" stopColor="#c2e4cd" />
            <stop offset="100%" stopColor="#abdbba" />
          </linearGradient>

          {/* Earthy Bund / Terrace Mud Borders */}
          <linearGradient id="bundGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4f7c57" />
            <stop offset="40%" stopColor="#739779" />
            <stop offset="80%" stopColor="#4a7351" />
            <stop offset="100%" stopColor="#3d6143" />
          </linearGradient>

          {/* Lush Green Rice Blade Gradients */}
          <linearGradient id="bladeGradEmerald" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#256637" />
            <stop offset="50%" stopColor="#3d9755" />
            <stop offset="100%" stopColor="#76d691" />
          </linearGradient>

          <linearGradient id="bladeGradSprout" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#1e582e" />
            <stop offset="60%" stopColor="#4ca967" />
            <stop offset="100%" stopColor="#8ee8a5" />
          </linearGradient>

          <linearGradient id="bladeGradGolden" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#2f7041" />
            <stop offset="65%" stopColor="#68b479" />
            <stop offset="100%" stopColor="#dfcb6b" />
          </linearGradient>

          {/* Morning Sun Glow */}
          <radialGradient id="morningSun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fffbeb" stopOpacity="0.9" />
            <stop offset="35%" stopColor="#fef3c7" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#fef3c7" stopOpacity="0" />
          </radialGradient>

          <style>{`
            /* PURE HORIZONTAL SKEW SWAYING:
               Guarantees 0px vertical movement. Roots are fixed at bottom,
               only upper leaves move purely left and right with the breeze. */
            @keyframes windSwayLeftRightA {
              0%, 100% {
                transform: skewX(0deg);
              }
              30% {
                transform: skewX(3.5deg);
              }
              75% {
                transform: skewX(-2.8deg);
              }
            }

            @keyframes windSwayLeftRightB {
              0%, 100% {
                transform: skewX(0deg);
              }
              25% {
                transform: skewX(-3.8deg);
              }
              70% {
                transform: skewX(3.2deg);
              }
            }

            @keyframes windSwayLeftRightC {
              0%, 100% {
                transform: skewX(0deg);
              }
              35% {
                transform: skewX(4.2deg);
              }
              80% {
                transform: skewX(-3.2deg);
              }
            }

            /* Pure horizontal breeze classes with strictly bottom transform-origin */
            .breeze-sway-1 {
              transform-box: fill-box;
              transform-origin: 50% 100%;
              animation: windSwayLeftRightA 5s ease-in-out infinite;
            }
            .breeze-sway-2 {
              transform-box: fill-box;
              transform-origin: 50% 100%;
              animation: windSwayLeftRightB 5.6s ease-in-out infinite 0.8s;
            }
            .breeze-sway-3 {
              transform-box: fill-box;
              transform-origin: 50% 100%;
              animation: windSwayLeftRightC 5.2s ease-in-out infinite 1.6s;
            }
            .breeze-sway-fast {
              transform-box: fill-box;
              transform-origin: 50% 100%;
              animation: windSwayLeftRightA 4.4s ease-in-out infinite 0.4s;
            }

            @media (prefers-reduced-motion: reduce) {
              .breeze-sway-1,
              .breeze-sway-2,
              .breeze-sway-3,
              .breeze-sway-fast {
                animation: none !important;
              }
            }
          `}</style>
        </defs>

        {/* 1. SKY */}
        <rect width="1440" height="900" fill="url(#paddySkyGrad)" />

        {/* 2. MORNING SUN OVER FARMLAND */}
        <circle cx="1160" cy="170" r="170" fill="url(#morningSun)" />
        <circle cx="1160" cy="170" r="28" fill="#fffbeb" opacity="0.95" />

        {/* 3. DISTANT BIRDS OVER HORIZON */}
        <g opacity="0.45" stroke="#3b6b4a" strokeWidth="1.6" fill="none" strokeLinecap="round">
          <path d="M 940 135 Q 946 128 952 135 Q 958 128 964 135" />
          <path d="M 975 148 Q 980 142 985 148 Q 990 142 995 148" />
          <path d="M 920 156 Q 924 150 928 156 Q 932 150 936 156" />
        </g>

        {/* 4. DISTANT HILL RANGES & FORESTS */}
        <path
          d="M 0 370 Q 290 285 620 330 T 1180 300 Q 1340 320 1440 305 L 1440 480 L 0 480 Z"
          fill="url(#distantHillGrad1)"
        />
        <path
          d="M 0 410 Q 340 350 780 385 T 1440 360 L 1440 560 L 0 560 Z"
          fill="url(#distantHillGrad2)"
        />

        {/* 5. DISTANT TREE LINE GROVES */}
        <g fill="#6d9d7b" opacity="0.55">
          <circle cx="490" cy="385" r="16" />
          <circle cx="512" cy="380" r="20" />
          <circle cx="535" cy="386" r="15" />
          <circle cx="790" cy="370" r="17" />
          <circle cx="815" cy="365" r="22" />
          <circle cx="842" cy="372" r="16" />
          <circle cx="1105" cy="350" r="18" />
          <circle cx="1130" cy="345" r="23" />
          <circle cx="1158" cy="352" r="15" />
        </g>

        {/* 6. EXTENSIVE FLOODED RICE PADDY BASIN */}
        <path
          d="M 0 440 Q 420 425 840 438 T 1440 425 L 1440 900 L 0 900 Z"
          fill="url(#floodedWaterGrad)"
        />

        {/* 7. TERRACE WATER BUNDS (Mud paths between flooded fields) */}
        {/* Far Bund */}
        <path
          d="M 0 490 Q 360 468 740 495 T 1440 478"
          fill="none"
          stroke="url(#bundGrad1)"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.85"
        />
        {/* Mid Bund */}
        <path
          d="M 0 605 Q 440 570 900 602 T 1440 580"
          fill="none"
          stroke="url(#bundGrad1)"
          strokeWidth="8"
          strokeLinecap="round"
          opacity="0.8"
        />
        {/* Foreground Bund */}
        <path
          d="M 360 745 Q 810 705 1440 735"
          fill="none"
          stroke="url(#bundGrad1)"
          strokeWidth="11"
          strokeLinecap="round"
          opacity="0.9"
        />

        {/* 8. WATER REFLECTIONS & GLINTS */}
        <g stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round">
          <line x1="840" y1="465" x2="950" y2="465" />
          <line x1="1120" y1="495" x2="1270" y2="495" />
          <line x1="690" y1="535" x2="790" y2="535" />
          <line x1="970" y1="645" x2="1140" y2="645" />
          <line x1="1230" y1="685" x2="1390" y2="685" />
          <line x1="750" y1="765" x2="890" y2="765" />
        </g>

        {/* ================================================================= */}
        {/* 9. DISTANT & MIDGROUND RICE SAPLING ROWS (Strictly Pure Sway)     */}
        {/* ================================================================= */}
        
        {/* Distant Row 1 (Fixed base roots at y=465) */}
        <g className="breeze-sway-fast" opacity="0.75">
          {[520, 575, 630, 685, 740, 795, 850, 905, 960, 1020, 1075, 1130, 1185, 1240, 1295, 1350, 1405].map((x, i) => (
            <g key={`r1-${i}`}>
              <path
                d={`M ${x} 465 C ${x - 3} 455, ${x - 5} 446, ${x - 2} 438 M ${x} 465 C ${x + 3} 455, ${x + 5} 446, ${x + 3} 438 M ${x} 465 V 434`}
                stroke="url(#bladeGradEmerald)"
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
              />
              <ellipse cx={x} cy={466} rx={3} ry={1} fill="#4b855b" fillOpacity="0.3" />
            </g>
          ))}
        </g>

        {/* Midground Row 2 (Fixed roots at y=555) */}
        <g className="breeze-sway-2" opacity="0.85">
          {[460, 525, 590, 655, 720, 785, 850, 915, 980, 1045, 1110, 1175, 1240, 1305, 1370, 1425].map((x, i) => (
            <g key={`r2-${i}`}>
              <path
                d={`M ${x} 555 C ${x - 5} 538, ${x - 9} 520, ${x - 4} 505 M ${x} 555 C ${x + 5} 538, ${x + 10} 520, ${x + 6} 505 M ${x} 555 C ${x} 532, ${x + 2} 514, ${x - 1} 500`}
                stroke="url(#bladeGradSprout)"
                strokeWidth="2.2"
                fill="none"
                strokeLinecap="round"
              />
              <ellipse cx={x} cy={557} rx={5} ry={1.8} fill="#62ab76" fillOpacity="0.4" />
            </g>
          ))}
        </g>

        {/* Midground Row 3 (Fixed roots at y=660) */}
        <g className="breeze-sway-3" opacity="0.9">
          {[410, 485, 560, 635, 710, 785, 860, 935, 1010, 1160, 1235, 1310, 1385].map((x, i) => (
            <g key={`r3-${i}`}>
              <path
                d={`M ${x} 660 C ${x - 7} 638, ${x - 12} 615, ${x - 6} 595 M ${x} 660 C ${x + 7} 638, ${x + 13} 615, ${x + 8} 595 M ${x} 660 C ${x} 630, ${x + 2} 608, ${x - 2} 590`}
                stroke="url(#bladeGradEmerald)"
                strokeWidth="2.8"
                fill="none"
                strokeLinecap="round"
              />
              <ellipse cx={x} cy={662} rx={7} ry={2.4} fill="#529b67" fillOpacity="0.35" />
            </g>
          ))}
        </g>

        {/* ================================================================= */}
        {/* 10. REUSABLE STATIC 2D VECTOR FARMER CHARACTER (WITH PITCHFORK)   */}
        {/* ================================================================= */}
        <FarmerCharacter x={1060} y={490} scale={1.05} />

        {/* ================================================================= */}
        {/* 11. FOREGROUND LUSH RICE CLUSTERS (Pure Left-Right Breeze Swaying) */}
        {/* ================================================================= */}

        {/* Right Midground Rice Clump */}
        <g transform="translate(1000, 640)" className="breeze-sway-2">
          <ellipse cx="30" cy="110" rx="30" ry="7" fill="#4d9261" fillOpacity="0.3" />
          <path
            d="M 15 110 C 12 60, -2 15, -20 -40 Q -28 -62 -14 -80"
            stroke="url(#bladeGradEmerald)"
            strokeWidth="3.6"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 30 110 C 34 55, 36 0, 22 -50 Q 14 -78 26 -98"
            stroke="url(#bladeGradSprout)"
            strokeWidth="4.2"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 44 110 C 58 72, 85 40, 108 24 Q 128 22 145 30"
            stroke="url(#bladeGradGolden)"
            strokeWidth="3.2"
            fill="none"
            strokeLinecap="round"
          />
        </g>

        {/* Right Foreground Rice Cluster 1 */}
        <g transform="translate(1190, 660)" className="breeze-sway-1">
          <ellipse cx="40" cy="130" rx="40" ry="9" fill="#4d9261" fillOpacity="0.35" />
          <path
            d="M 20 130 C 15 75, -10 20, -38 -45 Q -48 -68 -42 -90"
            stroke="url(#bladeGradEmerald)"
            strokeWidth="4.2"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M -42 -90 Q -54 -118 -38 -140 Q -26 -118 -36 -95"
            fill="url(#bladeGradGolden)"
          />
          <path
            d="M 38 130 C 38 65, 20 0, -2 -65 Q -8 -98 8 -125"
            stroke="url(#bladeGradSprout)"
            strokeWidth="4.8"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 8 -125 Q 18 -152 7 -168 Q -5 -148 3 -125"
            fill="url(#bladeGradGolden)"
          />
          <path
            d="M 50 130 C 55 70, 72 12, 60 -55 Q 54 -88 70 -115"
            stroke="url(#bladeGradEmerald)"
            strokeWidth="4.2"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 32 130 C 48 85, 88 52, 120 36 Q 142 30 165 42"
            stroke="url(#bladeGradSprout)"
            strokeWidth="3.8"
            fill="none"
            strokeLinecap="round"
          />
        </g>

        {/* Right Foreground Rice Cluster 2 */}
        <g transform="translate(1310, 700)" className="breeze-sway-3">
          <ellipse cx="35" cy="120" rx="35" ry="8" fill="#4d9261" fillOpacity="0.35" />
          <path
            d="M 18 120 C 12 65, -5 12, -28 -55 Q -38 -82 -22 -105"
            stroke="url(#bladeGradEmerald)"
            strokeWidth="4.2"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 35 120 C 40 60, 45 -5, 28 -72 Q 16 -105 32 -132"
            stroke="url(#bladeGradSprout)"
            strokeWidth="4.8"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 52 120 C 68 75, 105 42, 138 25 Q 165 20 188 32"
            stroke="url(#bladeGradEmerald)"
            strokeWidth="3.8"
            fill="none"
            strokeLinecap="round"
          />
        </g>

        {/* Mid-Left Foreground Rice Cluster */}
        <g transform="translate(640, 690)" className="breeze-sway-2" opacity="0.85">
          <ellipse cx="28" cy="100" rx="28" ry="7" fill="#4d9261" fillOpacity="0.3" />
          <path
            d="M 12 100 C 10 55, -5 12, -22 -38 Q -30 -60 -16 -82"
            stroke="url(#bladeGradEmerald)"
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 28 100 C 32 50, 34 -5, 20 -60 Q 12 -88 25 -110"
            stroke="url(#bladeGradSprout)"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 42 100 C 56 68, 84 38, 106 22 Q 128 20 145 28"
            stroke="url(#bladeGradEmerald)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        </g>

        {/* Far-Left Soft Stalk Accents */}
        <g transform="translate(70, 760)" className="breeze-sway-1" opacity="0.65">
          <path
            d="M 22 90 C 16 45, 0 8, -16 -38 Q -24 -60 -12 -82"
            stroke="url(#bladeGradEmerald)"
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 38 90 C 42 40, 44 -10, 30 -60 Q 22 -88 35 -110"
            stroke="url(#bladeGradSprout)"
            strokeWidth="3.8"
            fill="none"
            strokeLinecap="round"
          />
        </g>

      </svg>

      {/* Gentle Soft Light Contrast Mask on Left for Flawless Readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 via-48% to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}
