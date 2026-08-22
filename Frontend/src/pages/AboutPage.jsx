import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { ShieldCheck, Database, Cpu, ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function AboutPage({ onOpenMethodology }) {
  const { t } = useLanguage();

  return (
    <div className="flex-1 bg-[#fcfdfc] py-10 text-left text-xs">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="pb-4 border-b border-[#d6e4dc]">
          <div className="inline-flex items-center gap-2 mb-1">
            <Badge variant="water">{t("howItWorksModalBadge")}</Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#022b17]">
            {t("brandName")} — {t("brandSubtitle")}
          </h1>
          <p className="mt-2 text-sm text-[#4b6656] leading-relaxed">
            {t("footerMission")}
          </p>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-[#d6e4dc] bg-white">
            <CardHeader>
              <div className="flex h-10 w-10 items-center justify-center rounded bg-[#e5f2eb] text-[#60a77e] mb-2 border border-[#a2d1b6]/60">
                <Database className="h-5 w-5" />
              </div>
              <CardTitle className="text-base font-bold text-[#022b17]">
                {t("pillar1Title") || "Unified Telemetry"}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-[#4b6656] leading-relaxed">
              {t("pillar1Desc") || "Aggregates continuous Digital Water Level Recorders (DWLR) with seasonal monitoring wells into clean, geo-referenced time-series."}
            </CardContent>
          </Card>

          <Card className="border-[#d6e4dc] bg-white">
            <CardHeader>
              <div className="flex h-10 w-10 items-center justify-center rounded bg-[#e5f2eb] text-[#60a77e] mb-2 border border-[#a2d1b6]/60">
                <Cpu className="h-5 w-5" />
              </div>
              <CardTitle className="text-base font-bold text-[#022b17]">
                {t("pillar2Title") || "Predictive Modeling"}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-[#4b6656] leading-relaxed">
              {t("pillar2Desc") || "Projects 30 to 90-day drawdown and recovery trends using localized hydro-climatic water balance and monsoon precipitation simulations."}
            </CardContent>
          </Card>

          <Card className="border-[#d6e4dc] bg-white">
            <CardHeader>
              <div className="flex h-10 w-10 items-center justify-center rounded bg-[#e5f2eb] text-[#60a77e] mb-2 border border-[#a2d1b6]/60">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <CardTitle className="text-base font-bold text-[#022b17]">
                {t("pillar8Title") || "Civic Transparency"}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-[#4b6656] leading-relaxed">
              {t("pillar8Desc") || "Presents plain-language status classifications enabling district collectors and panchayats to act with clarity."}
            </CardContent>
          </Card>
        </div>

        {/* Institutional & Transparency Note */}
        <Card className="border-[#d6e4dc] bg-white p-6">
          <h3 className="text-base font-bold text-[#022b17] mb-2">{t("howItWorksModalTitle")}</h3>
          <p className="text-xs text-[#4b6656] leading-relaxed">
            {t("heroSubtitle")}
          </p>
          <div className="mt-4 flex gap-3">
            <Link to="/village">
              <Button size="sm" className="gap-1.5 bg-[#236338] hover:bg-[#1a4a2b] text-white cursor-pointer">
                {t("heroCtaVillage")}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/">
              <Button size="sm" variant="outline" className="border-[#d6e4dc] text-[#022b17] cursor-pointer">
                {t("navHome")}
              </Button>
            </Link>
          </div>
        </Card>

      </div>
    </div>
  );
}
