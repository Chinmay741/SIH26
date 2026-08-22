import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle, ShieldCheck } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { IndiaMapPreview } from "./IndiaMapPreview";

export function HeroSection({ onOpenMethodology, onSelectHotspot }) {
  return (
    <section className="relative overflow-hidden border-b border-[#d6e4dc] bg-[#fcfdfc] py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e5f2eb] border border-[#a2d1b6] px-3 py-1 text-xs font-semibold text-[#022b17]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#60a77e]"></span>
                Groundwater intelligence for informed action
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#022b17] leading-[1.15]">
              See groundwater conditions. <br className="hidden sm:inline" />
              <span className="text-[#60a77e]">Plan with confidence.</span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#4b6656] leading-relaxed max-w-xl">
              CGWB Groundwater PS brings together real-time hydrograph observations, predictive seasonal forecasts, and local aquifer recharge indicators into one understandable, decision-ready view for planners, administrators, and communities across India.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link to="/dashboard">
                <Button size="lg" className="gap-2 font-semibold shadow-sm bg-[#60a77e] hover:bg-[#498a65] text-white">
                  Explore Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>

              <Button
                variant="outline"
                size="lg"
                onClick={onOpenMethodology}
                className="gap-2 font-medium border-[#d6e4dc] hover:bg-[#f4f9f6] text-[#022b17]"
              >
                <BookOpen className="h-4 w-4 text-[#4b6656]" />
                View Methodology
              </Button>
            </div>

            {/* Trust Points */}
            <div className="pt-4 border-t border-[#e5f2eb] flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#4b6656]">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="h-3.5 w-3.5 text-[#60a77e]" />
                <span>Pan-India District Coverage</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="h-3.5 w-3.5 text-[#60a77e]" />
                <span>Open Science Modeling</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="h-3.5 w-3.5 text-[#60a77e]" />
                <span>Standardized Hydrograph Datum</span>
              </div>
            </div>

          </div>

          {/* Right Column: India Map & Data-Preview Panel */}
          <div className="lg:col-span-6 w-full">
            <IndiaMapPreview onSelectHotspot={onSelectHotspot} />
          </div>

        </div>

      </div>
    </section>
  );
}
