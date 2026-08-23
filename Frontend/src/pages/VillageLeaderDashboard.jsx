import React, { useState, useMemo } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useAuthRole } from "../context/AuthRoleContext";
import { StatusBadge } from "../components/common/StatusBadge";
import { WorkflowBanner } from "../components/common/WorkflowBanner";
import { AreaLookupPanel } from "../components/farmer/AreaLookupPanel";
import {
  INITIAL_FARMERS_DATA,
  ADVISORY_RULES,
  GOVERNMENT_SCHEMES,
  VILLAGE_PERFORMANCE_METRICS,
  VILLAGES_GIS_DATA
} from "../lib/platformData";
import {
  Search,
  Download,
  Plus,
  X,
  Check,
  ArrowRight
} from "lucide-react";

export function VillageLeaderDashboard() {
  const {
    t,
    translateFarmer,
    translateVillage,
    translateDistrict,
    translateLand,
    translateScheme,
    translateCrop,
    translateIrrigation,
    translateRisk,
    translateStatus,
    translateSeason
  } = useLanguage();
  const { currentUser } = useAuthRole();

  // Village hydrogeological context
  const villageData = VILLAGES_GIS_DATA[0]; // Kirmach Village, Kurukshetra
  const perfMetrics = VILLAGE_PERFORMANCE_METRICS.kirmach;

  // Local state for farmer records
  const [farmers, setFarmers] = useState(INITIAL_FARMERS_DATA);

  // Active view tab: 'overview' | 'farmers' | 'groundwater' | 'irrigation' | 'schemes'
  const [activeTab, setActiveTab] = useState("overview");

  // Table filters & search (for Farmers page)
  const [searchTerm, setSearchTerm] = useState("");
  const [cropFilter, setCropFilter] = useState("all");
  const [riskFilter, setRiskFilter] = useState("all");
  const [adoptionFilter, setAdoptionFilter] = useState("all");

  // Progressive Disclosure: Inspected Items
  const [selectedWard, setSelectedWard] = useState(null);
  const [inspectedFarmer, setInspectedFarmer] = useState(null);

  // Add / Update Seasonal Record Modal State
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newFarmerName, setNewFarmerName] = useState("");
  const [newCrop, setNewCrop] = useState("Rice (Paddy)");
  const [newLandArea, setNewLandArea] = useState(3.5);
  const [newSeason, setNewSeason] = useState("Kharif 2026");
  const [newCurrentIrrig, setNewCurrentIrrig] = useState("Flood Irrigation");
  const [newBorewellDepth, setNewBorewellDepth] = useState(38);
  const [addNotification, setAddNotification] = useState(false);

  // Ward monitoring data for Kirmach GP
  const wardData = [
    {
      id: "ward-2",
      name: "Ward 2 — Central Fields & Mandi",
      depth: 42,
      depthStr: "42 m",
      trend: "-1.8 m/yr",
      trendDir: "down",
      risk: "critical",
      borewells: 48,
      action: "Mandate drip lines; ban daytime flood pumping",
      aquifer: "Alluvial Deep Silt Layer (Over-Exploited)",
      notes: "Severe cone of depression caused by summer paddy tube-wells. Piezometer indicates continuous depletion since 2022.",
      paddyArea: 210,
      rechargeLink: "No direct canal link; reliant on rainfall & check dam"
    },
    {
      id: "ward-3",
      name: "Ward 3 — West Tubewell Cluster",
      depth: 39,
      depthStr: "39 m",
      trend: "-1.6 m/yr",
      trendDir: "down",
      risk: "critical",
      borewells: 35,
      action: "Deploy laser land leveling & micro-sprinklers",
      aquifer: "Semi-Confined Sandy Loam Aquifer",
      notes: "High tube-well density across cotton and wheat tracts. Laser land leveling and DSR seeding recommended under SMAM.",
      paddyArea: 145,
      rechargeLink: "Distance to recharge pond: 1.2 km"
    },
    {
      id: "ward-1",
      name: "Ward 1 — East Canal Feeder Zone",
      depth: 34,
      depthStr: "34 m",
      trend: "+0.2 m/yr",
      trendDir: "up",
      risk: "watch",
      borewells: 24,
      action: "Monitor canal seepage recharge; enforce rotational sluice",
      aquifer: "Canal Seepage Unconfined Layer",
      notes: "Beneficiary of seasonal seepage from Kirmach canal minor. Moderate water table depth; monitor during non-flow periods.",
      paddyArea: 90,
      rechargeLink: "Directly adjacent to Kirmach Canal Minor"
    }
  ];

  // Filtered farmers computation
  const filteredFarmers = useMemo(() => {
    return farmers.filter((f) => {
      const matchSearch =
        f.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.village.toLowerCase().includes(searchTerm.toLowerCase());

      const matchCrop = cropFilter === "all" || f.crop.toLowerCase().includes(cropFilter.toLowerCase());
      const matchRisk = riskFilter === "all" || f.groundwaterRisk === riskFilter;
      const matchAdoption = adoptionFilter === "all" || f.adoptionStatus === adoptionFilter;

      return matchSearch && matchCrop && matchRisk && matchAdoption;
    });
  }, [farmers, searchTerm, cropFilter, riskFilter, adoptionFilter]);

  // Operational attention quick actions from Overview
  const handleAttentionAction = (actionKey) => {
    if (actionKey === "ward_critical") {
      setSelectedWard(wardData[0]);
    } else if (actionKey === "critical_flood") {
      setRiskFilter("critical");
      setCropFilter("all");
      setAdoptionFilter("all");
      setSearchTerm("");
      setActiveTab("farmers");
    } else if (actionKey === "pending_subsidies") {
      setActiveTab("schemes");
    } else if (actionKey === "pending_audits") {
      setRiskFilter("all");
      setCropFilter("all");
      setAdoptionFilter("pending");
      setSearchTerm("");
      setActiveTab("farmers");
    }
  };

  const resetAllFilters = () => {
    setSearchTerm("");
    setCropFilter("all");
    setRiskFilter("all");
    setAdoptionFilter("all");
  };

  // Quick filter chips for Farmers page
  const applyQuickFilter = (type) => {
    if (type === "all") {
      resetAllFilters();
    } else if (type === "critical") {
      setRiskFilter("critical");
      setCropFilter("all");
      setAdoptionFilter("all");
      setSearchTerm("");
    } else if (type === "pending") {
      setRiskFilter("all");
      setCropFilter("all");
      setAdoptionFilter("pending");
      setSearchTerm("");
    } else if (type === "adopted") {
      setRiskFilter("all");
      setCropFilter("all");
      setAdoptionFilter("yes");
      setSearchTerm("");
    }
  };

  // Export Farmer MIS Data as CSV
  const handleExportMIS = () => {
    const headers = [
      t("colFarmId"),
      t("colFarmerName"),
      "Village",
      "District",
      t("inputCrop"),
      t("inputLandArea"),
      t("inputSeason"),
      t("inputCurrentIrrigation"),
      t("colGroundwaterRisk"),
      t("colRecommendedIrrigation"),
      t("colMappedScheme"),
      t("drawerSubsidyAmount"),
      t("colAuditorStatus"),
      "Verified By",
      "Audit Date"
    ];

    const rows = filteredFarmers.map((f) => [
      f.id,
      `"${f.name}"`,
      f.village,
      f.district,
      `"${f.crop}"`,
      f.landArea,
      f.season,
      `"${f.currentIrrigation}"`,
      f.groundwaterRisk,
      `"${f.recommendedIrrigation}"`,
      `"${f.scheme}"`,
      `"${f.subsidyAmount}"`,
      f.adoptionStatus,
      `"${f.verifiedBy}"`,
      `"${f.auditDate}"`
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `JalSaarthi_GramPanchayat_Kirmach_Farmers_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Handle Add New Farmer Record
  const handleAddNewFarmerSubmit = (e) => {
    e.preventDefault();
    const newId = `FARM-${1030 + farmers.length}`;

    // Auto-calculate recommendation & scheme based on advisory rules
    const calculatedRisk = newBorewellDepth > 35 ? "critical" : newBorewellDepth > 20 ? "watch" : "good";
    const recommended =
      newCrop.includes("Rice") || newCrop.includes("Paddy")
        ? "Drip Irrigation & Laser Leveling"
        : newCrop.includes("Cotton")
          ? "Micro-Drip with Fertigation"
          : "Portable Sprinkler Set";

    const mappedScheme =
      newCrop.includes("Rice") || newCrop.includes("Cotton")
        ? "PMKSY-PDMC Micro-Irrigation"
        : "SMAM Machinery Subsidy";

    const newFarmerObj = {
      id: newId,
      name: newFarmerName || "Ram Kishan",
      village: "Kirmach",
      district: "Kurukshetra",
      crop: newCrop,
      landArea: parseFloat(newLandArea) || 2.0,
      season: newSeason,
      currentIrrigation: newCurrentIrrig,
      groundwaterRisk: calculatedRisk,
      recommendedIrrigation: recommended,
      scheme: mappedScheme,
      subsidyAmount: "70% (₹42,000 / ha)",
      adoptionStatus: "pending",
      verifiedBy: "Er. Rajesh Verma",
      auditDate: "Scheduled",
      auditorNotes: "Newly registered seasonal record. On-site verification queued.",
      historicalLogs: [
        {
          season: newSeason,
          crop: newCrop,
          method: newCurrentIrrig,
          audit: "Pending Visit"
        }
      ]
    };

    setFarmers([newFarmerObj, ...farmers]);
    setAddModalOpen(false);
    setNewFarmerName("");
    setAddNotification(true);
    setTimeout(() => setAddNotification(false), 4500);
  };

  return (
    <div className="min-h-screen bg-[#F0F7FF] text-[#0C4A6E] pb-16 text-left font-sans text-xs">
      
      {/* Top Header Bar */}
      <header className="border-b border-[#0369A1] bg-[#0284C7] text-white sticky top-0 z-30 shadow-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 gap-4">
            
            <nav className="flex items-center gap-1 sm:gap-3">
              <button
                type="button"
                onClick={() => setActiveTab("overview")}
                className={`py-2 px-2.5 text-xs sm:text-sm font-semibold transition-colors border-b-2 cursor-pointer ${
                  activeTab === "overview"
                    ? "border-white text-white font-bold"
                    : "border-transparent text-[#E0F2FE] hover:text-white"
                }`}
              >
                {t("tabOverview")}
              </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("farmers")}
                  className={`flex items-center gap-1.5 py-2 px-2.5 text-xs sm:text-sm font-semibold transition-colors border-b-2 cursor-pointer ${
                    activeTab === "farmers"
                      ? "border-white text-white font-bold"
                      : "border-transparent text-[#E0F2FE] hover:text-white"
                  }`}
                >
                  <span>{t("tabFarmers")}</span>
                  <span className={`text-[10px] font-medium px-1.5 py-0.2 rounded-full transition-colors ${
                    activeTab === "farmers" ? "bg-white/20 text-white font-bold" : "bg-white/10 text-[#E0F2FE]"
                  }`}>
                    {farmers.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("groundwater")}
                  className={`flex items-center gap-1.5 py-2 px-2.5 text-xs sm:text-sm font-semibold transition-colors border-b-2 cursor-pointer ${
                    activeTab === "groundwater"
                      ? "border-white text-white font-bold"
                      : "border-transparent text-[#E0F2FE] hover:text-white"
                  }`}
                >
                  <span>{t("tabGroundwater")}</span>
                  <span className={`text-[10px] font-medium px-1.5 py-0.2 rounded-full transition-colors ${
                    activeTab === "groundwater" ? "bg-white/20 text-white font-bold" : "bg-white/10 text-[#E0F2FE]"
                  }`}>
                    3 Wards
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("irrigation")}
                  className={`flex items-center gap-1.5 py-2 px-2.5 text-xs sm:text-sm font-semibold transition-colors border-b-2 cursor-pointer ${
                    activeTab === "irrigation"
                      ? "border-white text-white font-bold"
                      : "border-transparent text-[#E0F2FE] hover:text-white"
                  }`}
                >
                  <span>{t("tabIrrigation")}</span>
                  <span className={`text-[10px] font-medium px-1.5 py-0.2 rounded-full transition-colors ${
                    activeTab === "irrigation" ? "bg-white/20 text-white font-bold" : "bg-white/10 text-[#E0F2FE]"
                  }`}>
                    {ADVISORY_RULES.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("schemes")}
                  className={`flex items-center gap-1.5 py-2 px-2.5 text-xs sm:text-sm font-semibold transition-colors border-b-2 cursor-pointer ${
                    activeTab === "schemes"
                      ? "border-white text-white font-bold"
                      : "border-transparent text-[#E0F2FE] hover:text-white"
                  }`}
                >
                  <span>{t("tabSchemes")}</span>
                  <span className={`text-[10px] font-medium px-1.5 py-0.2 rounded-full transition-colors ${
                    activeTab === "schemes" ? "bg-white/20 text-white font-bold" : "bg-white/10 text-[#E0F2FE]"
                  }`}>
                    {GOVERNMENT_SCHEMES.length}
                  </span>
                </button>
              </nav>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleExportMIS}
                  className="h-8 px-3 border border-white/20 bg-white/10 text-xs font-semibold text-white hover:bg-white/20 rounded-lg transition-colors cursor-pointer"
                >
                  <span className="hidden sm:inline">{t("btnExportCsv")}</span>
                  <span className="sm:hidden">CSV</span>
                </button>

                <button
                  type="button"
                  onClick={() => setAddModalOpen(true)}
                  className="h-8 px-3 bg-white text-[#0284C7] hover:bg-[#E0F2FE] text-xs font-semibold rounded-lg transition-colors cursor-pointer shadow-2xs"
                >
                  <span>+ {t("btnAddFarmer")}</span>
                </button>
              </div>

            </div>
          </div>
        </header>

      {/* Success Notification Toast */}
      {addNotification && (
        <div className="fixed bottom-6 right-6 z-50 border border-[#7DD3FC] bg-[#E0F2FE] p-3.5 text-[#0284C7] text-xs flex items-center gap-3 shadow-xl rounded-xl">
          <Check className="h-4 w-4 shrink-0 text-[#0284C7]" />
          <div>
            <div className="font-bold">{t("alertFarmerAddedTitle")}</div>
            <div className="text-[11px] text-[#0369A1]">{t("alertFarmerAddedDesc")}</div>
          </div>
          <button
            type="button"
            onClick={() => setAddNotification(false)}
            className="text-[#334155] hover:text-[#0C4A6E] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">

        {/* ========================================================================= */}
        {/* TAB 1: OVERVIEW — High-Signal Triage */}
        {/* ========================================================================= */}
        {activeTab === "overview" && (
          <div className="space-y-8">

            {/* 1. REQUIRES ATTENTION — Top 4 Priority Actions */}
            <section className="border-b border-[#e5e0d8] pb-7">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#1c1917]">
                  {t("urgentAttentionTitle")}
                </h2>
                <span className="text-[11px] text-[#6e6255]">
                  4 priority actions
                </span>
              </div>

              <div className="divide-y divide-[#f0ece5] text-xs">
                {/* Row 1: Ward 2 Critical */}
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#faf8f5] px-2.5 -mx-2.5 transition-colors rounded-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-1 h-5 rounded-full bg-[#b3261e] shrink-0" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#b3261e] shrink-0">2 Wards</span>
                      <span className="text-[#6e6255]">—</span>
                      <span className="text-[#1c1917] font-medium">{t("urgentWard2Title")}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAttentionAction("ward_critical")}
                    className="action-link cursor-pointer"
                  >
                    <span>{t("btnInspectWard")}</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                {/* Row 2: Flood Irrigation on Paddy */}
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#faf8f5] px-2.5 -mx-2.5 transition-colors rounded-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-1 h-5 rounded-full bg-[#b3261e] shrink-0" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#b3261e] shrink-0">18 Farms</span>
                      <span className="text-[#6e6255]">—</span>
                      <span className="text-[#1c1917] font-medium">{t("urgentFloodTitle")}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAttentionAction("critical_flood")}
                    className="action-link cursor-pointer"
                  >
                    <span>{t("btnFilterCritical")}</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                {/* Row 3: Pending Subsidies */}
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#faf8f5] px-2.5 -mx-2.5 transition-colors rounded-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-1 h-5 rounded-full bg-[#b87009] shrink-0" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#b87009] shrink-0">6 Pending</span>
                      <span className="text-[#6e6255]">—</span>
                      <span className="text-[#1c1917] font-medium">{t("urgentSubsidiesTitle")}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAttentionAction("pending_subsidies")}
                    className="action-link cursor-pointer"
                  >
                    <span>{t("btnViewSchemes")}</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                {/* Row 4: Pending Audits */}
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#faf8f5] px-2.5 -mx-2.5 transition-colors rounded-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-1 h-5 rounded-full bg-[#1b5e91] shrink-0" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#1b5e91] shrink-0">3 Audits</span>
                      <span className="text-[#6e6255]">—</span>
                      <span className="text-[#1c1917] font-medium">{t("urgentAuditsTitle")}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAttentionAction("pending_audits")}
                    className="action-link cursor-pointer"
                  >
                    <span>{t("btnOpenAudits")}</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </section>

            {/* 2. THIS SEASON — Summary Strip */}
            <section className="border-b border-[#DDE5DF] pb-7">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5F6D63] mb-3">
                {t("villageCardScore")} & {t("inputSeason")}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-0 lg:divide-x lg:divide-[#DDE5DF] py-1">
                <div className="lg:pr-4">
                  <div className="text-xs text-[#5F6D63]">{t("villageCardAdopting")}</div>
                  <div className="text-lg font-bold text-[#17231B] mt-0.5">
                    98 / 142 <span className="text-xs font-normal text-[#5F6D63]">(69.0%)</span>
                  </div>
                </div>

                <div className="lg:px-4">
                  <div className="text-xs text-[#5F6D63]">{t("villageCardAudited")}</div>
                  <div className="text-lg font-bold text-[#17231B] mt-0.5">
                    84 <span className="text-xs font-normal text-[#5F6D63]">{t("statusAdopted")}</span>
                  </div>
                </div>

                <div className="lg:px-4">
                  <div className="text-xs text-[#5F6D63]">{t("villageCardCompliance")}</div>
                  <div className="text-lg font-bold text-[#17231B] mt-0.5">
                    85.7% <span className="text-xs font-normal text-[#5F6D63]">active</span>
                  </div>
                </div>

                <div className="lg:px-4">
                  <div className="text-xs text-[#5F6D63]">{t("villageCardWaterSaved")}</div>
                  <div className="text-lg font-bold text-[#185C37] mt-0.5">
                    18.4 <span className="text-xs font-normal text-[#5F6D63]">Lakh Liters</span>
                  </div>
                </div>

                <div className="lg:pl-4">
                  <div className="text-xs text-[#5F6D63]">{t("villageCardScore")}</div>
                  <div className="text-lg font-bold text-[#185C37] mt-0.5">
                    78 / 100 <span className="text-xs font-normal text-[#185C37]">(Grade A-)</span>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. WARD-LEVEL AQUIFER STATUS */}
            <section className="border-b border-[#DDE5DF] pb-7">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#17231B]">
                    {t("wardTableTitle")}
                  </h2>
                  <p className="text-[11px] text-[#5F6D63]">
                    {t("wardTableSubtitle")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("groundwater")}
                  className="action-link cursor-pointer"
                >
                  <span>{t("tabGroundwater")}</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>

              <div className="overflow-x-auto border border-[#DDE5DF] rounded-xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F8FAF7] border-b border-[#DDE5DF] text-[11px] font-semibold text-[#5F6D63]">
                    <tr>
                      <th className="px-4 py-2.5">{t("wardColName")}</th>
                      <th className="px-4 py-2.5">{t("wardColDepth")}</th>
                      <th className="px-4 py-2.5">{t("wardColTrend")}</th>
                      <th className="px-4 py-2.5">{t("wardColRisk")}</th>
                      <th className="px-4 py-2.5 text-right">{t("wardColDetails")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAF3ED] bg-white">
                    {wardData.map((ward) => (
                      <tr
                        key={ward.id}
                        onClick={() => setSelectedWard(ward)}
                        className={`hover:bg-[#F8FAF7] transition-colors cursor-pointer ${
                          selectedWard?.id === ward.id ? "bg-[#EAF3ED]/60" : ""
                        }`}
                      >
                        <td className="px-4 py-3 font-bold text-[#17231B]">
                          {ward.name}
                        </td>
                        <td className={`px-4 py-3 font-bold ${ward.risk === "critical" ? "text-[#DC2626]" : "text-[#B45309]"}`}>
                          {ward.depthStr}
                        </td>
                        <td className={`px-4 py-3 font-medium ${ward.trendDir === "down" ? "text-[#DC2626]" : "text-[#185C37]"}`}>
                          {ward.trendDir === "down" ? "↓" : "↑"} {ward.trend}
                        </td>
                        <td className="px-4 py-3">
                          {ward.risk === "critical" ? (
                            <span className="font-bold text-[#DC2626]">● {translateRisk("critical")}</span>
                          ) : (
                            <span className="font-bold text-[#B45309]">● {translateRisk("watch")}</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedWard(ward);
                            }}
                            className="action-link-sm cursor-pointer"
                          >
                            <span>{t("btnInspectWard")}</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Progressive Disclosure: Inline Ward Inspection Panel */}
              {selectedWard && (
                <div className="mt-3.5 p-4 bg-[#faf8f5] border border-[#d5cebf] text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-[#e5e0d8] mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#1c1917] text-sm">
                        {selectedWard.name} — {t("drawerTitle")}
                      </span>
                      {selectedWard.risk === "critical" ? (
                        <span className="text-[11px] font-bold text-[#b3261e]">● {translateRisk("critical")}</span>
                      ) : (
                        <span className="text-[11px] font-bold text-[#b87009]">● {translateRisk("watch")}</span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedWard(null)}
                      className="text-xs font-semibold text-[#6e6255] hover:text-[#1c1917] cursor-pointer"
                    >
                      {t("btnClose")} [✕]
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                    <div>
                      <span className="text-[#6e6255] block text-[11px]">{t("wardColBorewells")}:</span>
                      <strong className="text-[#1c1917]">{selectedWard.borewells} Tube-wells</strong>
                    </div>
                    <div>
                      <span className="text-[#6e6255] block text-[11px]">{t("drawerSoilType")}:</span>
                      <strong className="text-[#1c1917]">{selectedWard.aquifer}</strong>
                    </div>
                    <div>
                      <span className="text-[#6e6255] block text-[11px]">{t("cropPaddy")} {t("colLandArea")}:</span>
                      <strong className="text-[#1c1917]">{translateLand(selectedWard.paddyArea)}</strong>
                    </div>
                    <div>
                      <span className="text-[#6e6255] block text-[11px]">{t("villageGisRechargeLabel")}:</span>
                      <strong className="text-[#1c1917]">{selectedWard.rechargeLink}</strong>
                    </div>
                  </div>

                  <div className="mt-2.5 text-[11px] text-[#574d42] leading-relaxed">
                    <strong>{t("auditModalAuditorNotes")}:</strong> {selectedWard.notes}
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-[#e5e0d8] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="text-[11px] text-[#6e6255]">
                      {t("wardColAction")}: <strong className="text-[#1c1917]">{selectedWard.action}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setRiskFilter(selectedWard.risk);
                        setCropFilter("all");
                        setAdoptionFilter("all");
                        setSearchTerm("");
                        setActiveTab("farmers");
                      }}
                      className="action-link cursor-pointer"
                    >
                      <span>{t("btnFilterCritical")}</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              )}
            </section>

          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: FARMERS — Full Farmer Records & Database */}
        {/* ========================================================================= */}
        {activeTab === "farmers" && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#e5e0d8]">
              <div>
                <h2 className="text-base font-bold text-[#1c1917]">
                  {t("farmerDbHeading")}
                </h2>
                <p className="text-xs text-[#6e6255] mt-0.5">
                  {t("farmerDbSubheading")}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportMIS}
                  className="h-8 px-3 border border-[#d5cebf] bg-white text-xs font-semibold text-[#1c1917] hover:bg-[#faf8f5] flex items-center gap-1.5 rounded-sm transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5 text-[#6e6255]" />
                  <span>{t("btnExportCsv")}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAddModalOpen(true)}
                  className="h-8 px-3 bg-[#236338] hover:bg-[#1a4a2b] text-white text-xs font-semibold flex items-center gap-1.5 rounded-sm transition-colors cursor-pointer shadow-2xs"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{t("btnAddFarmer")}</span>
                </button>
              </div>
            </div>

            {/* Quick Filter Chips */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#6e6255] font-semibold text-[11px]">Filters:</span>
              <button
                type="button"
                onClick={() => applyQuickFilter("all")}
                className={`px-2.5 py-1 rounded-sm border text-[11px] font-semibold transition-colors cursor-pointer ${
                  cropFilter === "all" && riskFilter === "all" && adoptionFilter === "all" && !searchTerm
                    ? "bg-[#236338] text-white border-[#236338]"
                    : "bg-white text-[#574d42] border-[#d5cebf] hover:bg-[#faf8f5]"
                }`}
              >
                {t("filterCrop")} ({farmers.length})
              </button>
              <button
                type="button"
                onClick={() => applyQuickFilter("critical")}
                className={`px-2.5 py-1 rounded-sm border text-[11px] font-semibold transition-colors cursor-pointer ${
                  riskFilter === "critical"
                    ? "bg-[#b3261e] text-white border-[#b3261e]"
                    : "bg-white text-[#b3261e] border-[#f3a5a0] hover:bg-[#fdf0ef]"
                }`}
              >
                ● {translateRisk("critical")}
              </button>
              <button
                type="button"
                onClick={() => applyQuickFilter("pending")}
                className={`px-2.5 py-1 rounded-sm border text-[11px] font-semibold transition-colors cursor-pointer ${
                  adoptionFilter === "pending"
                    ? "bg-[#1b5e91] text-white border-[#1b5e91]"
                    : "bg-white text-[#1b5e91] border-[#91c4e6] hover:bg-[#e9f2f8]"
                }`}
              >
                ◷ {translateStatus("pending")}
              </button>
              <button
                type="button"
                onClick={() => applyQuickFilter("adopted")}
                className={`px-2.5 py-1 rounded-sm border text-[11px] font-semibold transition-colors cursor-pointer ${
                  adoptionFilter === "yes"
                    ? "bg-[#236338] text-white border-[#236338]"
                    : "bg-white text-[#236338] border-[#98cfa7] hover:bg-[#eaf5ee]"
                }`}
              >
                ✓ {translateStatus("adopted")}
              </button>
            </div>

            {/* Filter Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs">
              <div className="sm:col-span-5 relative">
                <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#6e6255]" />
                <input
                  type="text"
                  placeholder={t("searchPlaceholder")}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full border border-[#d5cebf] bg-white py-2 pl-8 pr-2 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <select
                  value={cropFilter}
                  onChange={(e) => setCropFilter(e.target.value)}
                  className="w-full border border-[#d5cebf] bg-white px-2 py-2 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                >
                  <option value="all">{t("filterCrop")}</option>
                  <option value="Rice">{t("cropPaddy")}</option>
                  <option value="Wheat">{t("cropWheat")}</option>
                  <option value="Cotton">{t("cropCotton")}</option>
                  <option value="Mustard">{t("cropMustard")}</option>
                  <option value="Vegetables">{t("cropVegetables")}</option>
                  <option value="Sugarcane">{t("cropSugarcane")}</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <select
                  value={riskFilter}
                  onChange={(e) => setRiskFilter(e.target.value)}
                  className="w-full border border-[#d5cebf] bg-white px-2 py-2 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                >
                  <option value="all">{t("filterRisk")}</option>
                  <option value="critical">{translateRisk("critical")}</option>
                  <option value="watch">{translateRisk("watch")}</option>
                  <option value="good">{translateRisk("good")}</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <select
                  value={adoptionFilter}
                  onChange={(e) => setAdoptionFilter(e.target.value)}
                  className="w-full border border-[#d5cebf] bg-white px-2 py-2 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                >
                  <option value="all">{t("filterAdoption")}</option>
                  <option value="yes">{translateStatus("adopted")}</option>
                  <option value="partial">{translateStatus("partial")}</option>
                  <option value="no">{translateStatus("not_adopted")}</option>
                  <option value="pending">{translateStatus("pending")}</option>
                </select>
              </div>

              <div className="sm:col-span-1">
                {(searchTerm || cropFilter !== "all" || riskFilter !== "all" || adoptionFilter !== "all") && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="w-full h-full border border-[#d5cebf] bg-white py-2 text-[11px] font-bold text-[#b3261e] hover:bg-[#fdf0ef] transition-colors cursor-pointer"
                  >
                    {t("btnReset")}
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-[#6e6255]">
              <span>
                {t("showingFarmersCount", { count: filteredFarmers.length, total: farmers.length })}
              </span>
              {(searchTerm || cropFilter !== "all" || riskFilter !== "all" || adoptionFilter !== "all") && (
                <button type="button" onClick={resetAllFilters} className="action-link-sm cursor-pointer">
                  <span>{t("btnReset")}</span>
                </button>
              )}
            </div>

            {/* High Density Farmer Database Table */}
            <div className="overflow-x-auto border border-[#e5e0d8]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#faf8f5] border-b border-[#e5e0d8] text-[11px] font-bold text-[#574d42]">
                  <tr>
                    <th className="px-3 py-2.5">{t("colFarmId")}</th>
                    <th className="px-3 py-2.5">{t("colFarmerName")}</th>
                    <th className="px-3 py-2.5">{t("colCropSoil")}</th>
                    <th className="px-3 py-2.5">{t("colCurrentIrrigation")}</th>
                    <th className="px-3 py-2.5">{t("colGroundwaterRisk")}</th>
                    <th className="px-3 py-2.5">{t("colRecommendedIrrigation")}</th>
                    <th className="px-3 py-2.5">{t("colMappedScheme")}</th>
                    <th className="px-3 py-2.5">{t("colAuditorStatus")}</th>
                    <th className="px-3 py-2.5 text-right">{t("colActions")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0ece5] bg-white">
                  {filteredFarmers.length > 0 ? (
                    filteredFarmers.map((f) => (
                      <tr
                        key={f.id}
                        onClick={() => setInspectedFarmer(f)}
                        className="hover:bg-[#faf8f5] transition-colors cursor-pointer"
                      >
                        <td className="px-3 py-3 font-mono font-bold text-[#1b5e91]">
                          {f.id}
                        </td>
                        <td className="px-3 py-3 font-bold text-[#1c1917]">
                          {translateFarmer(f.name)}
                          <span className="block text-[10px] font-normal text-[#6e6255]">
                            {translateVillage(f.village)}, {translateDistrict(f.district)}
                          </span>
                        </td>
                        <td className="px-3 py-3">
                          <span className="font-semibold text-[#1c1917]">{translateCrop(f.crop)}</span>
                          <span className="block text-[10px] text-[#6e6255]">{translateLand(f.landArea)}</span>
                        </td>
                        <td className="px-3 py-3 text-[#574d42]">
                          {translateIrrigation(f.currentIrrigation)}
                        </td>
                        <td className="px-3 py-3">
                          {f.groundwaterRisk === "critical" ? (
                            <span className="font-bold text-[#b3261e]">● {translateRisk("critical")}</span>
                          ) : f.groundwaterRisk === "watch" ? (
                            <span className="font-bold text-[#b87009]">● {translateRisk("watch")}</span>
                          ) : (
                            <span className="font-bold text-[#236338]">● {translateRisk("good")}</span>
                          )}
                        </td>
                        <td className="px-3 py-3 font-semibold text-[#236338]">
                          {translateIrrigation(f.recommendedIrrigation)}
                        </td>
                        <td className="px-3 py-3">
                          <span className="font-medium text-[#1c1917]">{translateScheme(f.scheme)}</span>
                          <span className="block text-[10px] text-[#6e6255]">{f.subsidyAmount}</span>
                        </td>
                        <td className="px-3 py-3">
                          {f.adoptionStatus === "yes" ? (
                            <span className="font-bold text-[#236338]">✓ {translateStatus("adopted")}</span>
                          ) : f.adoptionStatus === "partial" ? (
                            <span className="font-bold text-[#b87009]">⚠ {translateStatus("partial")}</span>
                          ) : f.adoptionStatus === "no" ? (
                            <span className="font-bold text-[#b3261e]">✗ {translateStatus("not_adopted")}</span>
                          ) : (
                            <span className="text-[#6e6255] font-medium">◷ {translateStatus("pending")}</span>
                          )}
                        </td>
                        <td className="px-3 py-3 text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setInspectedFarmer(f);
                            }}
                            className="action-link-sm cursor-pointer"
                          >
                            <span>{t("btnViewDetails")}</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={9} className="px-4 py-8 text-center text-xs text-[#6e6255]">
                        No farmer records matched active filter.
                        <button
                          type="button"
                          onClick={resetAllFilters}
                          className="action-link-sm ml-2 cursor-pointer"
                        >
                          <span>{t("btnReset")}</span>
                        </button>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: GROUNDWATER — Hydrogeological Analysis */}
        {/* ========================================================================= */}
        {activeTab === "groundwater" && (
          <section className="space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e0d8]">
              <div>
                <h2 className="text-base font-bold text-[#1c1917]">
                  {t("gwTelemetryHeading")}
                </h2>
                <p className="text-xs text-[#6e6255] mt-0.5">
                  {t("gwTelemetrySubheading")}
                </p>
              </div>
            </div>

            {/* Basin Overview Metric Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-[#faf8f5] border border-[#e5e0d8] text-xs">
              <div>
                <span className="text-[#6e6255] block">{t("gwCurrentDepth")}:</span>
                <strong className="text-base font-bold text-[#b3261e]">38.4 m bgl</strong>
                <span className="text-[10px] text-[#6e6255] block">Over-Exploited Alluvial Basin</span>
              </div>
              <div>
                <span className="text-[#6e6255] block">{t("gwAnnualDrawdown")}:</span>
                <strong className="text-base font-bold text-[#b3261e]">-1.8 m / year</strong>
                <span className="text-[10px] text-[#6e6255] block">Exceeds annual recharge</span>
              </div>
              <div>
                <span className="text-[#6e6255] block">{t("gwActiveWells")}:</span>
                <strong className="text-base font-bold text-[#1c1917]">3 Units</strong>
                <span className="text-[10px] text-[#236338] block font-bold">● Continuous DWLR Sync</span>
              </div>
              <div>
                <span className="text-[#6e6255] block">{t("villageGisRechargeLabel")}:</span>
                <strong className="text-base font-bold text-[#236338]">Operational</strong>
                <span className="text-[10px] text-[#6e6255] block">Kirmach Pond Link Active</span>
              </div>
            </div>

            {/* Ward Analysis Table */}
            <div className="overflow-x-auto border border-[#e5e0d8]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#faf8f5] border-b border-[#e5e0d8] text-[11px] font-bold text-[#574d42]">
                  <tr>
                    <th className="px-3.5 py-2.5">{t("wardColName")}</th>
                    <th className="px-3 py-2.5">{t("wardColDepth")}</th>
                    <th className="px-3 py-2.5">{t("wardColTrend")}</th>
                    <th className="px-3 py-2.5">{t("wardColRisk")}</th>
                    <th className="px-3 py-2.5">{t("wardColBorewells")}</th>
                    <th className="px-3 py-2.5">{t("drawerSoilType")}</th>
                    <th className="px-3 py-2.5">{t("cropPaddy")} {t("colLandArea")}</th>
                    <th className="px-3 py-2.5">{t("wardColAction")}</th>
                    <th className="px-3 py-2.5 text-right">{t("colActions")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0ece5] bg-white">
                  {wardData.map((ward) => (
                    <tr
                      key={ward.id}
                      onClick={() => setSelectedWard(ward)}
                      className={`hover:bg-[#faf8f5] transition-colors cursor-pointer ${
                        selectedWard?.id === ward.id ? "bg-[#f5f1ea]" : ""
                      }`}
                    >
                      <td className="px-3.5 py-3 font-bold text-[#1c1917]">
                        {ward.name}
                      </td>
                      <td className={`px-3 py-3 font-bold ${ward.risk === "critical" ? "text-[#b3261e]" : "text-[#b87009]"}`}>
                        {ward.depthStr}
                      </td>
                      <td className={`px-3 py-3 font-medium ${ward.trendDir === "down" ? "text-[#b3261e]" : "text-[#236338]"}`}>
                        {ward.trendDir === "down" ? "↓" : "↑"} {ward.trend}
                      </td>
                      <td className="px-3 py-3">
                        {ward.risk === "critical" ? (
                          <span className="font-bold text-[#b3261e]">● {translateRisk("critical")}</span>
                        ) : (
                          <span className="font-bold text-[#b87009]">● {translateRisk("watch")}</span>
                        )}
                      </td>
                      <td className="px-3 py-3 text-[#6e6255]">
                        {ward.borewells}
                      </td>
                      <td className="px-3 py-3 text-[#574d42]">
                        {ward.aquifer}
                      </td>
                      <td className="px-3 py-3 font-medium text-[#1c1917]">
                        {translateLand(ward.paddyArea)}
                      </td>
                      <td className="px-3 py-3 text-[#1c1917]">
                        {ward.action}
                      </td>
                      <td className="px-3 py-3 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedWard(ward);
                          }}
                          className="action-link-sm cursor-pointer"
                        >
                          <span>{t("btnInspectWard")}</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Geological Strata Summary */}
            <div className="p-4 bg-white border border-[#e5e0d8]">
              <h3 className="font-bold text-sm text-[#1c1917] mb-1">
                {t("gwStrataHeading")}
              </h3>
              <p className="text-xs text-[#574d42] leading-relaxed">
                {t("gwStrataDesc")}
              </p>
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: IRRIGATION — Prescriptions Matrix */}
        {/* ========================================================================= */}
        {activeTab === "irrigation" && (
          <section className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e0d8]">
              <div>
                <h2 className="text-base font-bold text-[#1c1917]">
                  {t("advisoryHeading")}
                </h2>
                <p className="text-xs text-[#6e6255] mt-0.5">
                  {t("advisorySubheading")}
                </p>
              </div>
            </div>

            <div className="overflow-x-auto border border-[#e5e0d8]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#faf8f5] border-b border-[#e5e0d8] text-[11px] font-bold text-[#574d42]">
                  <tr>
                    <th className="px-3.5 py-2.5">{t("inputCrop")}</th>
                    <th className="px-3 py-2.5">{t("colGroundwaterRisk")}</th>
                    <th className="px-3 py-2.5">{t("colCurrentIrrigation")}</th>
                    <th className="px-3 py-2.5">{t("colRecommendedIrrigation")}</th>
                    <th className="px-3 py-2.5">{t("advisoryExpectedSaving")}</th>
                    <th className="px-3 py-2.5">{t("colMappedScheme")}</th>
                    <th className="px-3 py-2.5">{t("advisoryRationale")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0ece5] bg-white">
                  {ADVISORY_RULES.map((adv) => (
                    <tr key={adv.id} className="hover:bg-[#faf8f5] transition-colors">
                      <td className="px-3.5 py-3 font-bold text-[#1c1917]">{translateCrop(adv.crop)}</td>
                      <td className="px-3 py-3">
                        {adv.risk === "critical" ? (
                          <span className="font-bold text-[#b3261e]">● {translateRisk("critical")}</span>
                        ) : (
                          <span className="font-bold text-[#b87009]">● {translateRisk("watch")}</span>
                        )}
                      </td>
                      <td className="px-3 py-3 text-[#574d42]">{translateIrrigation(adv.current)}</td>
                      <td className="px-3 py-3 font-bold text-[#236338]">{translateIrrigation(adv.recommended)}</td>
                      <td className="px-3 py-3 font-bold text-[#1b5e91]">{adv.waterSaving}</td>
                      <td className="px-3 py-3 font-medium text-[#1c1917]">{adv.scheme}</td>
                      <td className="px-3 py-3 text-[#574d42] text-[11px] leading-relaxed max-w-sm">
                        {adv.reason}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* TAB 5: SCHEMES — Subsidies & Financial Assistance */}
        {/* ========================================================================= */}
        {activeTab === "schemes" && (
          <section className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e0d8]">
              <div>
                <h2 className="text-base font-bold text-[#1c1917]">
                  {t("schemesHeading")}
                </h2>
                <p className="text-xs text-[#6e6255] mt-0.5">
                  {t("schemesSubheading")}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {GOVERNMENT_SCHEMES.map((sch) => (
                <div key={sch.id} className="border border-[#e5e0d8] bg-[#faf8f5] p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between pb-1.5 border-b border-[#e5e0d8] mb-2">
                      <span className="font-bold text-[#1c1917] font-mono">{sch.code}</span>
                      <span className="font-bold text-[#236338]">{sch.subsidyPct} {t("schemeCoverage")}</span>
                    </div>

                    <h3 className="font-bold text-sm text-[#1c1917]">{sch.name}</h3>
                    <p className="text-[#574d42] text-xs mt-1 leading-relaxed">{sch.description}</p>

                    <div className="mt-3 space-y-1 text-[11px] text-[#574d42]">
                      <div><strong>{t("schemeEquipment")}:</strong> {sch.equipmentList.join(", ")}</div>
                      <div><strong>{t("schemeEligibleCrops")}:</strong> {sch.eligibility}</div>
                      <div><strong>{t("schemeCoverage")}:</strong> {sch.subsidyText}</div>
                    </div>
                  </div>

                  <div className="mt-3.5 pt-2.5 border-t border-[#e5e0d8] flex items-center justify-between">
                    <span className="text-[11px] text-[#6e6255]">State Budget: {sch.budgetAllocated}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab("farmers");
                        setSearchTerm("");
                        setCropFilter("all");
                        setRiskFilter("all");
                        setAdoptionFilter("all");
                      }}
                      className="action-link cursor-pointer"
                    >
                      <span>{t("btnViewSchemes")}</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

      </main>

      {/* ========================================================================= */}
      {/* PROGRESSIVE DISCLOSURE MODAL: FARMER ADMINISTRATIVE RECORD DOSSIER */}
      {/* ========================================================================= */}
      {inspectedFarmer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-2xs animate-in fade-in">
          <div className="w-full max-w-lg border border-[#d5cebf] bg-white p-5 shadow-xl text-xs">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#e5e0d8]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#6e6255]">
                  {t("drawerTitle")}
                </span>
                <h3 className="text-sm font-bold text-[#1c1917]">
                  {translateFarmer(inspectedFarmer.name)} ({inspectedFarmer.id})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectedFarmer(null)}
                className="text-xs font-bold text-[#6e6255] hover:text-[#1c1917] cursor-pointer"
              >
                {t("btnClose")} [✕]
              </button>
            </div>

            <div className="mt-3 space-y-3">
              <div className="grid grid-cols-2 gap-2 p-2.5 border border-[#e5e0d8] bg-[#faf8f5]">
                <div><span className="text-[#6e6255]">{t("inputCrop")}:</span> <strong className="text-[#1c1917] ml-1">{translateCrop(inspectedFarmer.crop)}</strong></div>
                <div><span className="text-[#6e6255]">{t("inputLandArea")}:</span> <strong className="text-[#1c1917] ml-1">{translateLand(inspectedFarmer.landArea)}</strong></div>
                <div><span className="text-[#6e6255]">{t("colCurrentIrrigation")}:</span> <strong className="text-[#b3261e] ml-1">{translateIrrigation(inspectedFarmer.currentIrrigation)}</strong></div>
                <div><span className="text-[#6e6255]">{t("colRecommendedIrrigation")}:</span> <strong className="text-[#236338] ml-1">{translateIrrigation(inspectedFarmer.recommendedIrrigation)}</strong></div>
                <div><span className="text-[#6e6255]">{t("colMappedScheme")}:</span> <strong className="text-[#1c1917] ml-1">{translateScheme(inspectedFarmer.scheme)}</strong></div>
                <div><span className="text-[#6e6255]">{t("drawerSubsidyAmount")}:</span> <strong className="text-[#236338] ml-1">{inspectedFarmer.subsidyAmount}</strong></div>
              </div>

              {inspectedFarmer.auditorNotes && (
                <div className="p-2.5 border border-[#e5e0d8] bg-white">
                  <span className="font-bold text-[#1c1917] block mb-1">{t("auditModalAuditorNotes")}:</span>
                  <p className="text-[#574d42] leading-relaxed">{inspectedFarmer.auditorNotes}</p>
                  <div className="mt-1.5 text-[10px] text-[#6e6255]">
                    Auditor: <strong>{translateFarmer(inspectedFarmer.verifiedBy)}</strong> · Date: <strong>{inspectedFarmer.auditDate}</strong>
                  </div>
                </div>
              )}

              <div>
                <span className="font-bold text-[#1c1917] block mb-1.5">
                  {t("drawerTabAuditHistory")}:
                </span>

                <div className="space-y-1 max-h-32 overflow-y-auto border border-[#e5e0d8] p-2 bg-[#faf8f5]">
                  {inspectedFarmer.historicalLogs && inspectedFarmer.historicalLogs.length > 0 ? (
                    inspectedFarmer.historicalLogs.map((log, i) => (
                      <div key={i} className="py-1 border-b border-[#f0ece5] last:border-0 flex justify-between items-center text-[11px]">
                        <div>
                          <strong>{translateSeason(log.season)}</strong> — {translateCrop(log.crop)} ({translateIrrigation(log.method)})
                        </div>
                        <span className="text-[#236338] font-bold">
                          {log.audit || "Logged"}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="text-center text-[11px] text-[#6e6255] py-2">
                      No prior seasons recorded. Initial baseline season active.
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-3 pt-2.5 border-t border-[#e5e0d8] flex justify-end">
              <button
                type="button"
                onClick={() => setInspectedFarmer(null)}
                className="h-7 px-3 border border-[#d5cebf] bg-white text-xs font-semibold text-[#1c1917] hover:bg-[#faf8f5] transition-colors cursor-pointer"
              >
                {t("btnClose")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: REGISTER FARMER / ADD SEASONAL RECORD */}
      {/* ========================================================================= */}
      {addModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-2xs animate-in fade-in">
          <div className="w-full max-w-lg border border-[#d5cebf] bg-white p-5 shadow-xl text-xs">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#e5e0d8]">
              <div>
                <h3 className="text-sm font-bold text-[#1c1917]">
                  {t("addFarmerModalTitle")}
                </h3>
                <p className="text-[11px] text-[#6e6255] mt-0.5">
                  {t("addFarmerModalSubtitle")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="text-xs font-bold text-[#6e6255] hover:text-[#1c1917] cursor-pointer"
              >
                {t("btnClose")} [✕]
              </button>
            </div>

            <form onSubmit={handleAddNewFarmerSubmit} className="mt-3 space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#1c1917] mb-1">
                  {t("inputFarmerName")} *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Balwinder Singh"
                  value={newFarmerName}
                  onChange={(e) => setNewFarmerName(e.target.value)}
                  className="w-full border border-[#d5cebf] bg-white p-1.5 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-[#1c1917] mb-1">
                    {t("inputCrop")} *
                  </label>
                  <select
                    value={newCrop}
                    onChange={(e) => setNewCrop(e.target.value)}
                    className="w-full border border-[#d5cebf] bg-white p-1.5 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                  >
                    <option value="Rice (Paddy)">{t("cropPaddy")}</option>
                    <option value="Wheat">{t("cropWheat")}</option>
                    <option value="Cotton">{t("cropCotton")}</option>
                    <option value="Mustard">{t("cropMustard")}</option>
                    <option value="Sugarcane">{t("cropSugarcane")}</option>
                    <option value="Vegetables">{t("cropVegetables")}</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#1c1917] mb-1">
                    {t("inputLandArea")} *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={newLandArea}
                    onChange={(e) => setNewLandArea(e.target.value)}
                    className="w-full border border-[#d5cebf] bg-white p-1.5 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-[#1c1917] mb-1">
                    {t("inputSeason")} *
                  </label>
                  <select
                    value={newSeason}
                    onChange={(e) => setNewSeason(e.target.value)}
                    className="w-full border border-[#d5cebf] bg-white p-1.5 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                  >
                    <option value="Kharif 2026">{t("seasonKharif2026")}</option>
                    <option value="Rabi 2025-26">{t("seasonRabi2025")}</option>
                    <option value="Zaid / Summer 2026">{t("seasonZaid2026")}</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#1c1917] mb-1">
                    {t("inputBorewellDepth")}
                  </label>
                  <input
                    type="number"
                    value={newBorewellDepth}
                    onChange={(e) => setNewBorewellDepth(e.target.value)}
                    className="w-full border border-[#d5cebf] bg-white p-1.5 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#1c1917] mb-1">
                  {t("inputCurrentIrrigation")}
                </label>
                <select
                  value={newCurrentIrrig}
                  onChange={(e) => setNewCurrentIrrig(e.target.value)}
                  className="w-full border border-[#d5cebf] bg-white p-1.5 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                >
                  <option value="Flood Irrigation">{t("irrigFlood")}</option>
                  <option value="Drip Irrigation">{t("irrigDrip")}</option>
                  <option value="Micro-Sprinkler">{t("irrigSprinkler")}</option>
                  <option value="Furrow Irrigation">{t("irrigFurrow")}</option>
                </select>
              </div>

              <div className="pt-2.5 border-t border-[#e5e0d8] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="h-7 px-3 border border-[#d5cebf] bg-white text-xs font-semibold text-[#1c1917] hover:bg-[#faf8f5] transition-colors cursor-pointer"
                >
                  {t("btnCancel")}
                </button>
                <button
                  type="submit"
                  className="h-7 px-3 bg-[#236338] hover:bg-[#1a4a2b] text-white text-xs font-semibold transition-colors cursor-pointer shadow-2xs"
                >
                  {t("btnSubmitFarmerRecord")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
