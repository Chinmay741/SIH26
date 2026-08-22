import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

export function CallToAction({ onOpenMethodology }) {
  return (
    <section className="bg-[#022b17] text-white py-16 lg:py-20 border-t border-[#305742]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="rounded-2xl border border-[#305742] bg-[#022b17]/90 p-8 sm:p-12 text-center max-w-4xl mx-auto space-y-6 shadow-md">
          
          <div className="inline-flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#305742] border border-[#60a77e]/50 px-3 py-1 text-xs font-semibold text-[#a2d1b6]">
              National Hydrogeological Analytics
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Start exploring groundwater insights.
          </h2>

          <p className="text-base sm:text-lg text-[#cce4d6] max-w-2xl mx-auto leading-relaxed">
            Discover telemetry stations across India, inspect aquifer recharge trends, and evaluate predictive forecast horizons for your state or watershed.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link to="/dashboard">
              <Button size="lg" className="bg-[#60a77e] hover:bg-[#498a65] text-white font-semibold gap-2 px-8 shadow-sm">
                Open Dashboard
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>

            <Button
              variant="outline"
              size="lg"
              onClick={onOpenMethodology}
              className="border-[#60a77e] bg-transparent text-[#e5f2eb] hover:bg-[#305742] hover:text-white"
            >
              Methodology Guide
            </Button>
          </div>

          <p className="text-xs text-[#a2d1b6] pt-4 font-normal">
            Built to support transparent, evidence-informed water planning.
          </p>

        </div>

      </div>
    </section>
  );
}
