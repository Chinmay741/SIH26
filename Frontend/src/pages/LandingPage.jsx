import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useAuthRole } from "../context/AuthRoleContext";
import { FloatingDecorations } from "../components/common/FloatingDecorations";
import { WorkflowBanner } from "../components/common/WorkflowBanner";
import { AreaLookupPanel } from "../components/farmer/AreaLookupPanel";
import { StatusBadge } from "../components/common/StatusBadge";
import { VILLAGES_GIS_DATA, GOVERNMENT_SCHEMES } from "../lib/platformData";
import {
  Droplets,
  Sprout,
  ShieldCheck,
  LineChart,
  Target,
  Gift,
  CheckCircle2,
  Award,
  ArrowUpRight,
  Sparkles,
  MapPin,
  Building2,
  ClipboardCheck,
  Users,
  ChevronRight,
  Layers,
  ArrowRight,
  TrendingDown,
  Activity
} from "lucide-react";
import { Button } from "../components/ui/button";

export function LandingPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { loginAsRole, openLoginModal } = useAuthRole();
  const [selectedPreviewVillage, setSelectedPreviewVillage] = useState(VILLAGES_GIS_DATA[0]);

  const pillars = [
    {
      id: "p1",
      title: t("pillar1Title"),
      desc: t("pillar1Desc"),
      icon: Users,
      color: "bg-[#eaf5ee] text-[#2d7a46] border-[#98cfa7]",
    },
    {
      id: "p2",
      title: t("pillar2Title"),
      desc: t("pillar2Desc"),
      icon: LineChart,
      color: "bg-[#fdf0ef] text-[#b3261e] border-[#f3a5a0]",
    },
    {
      id: "p3",
      title: t("pillar3Title"),
      desc: t("pillar3Desc"),
      icon: MapPin,
      color: "bg-[#fef6e9] text-[#b87009] border-[#f3cc8a]",
    },
    {
      id: "p4",
      title: t("pillar4Title"),
      desc: t("pillar4Desc"),
      icon: Sprout,
      color: "bg-[#eaf5ee] text-[#236338] border-[#98cfa7]",
    },
    {
      id: "p5",
      title: t("pillar5Title"),
      desc: t("pillar5Desc"),
      icon: Gift,
      color: "bg-[#e9f2f8] text-[#154c79] border-[#91c4e6]",
    },
    {
      id: "p6",
      title: t("pillar6Title"),
      desc: t("pillar6Desc"),
      icon: ClipboardCheck,
      color: "bg-[#eaf5ee] text-[#2d7a46] border-[#98cfa7]",
    },
    {
      id: "p7",
      title: t("pillar7Title"),
      desc: t("pillar7Desc"),
      icon: Award,
      color: "bg-[#fef6e9] text-[#b87009] border-[#f3cc8a]",
    },
    {
      id: "p8",
      title: t("pillar8Title"),
      desc: t("pillar8Desc"),
      icon: Building2,
      color: "bg-[#fdf0ef] text-[#b3261e] border-[#f3a5a0]",
    },
  ];

  const handleRoleDirectLaunch = (role) => {
    loginAsRole(role);
    if (role === "village_leader") navigate("/village");
    else if (role === "auditor") navigate("/auditor");
    else if (role === "government") navigate("/government");
  };

  return (
    <div className="relative min-h-screen bg-[#fcfaf6] text-[#2e1f10] overflow-hidden farm-soil-pattern">
      <FloatingDecorations />

      <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-20">
        
        {/* Hero Section */}
        <section className="relative pt-6 pb-12 sm:pt-10 sm:pb-16 text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#98cfa7] bg-[#eaf5ee] px-4 py-1.5 text-xs sm:text-sm font-bold text-[#236338] shadow-2xs mb-6 animate-bounce" style={{ animationDuration: "3s" }}>
            <Droplets className="h-4 w-4 text-[#1b5e91]" />
            <span>{t("heroBadge")}</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#2e1f10] leading-tight">
            {t("heroTitle")}
          </h1>

          {/* Subheading */}
          <p className="mt-5 text-base sm:text-lg lg:text-xl text-[#63503e] max-w-3xl mx-auto leading-relaxed">
            {t("heroSubtitle")}
          </p>

          {/* Core Action Callouts */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              onClick={() => handleRoleDirectLaunch("government")}
              className="bg-[#2d7a46] hover:bg-[#236338] text-white font-bold h-12 px-6 rounded-xl shadow-md gap-2 text-sm sm:text-base"
            >
              <Building2 className="h-5 w-5" />
              <span>{t("heroCtaGovernment")}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => handleRoleDirectLaunch("auditor")}
              className="border-2 border-[#1b5e91] text-[#154c79] hover:bg-[#e9f2f8] font-bold h-12 px-5 rounded-xl text-sm sm:text-base gap-2"
            >
              <ClipboardCheck className="h-5 w-5 text-[#1b5e91]" />
              <span>{t("heroCtaAuditor")}</span>
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => handleRoleDirectLaunch("village_leader")}
              className="border-2 border-[#b87009] text-[#b87009] hover:bg-[#fef6e9] font-bold h-12 px-5 rounded-xl text-sm sm:text-base gap-2"
            >
              <Users className="h-5 w-5 text-[#b87009]" />
              <span>{t("heroCtaVillage")}</span>
            </Button>
          </div>

          {/* Quick Stat Pill Bar */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto pt-6 border-t border-[#ede3d4]">
            <div className="rounded-xl border border-[#d8c8af] bg-white/90 p-3 text-center shadow-2xs">
              <div className="text-xl sm:text-2xl font-black text-[#2d7a46]">748+</div>
              <div className="text-[11px] font-bold text-[#63503e]">{t("heroStatsVillages")}</div>
            </div>
            <div className="rounded-xl border border-[#d8c8af] bg-white/90 p-3 text-center shadow-2xs">
              <div className="text-xl sm:text-2xl font-black text-[#1b5e91]">18,400+</div>
              <div className="text-[11px] font-bold text-[#63503e]">{t("heroStatsFarmers")}</div>
            </div>
            <div className="rounded-xl border border-[#d8c8af] bg-white/90 p-3 text-center shadow-2xs">
              <div className="text-xl sm:text-2xl font-black text-[#236338]">42.5%</div>
              <div className="text-[11px] font-bold text-[#63503e]">{t("heroStatsWaterSaved")}</div>
            </div>
            <div className="rounded-xl border border-[#d8c8af] bg-white/90 p-3 text-center shadow-2xs">
              <div className="text-xl sm:text-2xl font-black text-[#b87009]">91.8%</div>
              <div className="text-[11px] font-bold text-[#63503e]">{t("heroStatsAccuracy")}</div>
            </div>
          </div>
        </section>

        {/* 1. Closed Loop Workflow Visual Component */}
        <WorkflowBanner />

        {/* 2. Interactive Area Lookup & Irrigation Recommendation Engine */}
        <div className="my-10">
          <AreaLookupPanel />
        </div>

        {/* 2. Three Role-Based Dashboards Access Cards */}
        <section className="my-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2e1f10] tracking-tight">
              Three Synchronized Role Dashboards
            </h2>
            <p className="text-sm sm:text-base text-[#63503e] mt-1">
              Select your persona below to experience live interactive dashboards with full localization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Role 1: Village Chief */}
            <div className="flex flex-col justify-between rounded-2xl border-2 border-[#98cfa7] bg-white p-6 shadow-sm hover:shadow-md transition-all group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf5ee] text-[#2d7a46] group-hover:scale-110 transition-transform">
                    <Users className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-[#eaf5ee] border border-[#98cfa7] px-2.5 py-1 text-xs font-bold text-[#236338]">
                    Local Level
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#2e1f10] group-hover:text-[#236338] transition-colors">
                  {t("navVillageDashboard")}
                </h3>
                <p className="text-xs sm:text-sm text-[#63503e] mt-2 leading-relaxed">
                  Responsible for farmer database management, local groundwater monitor, crop-specific irrigation advisory, and linking farmers to suitable subsidies.
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-[#2e1f10]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#2d7a46]" />
                    <span>Farmer Database & Seasonal Records</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#2d7a46]" />
                    <span>Crop + Risk → Recommended Irrigation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#2d7a46]" />
                    <span>Village Sustainability Score & Metrics</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#ede3d4]">
                <Button
                  onClick={() => handleRoleDirectLaunch("village_leader")}
                  className="w-full justify-center gap-2 bg-[#2d7a46] hover:bg-[#236338] text-white font-bold rounded-xl"
                >
                  <span>Enter Village Portal</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Role 2: Field Auditor */}
            <div className="flex flex-col justify-between rounded-2xl border-2 border-[#91c4e6] bg-white p-6 shadow-sm hover:shadow-md transition-all group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e9f2f8] text-[#1b5e91] group-hover:scale-110 transition-transform">
                    <ClipboardCheck className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-[#e9f2f8] border border-[#91c4e6] px-2.5 py-1 text-xs font-bold text-[#154c79]">
                    Verification Layer
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#2e1f10] group-hover:text-[#1b5e91] transition-colors">
                  {t("navAuditorDashboard")}
                </h3>
                <p className="text-xs sm:text-sm text-[#63503e] mt-2 leading-relaxed">
                  Independent seasonal audit interface. Verifies whether farmers actually adopted the water-saving irrigation method post-subsidy with instant Yes/No/Partial controls.
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-[#2e1f10]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#1b5e91]" />
                    <span>Interactive Yes (Green) / No (Red) / Partial (Amber)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#1b5e91]" />
                    <span>Field Geotag & Photo Verification Modal</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#1b5e91]" />
                    <span>Dynamic Audit Counter & State Sync</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#ede3d4]">
                <Button
                  onClick={() => handleRoleDirectLaunch("auditor")}
                  className="w-full justify-center gap-2 bg-[#1b5e91] hover:bg-[#154c79] text-white font-bold rounded-xl"
                >
                  <span>Enter Auditor Portal</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Role 3: Government Official */}
            <div className="flex flex-col justify-between rounded-2xl border-2 border-[#f3cc8a] bg-white p-6 shadow-sm hover:shadow-md transition-all group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#fef6e9] text-[#b87009] group-hover:scale-110 transition-transform">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-[#fef6e9] border border-[#f3cc8a] px-2.5 py-1 text-xs font-bold text-[#b87009]">
                    State / Policy
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#2e1f10] group-hover:text-[#b87009] transition-colors">
                  {t("navGovDashboard")}
                </h3>
                <p className="text-xs sm:text-sm text-[#63503e] mt-2 leading-relaxed">
                  State-level oversight. GIS map for depleted groundwater pockets, ongoing scheme management, and prioritized farmer intervention list (Score &gt; 75 rule).
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-[#2e1f10]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#b87009]" />
                    <span>State & Village-Wise GIS Groundwater Map</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#b87009]" />
                    <span>High-Priority Farmer List (Score &gt; 75)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#b87009]" />
                    <span>1-Click CSV / Official Report Export</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#ede3d4]">
                <Button
                  onClick={() => handleRoleDirectLaunch("government")}
                  className="w-full justify-center gap-2 bg-[#b87009] hover:bg-[#965c07] text-white font-bold rounded-xl"
                >
                  <span>Enter Government Dashboard</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

          </div>
        </section>

        {/* 3. Project Overview: 8 Core System Components Grid */}
        <section className="my-16">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2d7a46] bg-[#eaf5ee] px-3 py-1 rounded-full border border-[#98cfa7]">
              System Architecture
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2e1f10] tracking-tight mt-2">
              {t("overviewTitle")}
            </h2>
            <p className="text-sm sm:text-base text-[#63503e] mt-1">
              {t("overviewSubtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {pillars.map((p, index) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.id}
                  className="rounded-2xl border border-[#d8c8af] bg-white p-5 shadow-2xs hover:shadow-sm hover:border-[#2d7a46] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className={`p-2.5 rounded-xl border ${p.color}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-bold text-[#63503e]">
                        0{index + 1}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-[#2e1f10]">
                      {p.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#63503e] mt-1.5 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#ede3d4] flex items-center justify-between text-[11px] font-semibold text-[#2d7a46]">
                    <span>Module Verified</span>
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#2d7a46]" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. Interactive GIS Preview Strip */}
        <section className="my-16 rounded-2xl border-2 border-[#d8c8af] bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#ede3d4]">
            <div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-[#2d7a46]" />
                <h3 className="text-xl sm:text-2xl font-bold text-[#2e1f10]">
                  State Groundwater GIS Risk Mapping Preview
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#63503e] mt-1">
                Visual demonstration of village-wise 3-tier groundwater risk system (🔴 Critical, 🟡 Watch, 🟢 Good)
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#63503e]">Legend:</span>
              <StatusBadge status="critical" size="sm" />
              <StatusBadge status="watch" size="sm" />
              <StatusBadge status="good" size="sm" />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            {/* Interactive Village Grid preview */}
            <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {VILLAGES_GIS_DATA.slice(0, 6).map((vil) => (
                <button
                  key={vil.id}
                  type="button"
                  onClick={() => setSelectedPreviewVillage(vil)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    selectedPreviewVillage.id === vil.id
                      ? "border-[#2d7a46] bg-[#eaf5ee] shadow-sm ring-2 ring-[#2d7a46]/20"
                      : "border-[#e5dcce] bg-[#fcfaf6] hover:bg-white hover:border-[#d8c8af]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-[#2e1f10]">{vil.name}</span>
                    <span
                      className={`h-3 w-3 rounded-full ${
                        vil.risk === "critical"
                          ? "bg-[#b3261e]"
                          : vil.risk === "watch"
                          ? "bg-[#b87009]"
                          : "bg-[#2d7a46]"
                      }`}
                    />
                  </div>
                  <div className="text-xs text-[#63503e]">{vil.district}, {vil.state}</div>
                  <div className="text-xs font-semibold text-[#2e1f10] mt-2">
                    Depth: <span className="font-bold">{vil.depth}m bgl</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Selected Village Card */}
            <div className="rounded-xl border border-[#d8c8af] bg-[#fcfaf6] p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#63503e]">
                  Inspecting Village
                </span>
                <StatusBadge status={selectedPreviewVillage.risk} size="sm" />
              </div>
              <h4 className="text-xl font-bold text-[#2e1f10]">{selectedPreviewVillage.name}</h4>
              <p className="text-xs text-[#63503e]">{selectedPreviewVillage.district} District · {selectedPreviewVillage.aquiferType}</p>

              <div className="mt-4 space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-[#ede3d4]">
                  <span className="text-[#63503e]">Water Table Depth:</span>
                  <span className="font-bold text-[#2e1f10]">{selectedPreviewVillage.depth} meters</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#ede3d4]">
                  <span className="text-[#63503e]">Drawdown Rate:</span>
                  <span className="font-bold text-[#b3261e]">{selectedPreviewVillage.depletionRate}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#ede3d4]">
                  <span className="text-[#63503e]">Targeted Farmers:</span>
                  <span className="font-bold text-[#2e1f10]">{selectedPreviewVillage.totalFarmers}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#63503e]">Advisory:</span>
                  <span className="font-bold text-[#236338] text-right">{selectedPreviewVillage.recommendedMethod}</span>
                </div>
              </div>

              <Button
                size="sm"
                onClick={() => handleRoleDirectLaunch("government")}
                className="w-full mt-4 bg-[#2d7a46] hover:bg-[#236338] text-white text-xs font-bold"
              >
                View Full GIS Map in Government Dashboard
              </Button>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}

