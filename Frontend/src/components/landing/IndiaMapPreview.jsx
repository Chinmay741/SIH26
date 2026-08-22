import React, { useState } from "react";
import { Droplets, TrendingUp, RefreshCw, MapPin, Layers, Radio, Info } from "lucide-react";
import { Badge } from "../ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { HOTSPOT_STATIONS } from "../../lib/mockData";

export function IndiaMapPreview({ onSelectHotspot }) {
  const [activeStation, setActiveStation] = useState(HOTSPOT_STATIONS[0]);

  return (
    <div className="relative w-full rounded-lg border border-[#d6e4dc] bg-white p-5 shadow-sm overflow-hidden flex flex-col justify-between">
      
      {/* Top Header of Map Panel */}
      <div className="flex items-center justify-between pb-3 border-b border-[#e5f2eb] mb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-[#60a77e] animate-pulse"></span>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#022b17]">
            Spatial Observation & Forecast Grid
          </span>
        </div>
        <Badge variant="muted" className="text-[11px] font-normal">
          India Geo-Telemetry (Mock)
        </Badge>
      </div>

      {/* 3 Floating Subtle Requirement Labels */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        {/* Label 1: Groundwater Level */}
        <div className="flex flex-col rounded border border-[#a2d1b6] bg-[#e5f2eb]/70 p-2 text-left transition-colors">
          <div className="flex items-center gap-1 text-[11px] font-semibold text-[#022b17]">
            <Droplets className="h-3.5 w-3.5 text-[#60a77e]" />
            <span>Groundwater Level</span>
          </div>
          <div className="mt-0.5 text-xs font-bold text-[#022b17]">
            {activeStation.level}
          </div>
          <span className="text-[10px] text-[#4b6656] truncate">Depth below ground</span>
        </div>

        {/* Label 2: Forecast */}
        <div className="flex flex-col rounded border border-[#f4d9c4] bg-[#fdf8f4] p-2 text-left transition-colors">
          <div className="flex items-center gap-1 text-[11px] font-semibold text-[#3a2205]">
            <TrendingUp className="h-3.5 w-3.5 text-[#8c561b]" />
            <span>Forecast</span>
          </div>
          <div className="mt-0.5 text-xs font-bold text-[#022b17]">
            {activeStation.trend}
          </div>
          <span className="text-[10px] text-[#4b6656] truncate">60-Day outlook</span>
        </div>

        {/* Label 3: Recharge */}
        <div className="flex flex-col rounded border border-[#a2d1b6] bg-[#cce4d6]/40 p-2 text-left transition-colors">
          <div className="flex items-center gap-1 text-[11px] font-semibold text-[#022b17]">
            <RefreshCw className="h-3.5 w-3.5 text-[#60a77e]" />
            <span>Recharge</span>
          </div>
          <div className="mt-0.5 text-xs font-bold text-[#022b17]">
            {activeStation.status === "Stable" ? "Dynamic +" : activeStation.status === "Watch" ? "Moderate" : "Deficit"}
          </div>
          <span className="text-[10px] text-[#4b6656] truncate">Seasonal influx</span>
        </div>
      </div>

      {/* SVG Map Representation */}
      <div className="relative aspect-[4/3.4] w-full rounded bg-[#f4f9f6] border border-[#e5f2eb] flex items-center justify-center p-2">
        <svg
          viewBox="0 0 400 450"
          className="w-full h-full max-h-[320px] select-none"
          aria-label="Geographic preview map of India groundwater stations"
        >
          {/* Subtle Grid Coordinates */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#d6e4dc" strokeWidth="0.75" />
            </pattern>
          </defs>
          <rect width="400" height="450" fill="url(#grid)" />

          {/* India Boundary Path */}
          <g className="transition-all duration-300">
            {/* North Jammu / Kashmir / Ladakh */}
            <path
              d="M 120 40 L 160 20 L 195 30 L 210 65 L 185 85 L 160 88 L 130 95 Z"
              fill="#e5f2eb"
              stroke="#a2d1b6"
              strokeWidth="1.2"
            />
            {/* Northern Plains & Indus-Ganga Alluvium */}
            <path
              d="M 105 100 L 160 88 L 185 85 L 245 125 L 290 145 L 305 170 L 260 190 L 190 170 L 130 160 L 95 140 Z"
              fill="#cce4d6"
              stroke="#7cbfa0"
              strokeWidth="1.2"
            />
            {/* Western Arid Zone (Rajasthan / Gujarat) */}
            <path
              d="M 60 140 L 115 135 L 130 185 L 120 230 L 70 235 L 50 195 L 60 155 Z"
              fill="#faede3"
              stroke="#f4d9c4"
              strokeWidth="1.2"
            />
            {/* Central & Deccan Plateau (Madhya Pradesh / Maharashtra / Telangana) */}
            <path
              d="M 120 210 L 190 175 L 260 190 L 270 260 L 220 300 L 150 310 L 115 250 Z"
              fill="#e5f2eb"
              stroke="#a2d1b6"
              strokeWidth="1.2"
            />
            {/* Eastern & North-East Region (Odisha, WB, Assam) */}
            <path
              d="M 270 180 L 320 165 L 375 145 L 385 175 L 345 200 L 300 240 L 270 220 Z"
              fill="#f4f9f6"
              stroke="#cce4d6"
              strokeWidth="1.2"
            />
            {/* Peninsular South (Karnataka, AP, Tamil Nadu, Kerala) */}
            <path
              d="M 130 305 L 205 295 L 225 350 L 185 410 L 165 425 L 140 375 L 130 315 Z"
              fill="#cce4d6"
              stroke="#7cbfa0"
              strokeWidth="1.2"
            />
          </g>

          {/* Hydrographic Basin Annotations */}
          <text x="145" y="145" fill="#284837" fontSize="9" fontWeight="600" letterSpacing="0.5">
            Indus-Ganga Basin
          </text>
          <text x="140" y="245" fill="#284837" fontSize="9" fontWeight="600" letterSpacing="0.5">
            Deccan Trap Aquifers
          </text>
          <text x="65" y="170" fill="#8c561b" fontSize="8" fontWeight="600">
            Arid Alluvium
          </text>
          <text x="140" y="365" fill="#284837" fontSize="8" fontWeight="600">
            Peninsular Hard Rock
          </text>

          {/* Telemetry Hotspot Pins */}
          {HOTSPOT_STATIONS.map((station) => {
            const isSelected = activeStation.id === station.id;
            const cx = (station.x / 100) * 360 + 20;
            const cy = (station.y / 100) * 400 + 20;
            const markerColor = station.status === "Critical" ? "#e11d48" : station.status === "Watch" ? "#d97706" : "#60a77e";

            return (
              <g
                key={station.id}
                className="cursor-pointer group"
                onClick={() => {
                  setActiveStation(station);
                  if (onSelectHotspot) onSelectHotspot(station);
                }}
                tabIndex={0}
                role="button"
                aria-label={`Station ${station.name}: ${station.level}, status ${station.status}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    setActiveStation(station);
                  }
                }}
              >
                {/* Outer Ring */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 10 : 7}
                  fill={station.status === "Critical" ? "#fecdd3" : station.status === "Watch" ? "#fef3c7" : "#cce4d6"}
                  stroke={markerColor}
                  strokeWidth={isSelected ? 2 : 1}
                  className="transition-all duration-200 group-hover:scale-125"
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 5 : 3.5}
                  fill={markerColor}
                />
                {isSelected && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={14}
                    fill="none"
                    stroke={markerColor}
                    strokeWidth="1"
                    strokeDasharray="2 2"
                    className="animate-spin origin-center"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Selected Station Mini Overlay Card */}
        <div className="absolute bottom-3 left-3 right-3 rounded bg-white/95 border border-[#d6e4dc] p-2.5 shadow-sm text-left backdrop-blur-none">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#60a77e] shrink-0" />
              <span className="text-xs font-bold text-[#022b17] truncate">
                {activeStation.name}
              </span>
            </div>
            <Badge
              variant={
                activeStation.status === "Critical"
                  ? "declining"
                  : activeStation.status === "Watch"
                  ? "watch"
                  : "stable"
              }
              className="text-[10px] py-0 px-1.5"
            >
              {activeStation.status}
            </Badge>
          </div>
          <div className="mt-1 flex items-center justify-between text-[11px] text-[#4b6656]">
            <span>Station ID: <strong className="font-mono text-[#022b17]">{activeStation.id}</strong></span>
            <span>Recorded: <strong className="text-[#022b17]">{activeStation.level}</strong></span>
          </div>
        </div>

      </div>

      {/* Legend */}
      <div className="mt-3 pt-2 border-t border-[#e5f2eb] flex items-center justify-between text-[11px] text-[#4b6656]">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#60a77e]"></span> Stable
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-amber-500"></span> Watch
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-rose-600"></span> Declining
          </span>
        </div>
        <span className="hidden sm:inline text-[#7cbfa0]">Click pins to inspect</span>
      </div>

    </div>
  );
}
