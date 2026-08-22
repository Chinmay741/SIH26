import React from "react";
import { MapPin, HelpCircle } from "lucide-react";
import { Button } from "../ui/button";
import { FarmVisualIllustration } from "./FarmVisualIllustration";

export function FarmerHero({ onScrollToLookup, onOpenHelpDialog }) {
  return (
    <section className="relative overflow-hidden border-b border-[#e5dcce] bg-[#fcfaf6] py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Heading, Supporting Text, Action Buttons, Mobile Illustration, and 3-Step Row */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            {/* Friendly Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#98cfa7] bg-[#eaf5ee] px-3.5 py-1 text-xs sm:text-sm font-semibold text-[#236338]">
              <span className="h-2 w-2 rounded-full bg-[#2d7a46] animate-pulse" />
              Simple seasonal water advisory
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#2e1f10] leading-[1.2]">
              Know your groundwater before you plan your crop.
            </h1>

            {/* Supporting Text */}
            <p className="text-lg sm:text-xl text-[#63503e] leading-relaxed">
              Check the water situation in your area and get simple guidance for the season.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Button
                size="lg"
                onClick={onScrollToLookup}
                className="h-14 px-7 rounded-xl bg-[#2d7a46] hover:bg-[#236338] text-white font-bold text-lg sm:text-xl gap-2.5 shadow-md flex items-center justify-center"
              >
                <MapPin className="h-6 w-6 text-white" />
                Check water in my area
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={onOpenHelpDialog}
                className="h-14 px-6 rounded-xl border-2 border-[#d8c8af] bg-white text-[#2e1f10] hover:bg-[#f3ede2] font-semibold text-base sm:text-lg gap-2 flex items-center justify-center"
              >
                <HelpCircle className="h-5 w-5 text-[#63503e]" />
                How this helps farmers
              </Button>
            </div>

            {/* On Mobile Only: Clean Illustration placed below buttons and above the 3-step row */}
            <div className="block lg:hidden my-6">
              <FarmVisualIllustration />
            </div>

            {/* 3 Simple Icon Statements below buttons (and below illustration on mobile) */}
            <div className="pt-6 border-t border-[#ede3d4] grid grid-cols-3 gap-2 sm:gap-4 text-left">
              
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eaf5ee] text-[#2d7a46] font-bold shrink-0 text-sm">
                  1
                </div>
                <span className="text-xs sm:text-sm font-bold text-[#2e1f10] leading-tight">
                  Choose your district
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e9f2f8] text-[#1b5e91] font-bold shrink-0 text-sm">
                  2
                </div>
                <span className="text-xs sm:text-sm font-bold text-[#2e1f10] leading-tight">
                  See water status
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ede3d4] text-[#63503e] font-bold shrink-0 text-sm">
                  3
                </div>
                <span className="text-xs sm:text-sm font-bold text-[#2e1f10] leading-tight">
                  Plan with confidence
                </span>
              </div>

            </div>

          </div>

          {/* On Desktop: Direct visual companion in right column (no borders, no cards) */}
          <div className="hidden lg:flex lg:col-span-6 w-full items-center justify-center">
            <FarmVisualIllustration />
          </div>

        </div>

      </div>
    </section>
  );
}
