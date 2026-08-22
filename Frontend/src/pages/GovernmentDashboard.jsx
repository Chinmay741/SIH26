import React, { useState, useMemo } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useAuthRole } from "../context/AuthRoleContext";
import { StatusBadge } from "../components/common/StatusBadge";
import { WorkflowBanner } from "../components/common/WorkflowBanner";
import { AreaLookupPanel } from "../components/farmer/AreaLookupPanel";
import {
  VILLAGES_GIS_DATA,
  GOVERNMENT_SCHEMES,
  INITIAL_FARMERS_DATA
} from "../lib/platformData";
import {
  Building2,
  MapPin,
  Filter,
  Download,
  Search,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Layers,
  ArrowUpDown,
  ExternalLink,
  ShieldCheck,
  TrendingDown,
  Users,
  Sprout,
  Activity,
  FileSpreadsheet,
  X,
  Info
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

export function GovernmentDashboard() {
  const { t } = useLanguage();
  const { currentUser } = useAuthRole();

  // Filters for GIS Map
  const [mapDistrictFilter, setMapDistrictFilter] = useState("all");
  const [mapRiskFilter, setMapRiskFilter] = useState("all");
  const [selectedVillage, setSelectedVillage] = useState(VILLAGES_GIS_DATA[0]);
  const [hoveredVillage, setHoveredVillage] = useState(null);

  // Filters for High-Priority Farmer Table
  const [searchTerm, setSearchTerm] = useState("");
  const [tableDistrictFilter, setTableDistrictFilter] = useState("all");
  const [tableRiskFilter, setTableRiskFilter] = useState("all");
  const [tablePriorityFilter, setTablePriorityFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("desc"); // 'desc' | 'asc' by Sustainability score
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Selected Scheme for Modal Details
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [exportNotification, setExportNotification] = useState(false);

  // Filtered GIS Villages
  const filteredVillages = useMemo(() => {
    return VILLAGES_GIS_DATA.filter((v) => {
      const matchDistrict =
        mapDistrictFilter === "all" || v.district.toLowerCase() === mapDistrictFilter.toLowerCase();
      const matchRisk = mapRiskFilter === "all" || v.risk === mapRiskFilter;
      return matchDistrict && matchRisk;
    });
  }, [mapDistrictFilter, mapRiskFilter]);

  // Filtered & Sorted Farmers Table
  const filteredFarmers = useMemo(() => {
    return INITIAL_FARMERS_DATA.filter((farmer) => {
      const matchSearch =
        farmer.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        farmer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        farmer.village.toLowerCase().includes(searchTerm.toLowerCase()) ||
        farmer.district.toLowerCase().includes(searchTerm.toLowerCase());

      const matchDistrict =
        tableDistrictFilter === "all" ||
        farmer.district.toLowerCase() === tableDistrictFilter.toLowerCase();

      const matchRisk =
        tableRiskFilter === "all" || farmer.groundwaterRisk === tableRiskFilter;

      // Rule: Score > 75 = High, 51-75 = Medium, <= 50 = Low
      const calculatedPriority =
        farmer.sustainabilityScore > 75
          ? "high"
          : farmer.sustainabilityScore >= 51
          ? "medium"
          : "low";

      const matchPriority =
        tablePriorityFilter === "all" || calculatedPriority === tablePriorityFilter;

      return matchSearch && matchDistrict && matchRisk && matchPriority;
    }).sort((a, b) => {
      return sortOrder === "desc"
        ? b.sustainabilityScore - a.sustainabilityScore
        : a.sustainabilityScore - b.sustainabilityScore;
    });
  }, [searchTerm, tableDistrictFilter, tableRiskFilter, tablePriorityFilter, sortOrder]);

  // Paginated Farmers
  const paginatedFarmers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredFarmers.slice(start, start + itemsPerPage);
  }, [filteredFarmers, currentPage]);

  const totalPages = Math.ceil(filteredFarmers.length / itemsPerPage) || 1;

  // Stats calculation
  const stats = useMemo(() => {
    const criticalCount = VILLAGES_GIS_DATA.filter((v) => v.risk === "critical").length;
    const watchCount = VILLAGES_GIS_DATA.filter((v) => v.risk === "watch").length;
    const farmersIntervention = INITIAL_FARMERS_DATA.filter((f) => f.groundwaterRisk !== "good").length;
    const highPriorityCount = INITIAL_FARMERS_DATA.filter((f) => f.sustainabilityScore > 75).length;
    const avgScore = Math.round(
      INITIAL_FARMERS_DATA.reduce((acc, f) => acc + f.sustainabilityScore, 0) /
        INITIAL_FARMERS_DATA.length
    );

    return {
      criticalVillages: criticalCount,
      watchVillages: watchCount,
      farmersIntervention: farmersIntervention * 45, // Scaled for demo region
      activeSchemes: GOVERNMENT_SCHEMES.length,
      highPriorityFarmers: highPriorityCount * 38,
      avgSustainabilityScore: avgScore,
    };
  }, []);

  // CSV Export Trigger
  const handleExportCsv = () => {
    setExportNotification(true);
    setTimeout(() => setExportNotification(false), 4500);

    const headers = [
      "Farm ID",
      "Farmer Name",
      "Village",
      "District",
      "Groundwater Risk",
      "Sustainability Score",
      "Priority",
      "Recommended Irrigation",
      "Eligible Scheme",
      "Adoption Status"
    ];

    const rows = filteredFarmers.map((f) => [
      f.id,
      `"${f.name}"`,
      `"${f.village}"`,
      `"${f.district}"`,
      f.groundwaterRisk,
      f.sustainabilityScore,
      f.sustainabilityScore > 75 ? "HIGH (>75)" : f.sustainabilityScore >= 50 ? "MEDIUM (50-75)" : "LOW (<50)",
      `"${f.recommendedIrrigation}"`,
      `"${f.scheme}"`,
      f.adoptionStatus
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `JalDrishti_Prioritized_Farmers_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#fcfaf6] text-[#2e1f10] pb-20">
      
      {/* Top Banner */}
      <div className="border-b border-[#e5dcce] bg-white px-4 sm:px-6 lg:px-8 py-6 shadow-2xs">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#b87009] text-white">
                <Building2 className="h-4 w-4" />
              </span>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#2e1f10]">
                {t("govDashTitle")}
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-[#63503e] mt-1">
              {t("govDashSubtitle")} · Logged in as <span className="font-bold text-[#2e1f10]">{currentUser?.name || "State Nodal Officer"}</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={handleExportCsv}
              className="gap-2 bg-[#2d7a46] hover:bg-[#236338] text-white font-bold text-xs sm:text-sm rounded-lg shadow-xs"
            >
              <Download className="h-4 w-4" />
              <span>{t("btnExportCsv")}</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Export Notification Toast */}
      {exportNotification && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl border-2 border-[#98cfa7] bg-[#eaf5ee] p-4 shadow-xl text-[#236338] flex items-center gap-3 animate-in slide-in-from-bottom-5">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2d7a46]" />
          <div>
            <div className="text-xs font-bold">{t("alertExportStarted")}</div>
            <div className="text-[11px] text-[#63503e]">Generated official CSV report based on current filters.</div>
          </div>
          <button
            type="button"
            onClick={() => setExportNotification(false)}
            className="ml-2 text-[#63503e] hover:text-[#2e1f10]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Live Interactive Recommendation Engine Component */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-6">
        <AreaLookupPanel titleOverride="🏛️ State Government Irrigation Decision Engine" />
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Compact Workflow Status Indicator */}
        <WorkflowBanner compact={true} />

        {/* 1. Dashboard Overview Cards */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          
          <div className="rounded-xl border border-[#f3a5a0] bg-[#fdf0ef] p-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#b3261e]">
                {t("govCardCriticalVillages")}
              </span>
              <AlertCircle className="h-4 w-4 text-[#b3261e]" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#b3261e] mt-2">
              {stats.criticalVillages}
            </div>
            <div className="text-[11px] text-[#63503e] mt-1 font-medium">
              Water Depth &gt; 35m
            </div>
          </div>

          <div className="rounded-xl border border-[#f3cc8a] bg-[#fef6e9] p-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#b87009]">
                {t("govCardHighRiskVillages")}
              </span>
              <AlertTriangle className="h-4 w-4 text-[#b87009]" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#b87009] mt-2">
              {stats.watchVillages}
            </div>
            <div className="text-[11px] text-[#63503e] mt-1 font-medium">
              Watch & Stressed
            </div>
          </div>

          <div className="rounded-xl border border-[#d8c8af] bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#63503e]">
                {t("govCardFarmersIntervention")}
              </span>
              <Users className="h-4 w-4 text-[#1b5e91]" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#1b5e91] mt-2">
              {stats.farmersIntervention.toLocaleString()}
            </div>
            <div className="text-[11px] text-[#63503e] mt-1 font-medium">
              Over-extracting
            </div>
          </div>

          <div className="rounded-xl border border-[#d8c8af] bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#63503e]">
                {t("govCardActiveSchemes")}
              </span>
              <Sprout className="h-4 w-4 text-[#2d7a46]" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#2d7a46] mt-2">
              0{stats.activeSchemes}
            </div>
            <div className="text-[11px] text-[#63503e] mt-1 font-medium">
              PMKSY, MICADA, SMAM
            </div>
          </div>

          <div className="rounded-xl border border-[#f3a5a0] bg-[#fdf0ef] p-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#b3261e]">
                {t("govCardHighPriorityFarmers")}
              </span>
              <ShieldCheck className="h-4 w-4 text-[#b3261e]" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#b3261e] mt-2">
              {stats.highPriorityFarmers.toLocaleString()}
            </div>
            <div className="text-[11px] text-[#63503e] mt-1 font-medium">
              Score &gt; 75 Need
            </div>
          </div>

          <div className="rounded-xl border border-[#98cfa7] bg-[#eaf5ee] p-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#236338]">
                {t("govCardAvgSustainabilityScore")}
              </span>
              <Activity className="h-4 w-4 text-[#2d7a46]" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#236338] mt-2">
              {stats.avgSustainabilityScore}<span className="text-base font-bold text-[#63503e]">/100</span>
            </div>
            <div className="text-[11px] text-[#236338] mt-1 font-semibold">
              Statewide Baseline
            </div>
          </div>

        </section>

        {/* 2. GIS Groundwater Map Section */}
        <section className="rounded-2xl border-2 border-[#d8c8af] bg-white p-6 shadow-sm">
          
          {/* Header & Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#ede3d4]">
            <div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-[#2d7a46]" />
                <h2 className="text-xl sm:text-2xl font-bold text-[#2e1f10]">
                  {t("govGisTitle")}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#63503e] mt-0.5">
                {t("govGisSubtitle")} · {t("govGisSelectVillageNotice")}
              </p>
            </div>

            {/* Map Filters */}
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={mapDistrictFilter}
                onChange={(e) => setMapDistrictFilter(e.target.value)}
                className="rounded-lg border border-[#d8c8af] bg-[#fcfaf6] px-3 py-1.5 text-xs font-bold text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none"
              >
                <option value="all">{t("filterDistrict")}</option>
                <option value="Kurukshetra">Kurukshetra</option>
                <option value="Karnal">Karnal</option>
                <option value="Sirsa">Sirsa</option>
                <option value="Hisar">Hisar</option>
                <option value="Ludhiana">Ludhiana (Punjab)</option>
              </select>

              <select
                value={mapRiskFilter}
                onChange={(e) => setMapRiskFilter(e.target.value)}
                className="rounded-lg border border-[#d8c8af] bg-[#fcfaf6] px-3 py-1.5 text-xs font-bold text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none"
              >
                <option value="all">{t("filterRisk")}</option>
                <option value="critical">🔴 {t("statusCritical")}</option>
                <option value="watch">🟡 {t("statusWatch")}</option>
                <option value="good">🟢 {t("statusGood")}</option>
              </select>
            </div>
          </div>

          {/* Map + Detail Inspection Grid */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* GIS SVG Canvas Map (8 Cols) */}
            <div className="lg:col-span-8 relative rounded-xl border border-[#d8c8af] bg-[#fcfaf6] p-4 flex flex-col justify-between min-h-[420px] overflow-hidden">
              
              {/* Map Legend Overlay */}
              <div className="absolute top-4 left-4 z-20 flex flex-col gap-1.5 rounded-lg border border-[#d8c8af] bg-white/95 p-2.5 text-[11px] shadow-sm backdrop-blur-xs">
                <span className="font-bold text-[#2e1f10]">Groundwater Legend</span>
                <div className="flex items-center gap-1.5 text-[#b3261e] font-semibold">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#b3261e]" />
                  <span>{t("govGisLegendCritical")}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#b87009] font-semibold">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#b87009]" />
                  <span>{t("govGisLegendWatch")}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#236338] font-semibold">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2d7a46]" />
                  <span>{t("govGisLegendGood")}</span>
                </div>
              </div>

              {/* Hover Tooltip Overlay */}
              {hoveredVillage && (
                <div
                  className="absolute z-30 pointer-events-none rounded-lg border border-[#d8c8af] bg-white p-2 text-xs shadow-md animate-in fade-in"
                  style={{
                    left: `${Math.min(hoveredVillage.x - 20, 360)}px`,
                    top: `${Math.max(hoveredVillage.y - 65, 10)}px`,
                  }}
                >
                  <div className="font-bold text-[#2e1f10]">{hoveredVillage.name} ({hoveredVillage.district})</div>
                  <div className="text-[11px] text-[#63503e]">
                    Depth: <span className="font-bold text-[#2e1f10]">{hoveredVillage.depth}m bgl</span> · {hoveredVillage.depletionRate}
                  </div>
                  <div className="mt-1">
                    <StatusBadge status={hoveredVillage.risk} size="sm" />
                  </div>
                </div>
              )}

              {/* GIS Interactive SVG Canvas */}
              <div className="w-full h-full flex items-center justify-center py-4">
                <svg
                  viewBox="100 50 480 280"
                  className="w-full h-full max-h-[380px] drop-shadow-sm select-none"
                >
                  {/* Background State / River outline */}
                  <path
                    d="M 120 70 Q 250 50 400 60 Q 550 70 560 220 Q 400 330 200 320 Q 110 250 120 70 Z"
                    fill="#ede3d4"
                    stroke="#d8c8af"
                    strokeWidth="3"
                    strokeDasharray="6 3"
                  />
                  {/* Yamuna & Saraswati River canal traces */}
                  <path
                    d="M 330 60 Q 380 180 430 310"
                    fill="none"
                    stroke="#91c4e6"
                    strokeWidth="4"
                    strokeLinecap="round"
                    opacity="0.8"
                  />
                  <path
                    d="M 130 90 Q 220 180 270 310"
                    fill="none"
                    stroke="#91c4e6"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="4 2"
                    opacity="0.6"
                  />

                  {/* Render Village Polygons */}
                  {filteredVillages.map((vil) => {
                    const isSelected = selectedVillage?.id === vil.id;
                    const fillColor =
                      vil.risk === "critical"
                        ? "#fdf0ef"
                        : vil.risk === "watch"
                        ? "#fef6e9"
                        : "#eaf5ee";
                    const strokeColor =
                      vil.risk === "critical"
                        ? "#b3261e"
                        : vil.risk === "watch"
                        ? "#b87009"
                        : "#2d7a46";

                    return (
                      <g
                        key={vil.id}
                        onClick={() => setSelectedVillage(vil)}
                        onMouseEnter={() => setHoveredVillage(vil)}
                        onMouseLeave={() => setHoveredVillage(null)}
                        className="cursor-pointer transition-all duration-200"
                      >
                        <path
                          d={vil.polygon}
                          fill={fillColor}
                          stroke={isSelected ? "#2e1f10" : strokeColor}
                          strokeWidth={isSelected ? "3" : "1.8"}
                          className="hover:opacity-90 transition-opacity"
                        />
                        {/* Village Label & Pin */}
                        <circle
                          cx={vil.x}
                          cy={vil.y}
                          r={isSelected ? "6" : "4.5"}
                          fill={strokeColor}
                          stroke="#ffffff"
                          strokeWidth="2"
                        />
                        <text
                          x={vil.x}
                          y={vil.y - 8}
                          fontSize="10"
                          fontWeight="bold"
                          textAnchor="middle"
                          fill="#2e1f10"
                          className="pointer-events-none drop-shadow-xs"
                        >
                          {vil.name}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="text-[11px] text-[#63503e] text-center italic">
                Hydrogeological Layer · Central Ground Water Board (CGWB) Aquifer Mapping System 2026
              </div>
            </div>

            {/* Village Details Inspection Panel (4 Cols) */}
            <div className="lg:col-span-4 rounded-xl border border-[#d8c8af] bg-[#fcfaf6] p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#ede3d4]">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#63503e]">
                    {t("govGisVillageDetails")}
                  </span>
                  <StatusBadge status={selectedVillage.risk} size="sm" />
                </div>

                <div className="mt-4">
                  <h3 className="text-2xl font-black text-[#2e1f10]">
                    {selectedVillage.name}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-[#63503e] mt-0.5">
                    <MapPin className="h-3.5 w-3.5 text-[#2d7a46]" />
                    <span>{selectedVillage.district} District, {selectedVillage.state}</span>
                  </div>
                </div>

                <div className="mt-5 space-y-3 text-xs">
                  <div className="flex justify-between items-center py-1.5 border-b border-[#ede3d4]">
                    <span className="text-[#63503e]">{t("govGisWaterTableDepth")}:</span>
                    <span className="font-bold text-sm text-[#2e1f10]">
                      {selectedVillage.depth} m bgl
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-1.5 border-b border-[#ede3d4]">
                    <span className="text-[#63503e]">{t("govGisDepletionRate")}:</span>
                    <span className="font-bold text-[#b3261e]">
                      {selectedVillage.depletionRate}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-1.5 border-b border-[#ede3d4]">
                    <span className="text-[#63503e]">{t("govGisAquiferType")}:</span>
                    <span className="font-bold text-[#2e1f10] text-right">
                      {selectedVillage.aquiferType}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-1.5 border-b border-[#ede3d4]">
                    <span className="text-[#63503e]">{t("govGisTargetFarmers")}:</span>
                    <span className="font-bold text-[#2e1f10]">
                      {selectedVillage.totalFarmers} ({selectedVillage.auditedFarmers} Audited)
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-1.5 border-b border-[#ede3d4]">
                    <span className="text-[#63503e]">{t("govGisVillageScore")}:</span>
                    <span className="font-bold text-[#236338] text-sm">
                      {selectedVillage.priorityScore}/100
                    </span>
                  </div>

                  <div className="pt-2">
                    <span className="text-[11px] font-bold text-[#63503e]">Primary Crop & Advisory:</span>
                    <p className="font-semibold text-xs text-[#236338] mt-0.5">
                      {selectedVillage.topCrop} → {selectedVillage.recommendedMethod}
                    </p>
                  </div>

                  {/* Ward Breakdown */}
                  {selectedVillage.wardZones && (
                    <div className="mt-3 pt-3 border-t border-[#ede3d4]">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#63503e] block mb-1.5">
                        Ward-Wise Aquifer Zones:
                      </span>
                      <div className="space-y-1.5">
                        {selectedVillage.wardZones.map((w, idx) => (
                          <div key={idx} className="flex items-center justify-between text-[11px] bg-white p-1.5 rounded border border-[#ede3d4]">
                            <span className="font-medium text-[#2e1f10]">{w.name}</span>
                            <span className="font-bold text-[#b3261e]">{w.depth} ({w.borewells} wells)</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <Button
                size="sm"
                onClick={() => {
                  setTableDistrictFilter(selectedVillage.district);
                  setSearchTerm(selectedVillage.name);
                }}
                className="w-full mt-4 bg-[#2d7a46] hover:bg-[#236338] text-white text-xs font-bold"
              >
                Filter Priority Farmers in {selectedVillage.name}
              </Button>
            </div>

          </div>
        </section>

        {/* 3. Ongoing Government Schemes Section */}
        <section className="rounded-2xl border-2 border-[#d8c8af] bg-white p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#ede3d4]">
            <div>
              <div className="flex items-center gap-2">
                <Sprout className="h-5 w-5 text-[#2d7a46]" />
                <h2 className="text-xl sm:text-2xl font-bold text-[#2e1f10]">
                  {t("govSchemesTitle")}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#63503e] mt-0.5">
                {t("govSchemesSubtitle")}
              </p>
            </div>
            <span className="text-xs font-bold text-[#236338] bg-[#eaf5ee] border border-[#98cfa7] px-3 py-1 rounded-full w-fit">
              5 Active Schemes Synchronized
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {GOVERNMENT_SCHEMES.map((scheme) => (
              <div
                key={scheme.id}
                className="flex flex-col justify-between rounded-xl border border-[#d8c8af] bg-[#fcfaf6] p-5 shadow-2xs hover:shadow-sm hover:border-[#2d7a46] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#236338] bg-[#eaf5ee] border border-[#98cfa7] px-2 py-0.5 rounded-md">
                      {scheme.code}
                    </span>
                    <span className="text-xs font-bold text-[#b87009]">
                      {scheme.subsidyPct} Subsidy
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#2e1f10] leading-snug">
                    {scheme.name}
                  </h3>

                  <div className="mt-4 space-y-2 text-xs">
                    <div className="flex justify-between py-1 border-b border-[#ede3d4]">
                      <span className="text-[#63503e]">{t("govSchemeMethod")}:</span>
                      <span className="font-semibold text-[#2e1f10] text-right">{scheme.supportedMethod}</span>
                    </div>

                    <div className="flex justify-between py-1 border-b border-[#ede3d4]">
                      <span className="text-[#63503e]">{t("govSchemeEligibility")}:</span>
                      <span className="font-semibold text-[#2e1f10] text-right truncate max-w-[170px]" title={scheme.eligibility}>
                        {scheme.eligibility}
                      </span>
                    </div>

                    <div className="flex justify-between py-1 border-b border-[#ede3d4]">
                      <span className="text-[#63503e]">{t("govSchemeEligibleFarmers")}:</span>
                      <span className="font-bold text-[#1b5e91]">{scheme.eligibleFarmersCount} Farmers</span>
                    </div>

                    <div className="flex justify-between py-1">
                      <span className="text-[#63503e]">Active Enrolled:</span>
                      <span className="font-bold text-[#236338]">{scheme.activeEnrolled} Enrolled ({scheme.budgetAllocated})</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-[#ede3d4]">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedScheme(scheme)}
                    className="w-full border-[#2d7a46] text-[#236338] hover:bg-[#eaf5ee] font-bold text-xs"
                  >
                    View Details & Equipment Specifications
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. High-Priority Farmer List Table */}
        <section className="rounded-2xl border-2 border-[#d8c8af] bg-white p-6 shadow-sm">
          
          {/* Table Header & Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#ede3d4]">
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#b3261e]" />
                <h2 className="text-xl sm:text-2xl font-bold text-[#2e1f10]">
                  {t("govTableTitle")}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#63503e] mt-0.5">
                {t("govTableSubtitle")}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                onClick={handleExportCsv}
                variant="outline"
                size="sm"
                className="border-[#2d7a46] text-[#236338] hover:bg-[#eaf5ee] font-bold text-xs"
              >
                <FileSpreadsheet className="h-3.5 w-3.5 mr-1" />
                {t("btnExportCsv")}
              </Button>
            </div>
          </div>

          {/* Search and Multi-Filters */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="relative sm:col-span-2">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#63503e]" />
              <input
                type="text"
                placeholder={t("searchPlaceholder")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-[#d8c8af] bg-[#fcfaf6] py-2 pl-9 pr-4 text-xs font-semibold text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none"
              />
            </div>

            <select
              value={tableDistrictFilter}
              onChange={(e) => setTableDistrictFilter(e.target.value)}
              className="rounded-lg border border-[#d8c8af] bg-[#fcfaf6] px-3 py-2 text-xs font-bold text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none"
            >
              <option value="all">{t("filterDistrict")}</option>
              <option value="Kurukshetra">Kurukshetra</option>
              <option value="Karnal">Karnal</option>
              <option value="Sirsa">Sirsa</option>
              <option value="Hisar">Hisar</option>
              <option value="Ludhiana">Ludhiana</option>
            </select>

            <select
              value={tableRiskFilter}
              onChange={(e) => setTableRiskFilter(e.target.value)}
              className="rounded-lg border border-[#d8c8af] bg-[#fcfaf6] px-3 py-2 text-xs font-bold text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none"
            >
              <option value="all">{t("filterRisk")}</option>
              <option value="critical">🔴 Critical</option>
              <option value="watch">🟡 Watch</option>
              <option value="good">🟢 Good</option>
            </select>

            <select
              value={tablePriorityFilter}
              onChange={(e) => setTablePriorityFilter(e.target.value)}
              className="rounded-lg border border-[#d8c8af] bg-[#fcfaf6] px-3 py-2 text-xs font-bold text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none"
            >
              <option value="all">{t("filterPriority")}</option>
              <option value="high">🔥 High Priority (&gt;75)</option>
              <option value="medium">⚡ Medium Priority (50-75)</option>
              <option value="low">🌱 Low Priority (&lt;50)</option>
            </select>
          </div>

          {/* Table */}
          <div className="mt-6 overflow-x-auto rounded-xl border border-[#d8c8af]">
            <table className="w-full text-left text-xs text-[#2e1f10]">
              <thead className="bg-[#ede3d4] uppercase text-[11px] font-bold text-[#63503e] border-b border-[#d8c8af]">
                <tr>
                  <th className="px-4 py-3">{t("govColFarmId")}</th>
                  <th className="px-4 py-3">{t("govColFarmerName")}</th>
                  <th className="px-4 py-3">{t("govColDistrict")}</th>
                  <th className="px-4 py-3">{t("govColRisk")}</th>
                  <th
                    className="px-4 py-3 cursor-pointer hover:text-[#2e1f10] select-none"
                    onClick={() => setSortOrder(sortOrder === "desc" ? "asc" : "desc")}
                  >
                    <div className="flex items-center gap-1">
                      <span>{t("govColScore")}</span>
                      <ArrowUpDown className="h-3.5 w-3.5 text-[#2d7a46]" />
                    </div>
                  </th>
                  <th className="px-4 py-3">{t("govColRecommendation")}</th>
                  <th className="px-4 py-3">{t("govColScheme")}</th>
                  <th className="px-4 py-3">{t("govColPriority")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ede3d4] bg-white font-medium">
                {paginatedFarmers.length > 0 ? (
                  paginatedFarmers.map((f) => {
                    const priorityTier =
                      f.sustainabilityScore > 75
                        ? "high"
                        : f.sustainabilityScore >= 51
                        ? "medium"
                        : "low";

                    return (
                      <tr
                        key={f.id}
                        className={`hover:bg-[#fcfaf6] transition-colors ${
                          priorityTier === "high" ? "bg-[#fdf0ef]/20" : ""
                        }`}
                      >
                        <td className="px-4 py-3.5 font-bold font-mono text-[#1b5e91]">
                          {f.id}
                        </td>
                        <td className="px-4 py-3.5 font-bold text-[#2e1f10]">
                          {f.name}
                          <div className="text-[11px] font-normal text-[#63503e]">
                            {f.crop} ({f.landArea} Acres)
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="font-semibold">{f.village}</span>, {f.district}
                        </td>
                        <td className="px-4 py-3.5">
                          <StatusBadge status={f.groundwaterRisk} size="sm" />
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-black text-[#2e1f10]">
                              {f.sustainabilityScore}
                            </span>
                            <div className="w-16 h-2 bg-[#f3ede2] rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  f.sustainabilityScore > 75
                                    ? "bg-[#b3261e]"
                                    : f.sustainabilityScore >= 51
                                    ? "bg-[#b87009]"
                                    : "bg-[#2d7a46]"
                                }`}
                                style={{ width: `${f.sustainabilityScore}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 font-medium text-[#236338] max-w-[220px]">
                          {f.recommendedIrrigation}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="inline-flex rounded-md bg-[#eaf5ee] border border-[#98cfa7] px-2 py-0.5 text-[11px] font-bold text-[#236338]">
                            {f.scheme}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <StatusBadge status={priorityTier} type="priority" size="sm" />
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="8" className="px-4 py-8 text-center text-sm text-[#63503e]">
                      No farmers matched the selected filter criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#63503e]">
            <div>
              Showing{" "}
              <span className="font-bold text-[#2e1f10]">
                {filteredFarmers.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}
              </span>{" "}
              to{" "}
              <span className="font-bold text-[#2e1f10]">
                {Math.min(currentPage * itemsPerPage, filteredFarmers.length)}
              </span>{" "}
              of <span className="font-bold text-[#2e1f10]">{filteredFarmers.length}</span> farmers
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="border-[#d8c8af] text-xs"
              >
                Previous
              </Button>
              <span className="font-bold text-[#2e1f10]">
                {currentPage} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="border-[#d8c8af] text-xs"
              >
                Next
              </Button>
            </div>
          </div>

        </section>

      </main>

      {/* Scheme Details Modal */}
      {selectedScheme && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-xl rounded-2xl border-2 border-[#d8c8af] bg-[#fcfaf6] p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#ede3d4]">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-[#eaf5ee] border border-[#98cfa7] px-2.5 py-1 text-xs font-bold text-[#236338]">
                  {selectedScheme.code}
                </span>
                <h3 className="text-lg font-bold text-[#2e1f10]">{selectedScheme.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedScheme(null)}
                className="rounded-full p-1.5 text-[#63503e] hover:bg-[#ede3d4]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <p className="text-[#63503e] leading-relaxed">{selectedScheme.description}</p>

              <div className="rounded-xl border border-[#d8c8af] bg-white p-3 space-y-2">
                <div className="flex justify-between">
                  <span className="font-bold text-[#63503e]">Subsidy / Assistance:</span>
                  <span className="font-bold text-[#236338]">{selectedScheme.subsidyText}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-[#63503e]">Eligible Region:</span>
                  <span className="font-semibold text-[#2e1f10]">{selectedScheme.region}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-[#63503e]">Eligible Farmers:</span>
                  <span className="font-bold text-[#1b5e91]">{selectedScheme.eligibleFarmersCount} Farmers in Dark Zones</span>
                </div>
              </div>

              <div>
                <span className="font-bold text-[#2e1f10] block mb-1.5">Approved Equipment List:</span>
                <div className="grid grid-cols-2 gap-2">
                  {selectedScheme.equipmentList.map((eq, i) => (
                    <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-[#f3ede2] border border-[#d8c8af]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2d7a46] shrink-0" />
                      <span className="font-medium text-[#2e1f10]">{eq}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#ede3d4] flex justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedScheme(null)}
                className="border-[#d8c8af]"
              >
                {t("btnClose")}
              </Button>
              <Button
                size="sm"
                onClick={() => {
                  alert(`Intervention allocation batch initiated for ${selectedScheme.name}. Dispatched to field block officers.`);
                  setSelectedScheme(null);
                }}
                className="bg-[#2d7a46] hover:bg-[#236338] text-white font-bold"
              >
                Allocate Interventions to Stressed Blocks
              </Button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

