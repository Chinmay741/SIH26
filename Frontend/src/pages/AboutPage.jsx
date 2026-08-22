import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { ShieldCheck, Database, Cpu, ArrowRight } from "lucide-react";

export function AboutPage({ onOpenMethodology }) {
  return (
    <div className="flex-1 bg-[#fcfdfc] py-10 text-left">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="pb-4 border-b border-[#d6e4dc]">
          <div className="inline-flex items-center gap-2 mb-1">
            <Badge variant="water">Platform Architecture</Badge>
          </div>
          <h1 className="text-3xl font-bold text-[#022b17]">
            About CGWB Groundwater PS
          </h1>
          <p className="mt-2 text-base text-[#4b6656]">
            A next-generation decision support platform designed to bridge continuous hydrogeological observations with predictive water resource modeling across India.
          </p>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-[#d6e4dc] bg-white">
            <CardHeader>
              <div className="flex h-10 w-10 items-center justify-center rounded bg-[#e5f2eb] text-[#60a77e] mb-2 border border-[#a2d1b6]/60">
                <Database className="h-5 w-5" />
              </div>
              <CardTitle className="text-base font-bold text-[#022b17]">Unified Telemetry</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-[#4b6656]">
              Aggregates continuous Digital Water Level Recorders (DWLR) with seasonal monitoring wells into clean, geo-referenced time-series.
            </CardContent>
          </Card>

          <Card className="border-[#d6e4dc] bg-white">
            <CardHeader>
              <div className="flex h-10 w-10 items-center justify-center rounded bg-[#e5f2eb] text-[#60a77e] mb-2 border border-[#a2d1b6]/60">
                <Cpu className="h-5 w-5" />
              </div>
              <CardTitle className="text-base font-bold text-[#022b17]">Predictive Modeling</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-[#4b6656]">
              Projects 30 to 90-day drawdown and recovery trends using localized hydro-climatic water balance and monsoon precipitation simulations.
            </CardContent>
          </Card>

          <Card className="border-[#d6e4dc] bg-white">
            <CardHeader>
              <div className="flex h-10 w-10 items-center justify-center rounded bg-[#e5f2eb] text-[#60a77e] mb-2 border border-[#a2d1b6]/60">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <CardTitle className="text-base font-bold text-[#022b17]">Civic Transparency</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-[#4b6656]">
              Presents plain-language status classifications ("Stable", "Watch", "Declining") enabling district collectors and panchayats to act with clarity.
            </CardContent>
          </Card>
        </div>

        {/* Institutional & Transparency Note */}
        <Card className="border-[#d6e4dc] bg-white p-6">
          <h3 className="text-lg font-bold text-[#022b17] mb-2">Notice of System Demonstration</h3>
          <p className="text-sm text-[#4b6656] leading-relaxed">
            This prototype web portal is developed to demonstrate intuitive user interface workflows, accessible data visualization techniques, and predictive groundwater intelligence for India. Figures and telemetry records displayed are synthesized sample data for system evaluation.
          </p>
          <div className="mt-4 flex gap-3">
            <Link to="/dashboard">
              <Button size="sm" className="gap-1.5 bg-[#60a77e] hover:bg-[#498a65] text-white">
                Explore Dashboard
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/">
              <Button size="sm" variant="outline" className="border-[#d6e4dc] text-[#022b17]">
                Back to Home
              </Button>
            </Link>
          </div>
        </Card>

      </div>
    </div>
  );
}
