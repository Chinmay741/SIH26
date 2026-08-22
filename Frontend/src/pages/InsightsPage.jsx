import React from "react";
import { InsightPreview } from "../components/landing/InsightPreview";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";

export function InsightsPage() {
  return (
    <div className="flex-1 bg-[#fcfdfc] py-10 text-left">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Page Header */}
        <div className="pb-4 border-b border-[#d6e4dc]">
          <div className="inline-flex items-center gap-2 mb-1">
            <Badge variant="water">Aquifer Analytics</Badge>
            <Badge variant="muted" className="text-[11px]">Regional Insights</Badge>
          </div>
          <h1 className="text-3xl font-bold text-[#022b17]">
            Groundwater Insights & Hydrographic Summaries
          </h1>
          <p className="mt-2 text-base text-[#4b6656] max-w-3xl">
            Detailed district and river-basin breakdowns combining seasonal telemetry observations, precipitation recharge rates, and multi-model forecast curves.
          </p>
        </div>

        {/* Dynamic Insight Preview Tool */}
        <InsightPreview />

        {/* Strategic Aquifer Typology Briefs */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#022b17]">
            India Aquifer Typology Assessments
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <Card className="border-[#d6e4dc] bg-white">
              <CardHeader>
                <Badge variant="declining" className="w-fit mb-2">High Drawdown Vulnerability</Badge>
                <CardTitle className="text-lg font-bold text-[#022b17]">Indo-Gangetic Alluvial Tracts</CardTitle>
                <p className="text-xs text-[#7cbfa0] font-mono">Punjab, Haryana, Western UP</p>
              </CardHeader>
              <CardContent className="text-sm text-[#4b6656] space-y-2">
                <p>
                  Characterized by deep multi-layered porous sands. Intensive irrigation during summer rice cultivation creates deep cones of depression despite high annual monsoons.
                </p>
                <div className="pt-2 text-xs font-semibold text-[#022b17]">
                  Focus: Demand management & crop diversification
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#d6e4dc] bg-white">
              <CardHeader>
                <Badge variant="watch" className="w-fit mb-2">Variable Storage Capacity</Badge>
                <CardTitle className="text-lg font-bold text-[#022b17]">Deccan Basalt & Peninsular Hard Rock</CardTitle>
                <p className="text-xs text-[#7cbfa0] font-mono">Maharashtra, Karnataka, AP, Tamil Nadu</p>
              </CardHeader>
              <CardContent className="text-sm text-[#4b6656] space-y-2">
                <p>
                  Fissured and fractured rock with limited specific yield (1-3%). Water tables rise quickly in heavy rains but exhaust swiftly during dry summers.
                </p>
                <div className="pt-2 text-xs font-semibold text-[#022b17]">
                  Focus: Micro-check dams & farm pond recharge
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#d6e4dc] bg-white">
              <CardHeader>
                <Badge variant="stable" className="w-fit mb-2">High Recharge Infiltration</Badge>
                <CardTitle className="text-lg font-bold text-[#022b17]">Eastern & Brahmaputra Basin</CardTitle>
                <p className="text-xs text-[#7cbfa0] font-mono">West Bengal, Odisha, Assam, Bihar</p>
              </CardHeader>
              <CardContent className="text-sm text-[#4b6656] space-y-2">
                <p>
                  Shallow water table systems receiving heavy perennial baseflow and monsoon inundation. Water quality (arsenic/salinity) takes precedence over quantity deficits.
                </p>
                <div className="pt-2 text-xs font-semibold text-[#022b17]">
                  Focus: Safe extraction zoning & floodwater banking
                </div>
              </CardContent>
            </Card>

          </div>
        </div>

      </div>
    </div>
  );
}
