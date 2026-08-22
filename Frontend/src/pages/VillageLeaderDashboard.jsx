import React, { useState, useMemo } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useAuthRole } from "../context/AuthRoleContext";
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
  History,
  Check,
  Clock,
  ArrowRight,
  ChevronRight,
  Building2,
  FileText,
  HelpCircle,
  Eye,
  Activity,
  Layers,
  Sparkles,
  Droplets,
  ShieldAlert,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  Users,
  Sprout
} from "lucide-react";

export function VillageLeaderDashboard() {
  const { t } = useLanguage();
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
      paddyArea: "210 Acres",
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
      paddyArea: "145 Acres",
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
      paddyArea: "90 Acres",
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
      setSelectedWard(wardData[0]); // Open Central Fields ward dossier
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
      "Farm ID",
      "Farmer Name",
      "Village",
      "District",
      "Crop",
      "Land Area (Acres)",
      "Season",
      "Current Irrigation",
      "Groundwater Risk",
      "Recommended Method",
      "Linked Scheme",
      "Subsidy Amount",
      "Adoption Status",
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
      newCrop.includes("Rice")
        ? "PMKSY-PDMC & SMAM"
        : "HAR-MICADA";

    const newRecord = {
      id: newId,
      name: newFarmerName || "New Registered Farmer",
      village: villageData.name,
      district: villageData.district,
      state: villageData.state,
      crop: newCrop,
      landArea: parseFloat(newLandArea) || 2.0,
      season: newSeason,
      currentIrrigation: newCurrentIrrig,
      groundwaterRisk: calculatedRisk,
      recommendedIrrigation: recommended,
      scheme: mappedScheme,
      subsidyAmount: "85% Subsidy Eligible",
      sustainabilityScore: calculatedRisk === "critical" ? 85 : calculatedRisk === "watch" ? 65 : 45,
      priority: calculatedRisk === "critical" ? "high" : "medium",
      adoptionStatus: "pending",
      verifiedBy: "Pending Auditor Visit",
      auditDate: "Scheduled Next Cycle",
      auditorNotes: "Newly added by Sarpanch for seasonal intervention cycle.",
      historicalLogs: [
        {
          season: "Initial Entry",
          crop: newCrop,
          method: newCurrentIrrig,
          recordedBy: "Sarpanch Sukhdev Singh"
        }
      ]
    };

    setFarmers([newRecord, ...farmers]);
    setAddModalOpen(false);
    setAddNotification(true);
    setTimeout(() => setAddNotification(false), 4500);

    // Reset Form
    setNewFarmerName("");
  };

  return (
    <div className="min-h-screen bg-white text-[#1c1917] pb-24 text-left font-sans antialiased">

      {/* Top Unified Command Navbar — Dark Institutional Forest Green */}
      <header className="border-b border-[#0f2717] bg-[#163821] text-white sticky top-0 z-30 shadow-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 gap-4">

            {/* Primary Navigation — Clean Text-Only Tabs */}
            <nav className="flex items-center gap-2 sm:gap-4">
              <button
                type="button"
                onClick={() => setActiveTab("overview")}
                className={`py-2 px-1 text-xs sm:text-sm font-semibold transition-colors border-b-2 ${
                  activeTab === "overview"
                    ? "border-[#dfa164] text-[#dfa164] font-bold"
                    : "border-transparent text-[#c8ded0] hover:text-white"
                }`}
              >
                Overview
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("farmers")}
                className={`flex items-center gap-1.5 py-2 px-1 text-xs sm:text-sm font-semibold transition-colors border-b-2 ${
                  activeTab === "farmers"
                    ? "border-[#dfa164] text-[#dfa164] font-bold"
                    : "border-transparent text-[#c8ded0] hover:text-white"
                }`}
              >
                <span>Farmers</span>
                <span className={`text-[10px] font-medium px-1.5 py-0.2 rounded-full transition-colors ${
                  activeTab === "farmers" ? "bg-white/20 text-[#dfa164] font-bold" : "bg-white/10 text-[#c8ded0]"
                }`}>
                  {farmers.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("groundwater")}
                className={`flex items-center gap-1.5 py-2 px-1 text-xs sm:text-sm font-semibold transition-colors border-b-2 ${
                  activeTab === "groundwater"
                    ? "border-[#dfa164] text-[#dfa164] font-bold"
                    : "border-transparent text-[#c8ded0] hover:text-white"
                }`}
              >
                <span>Groundwater</span>
                <span className={`text-[10px] font-medium px-1.5 py-0.2 rounded-full transition-colors ${
                  activeTab === "groundwater" ? "bg-white/20 text-[#dfa164] font-bold" : "bg-white/10 text-[#c8ded0]"
                }`}>
                  3 Wards
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("irrigation")}
                className={`flex items-center gap-1.5 py-2 px-1 text-xs sm:text-sm font-semibold transition-colors border-b-2 ${
                  activeTab === "irrigation"
                    ? "border-[#dfa164] text-[#dfa164] font-bold"
                    : "border-transparent text-[#c8ded0] hover:text-white"
                }`}
              >
                <span>Irrigation</span>
                <span className={`text-[10px] font-medium px-1.5 py-0.2 rounded-full transition-colors ${
                  activeTab === "irrigation" ? "bg-white/20 text-[#dfa164] font-bold" : "bg-white/10 text-[#c8ded0]"
                }`}>
                  {ADVISORY_RULES.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("schemes")}
                className={`flex items-center gap-1.5 py-2 px-1 text-xs sm:text-sm font-semibold transition-colors border-b-2 ${
                  activeTab === "schemes"
                    ? "border-[#dfa164] text-[#dfa164] font-bold"
                    : "border-transparent text-[#c8ded0] hover:text-white"
                }`}
              >
                <span>Schemes</span>
                <span className={`text-[10px] font-medium px-1.5 py-0.2 rounded-full transition-colors ${
                  activeTab === "schemes" ? "bg-white/20 text-[#dfa164] font-bold" : "bg-white/10 text-[#c8ded0]"
                }`}>
                  {GOVERNMENT_SCHEMES.length}
                </span>
              </button>
            </nav>

            {/* Right: Actions on Navbar */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleExportMIS}
                className="h-8 px-3.5 border border-white/20 bg-white/10 text-xs font-semibold text-white hover:bg-white/20 rounded-sm transition-colors"
              >
                <span className="hidden sm:inline">Export CSV</span>
              </button>

              <button
                type="button"
                onClick={() => setAddModalOpen(true)}
                className="h-8 px-3.5 bg-[#236338] hover:bg-[#1a4a2b] border border-[#98cfa7]/40 text-white text-xs font-semibold rounded-sm transition-colors"
              >
                <span>+ Register Farmer</span>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Success Notification Toast */}
      {addNotification && (
        <div className="fixed bottom-6 right-6 z-50 border border-[#98cfa7] bg-[#eaf5ee] p-3 text-[#236338] text-xs flex items-center gap-3 shadow-md">
          <Check className="h-4 w-4 shrink-0 text-[#236338]" />
          <div>
            <div className="font-bold">{t("alertFarmerAddedTitle")}</div>
            <div className="text-[11px] text-[#4b6656]">{t("alertFarmerAddedDesc")}</div>
          </div>
          <button
            type="button"
            onClick={() => setAddNotification(false)}
            className="text-[#6e6255] hover:text-[#1c1917]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">

        {/* ========================================================================= */}
        {/* TAB 1: OVERVIEW — High-Signal Triage ("What requires my attention right now?") */}
        {/* ========================================================================= */}
        {activeTab === "overview" && (
          <div className="space-y-8">

            {/* 1. REQUIRES ATTENTION — Top 3–4 Priority Actions */}
            <section className="border-b border-[#e5e0d8] pb-7">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#1c1917]">
                  Requires Attention
                </h2>
                <span className="text-[11px] text-[#6e6255]">
                  4 priority actions
                </span>
              </div>

              <div className="divide-y divide-[#f0ece5] text-xs">
                {/* Row 1: 2 Wards Critical */}
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#faf8f5] px-2.5 -mx-2.5 transition-colors rounded-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-1 h-5 rounded-full bg-[#b3261e] shrink-0" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#b3261e] shrink-0">2 wards</span>
                      <span className="text-[#6e6255]">—</span>
                      <span className="text-[#1c1917] font-medium">Critical groundwater decline</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAttentionAction("ward_critical")}
                    className="action-link"
                  >
                    <span>Inspect</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                {/* Row 2: 24 Farmers Flood */}
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#faf8f5] px-2.5 -mx-2.5 transition-colors rounded-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-1 h-5 rounded-full bg-[#b3261e] shrink-0" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#b3261e] shrink-0">24 farmers</span>
                      <span className="text-[#6e6255]">—</span>
                      <span className="text-[#1c1917] font-medium">Flood irrigation in critical aquifer zone</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAttentionAction("critical_flood")}
                    className="action-link"
                  >
                    <span>View farmers</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                {/* Row 3: 11 Applications Subsidy */}
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#faf8f5] px-2.5 -mx-2.5 transition-colors rounded-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-1 h-5 rounded-full bg-[#b87009] shrink-0" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#b87009] shrink-0">11 applications</span>
                      <span className="text-[#6e6255]">—</span>
                      <span className="text-[#1c1917] font-medium">Subsidy pending under PMKSY & MICADA</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAttentionAction("pending_subsidies")}
                    className="action-link"
                  >
                    <span>Review</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                {/* Row 4: 7 Interventions Audit */}
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#faf8f5] px-2.5 -mx-2.5 transition-colors rounded-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-1 h-5 rounded-full bg-[#1b5e91] shrink-0" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#1b5e91] shrink-0">7 interventions</span>
                      <span className="text-[#6e6255]">—</span>
                      <span className="text-[#1c1917] font-medium">Audit pending on-site GPS verification</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAttentionAction("pending_audits")}
                    className="action-link"
                  >
                    <span>View audits</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </section>

            {/* 2. THIS SEASON — Compact Horizontal Metric Strip */}
            <section className="border-b border-[#e5e0d8] pb-7">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#6e6255] mb-3">
                This Season — Kharif 2026 Summary
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-0 lg:divide-x lg:divide-[#e5e0d8] py-1">
                <div className="lg:pr-4">
                  <div className="text-xs text-[#6e6255]">Drip / Sprinkler Adoption</div>
                  <div className="text-lg font-bold text-[#1c1917] mt-0.5">
                    98 / 142 <span className="text-xs font-normal text-[#6e6255]">(69.0%)</span>
                  </div>
                </div>

                <div className="lg:px-4">
                  <div className="text-xs text-[#6e6255]">Audits Completed</div>
                  <div className="text-lg font-bold text-[#1c1917] mt-0.5">
                    84 <span className="text-xs font-normal text-[#6e6255]">verified on-site</span>
                  </div>
                </div>

                <div className="lg:px-4">
                  <div className="text-xs text-[#6e6255]">Scheme Compliance</div>
                  <div className="text-lg font-bold text-[#1c1917] mt-0.5">
                    85.7% <span className="text-xs font-normal text-[#6e6255]">active</span>
                  </div>
                </div>

                <div className="lg:px-4">
                  <div className="text-xs text-[#6e6255]">Water Saved This Season</div>
                  <div className="text-lg font-bold text-[#1b5e91] mt-0.5">
                    18.4 <span className="text-xs font-normal text-[#6e6255]">Lakh Liters</span>
                  </div>
                </div>

                <div className="lg:pl-4">
                  <div className="text-xs text-[#6e6255]">Groundwater Score</div>
                  <div className="text-lg font-bold text-[#236338] mt-0.5">
                    78 / 100 <span className="text-xs font-normal text-[#236338]">(Grade A-)</span>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. GROUNDWATER STATUS — Main Analytical Section (Strictly 5 Columns) */}
            <section className="border-b border-[#e5e0d8] pb-7">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#1c1917]">
                    Groundwater Status
                  </h2>
                  <p className="text-[11px] text-[#6e6255]">
                    Click Inspect on any ward to view detailed hydrogeology, aquifer strata, and mandated orders.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("groundwater")}
                  className="action-link"
                >
                  <span>Full Groundwater Page</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>

              <div className="overflow-x-auto border border-[#e5e0d8]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#faf8f5] border-b border-[#e5e0d8] text-[11px] font-bold text-[#574d42]">
                    <tr>
                      <th className="px-4 py-2.5">Ward</th>
                      <th className="px-4 py-2.5">Depth</th>
                      <th className="px-4 py-2.5">Trend</th>
                      <th className="px-4 py-2.5">Risk</th>
                      <th className="px-4 py-2.5 text-right">Inspect</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f0ece5] bg-white">
                    {wardData.map((ward) => (
                      <tr
                        key={ward.id}
                        onClick={() => setSelectedWard(ward)}
                        className={`hover:bg-[#faf8f5] transition-colors cursor-pointer ${selectedWard?.id === ward.id ? "bg-[#f5f1ea]" : ""
                          }`}
                      >
                        <td className="px-4 py-3 font-bold text-[#1c1917]">
                          {ward.name}
                        </td>
                        <td className={`px-4 py-3 font-bold ${ward.risk === "critical" ? "text-[#b3261e]" : "text-[#b87009]"}`}>
                          {ward.depthStr}
                        </td>
                        <td className={`px-4 py-3 font-medium ${ward.trendDir === "down" ? "text-[#b3261e]" : "text-[#236338]"}`}>
                          {ward.trendDir === "down" ? "↓" : "↑"} {ward.trend}
                        </td>
                        <td className="px-4 py-3">
                          {ward.risk === "critical" ? (
                            <span className="font-bold text-[#b3261e]">● Critical</span>
                          ) : (
                            <span className="font-bold text-[#b87009]">● Watch</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedWard(ward);
                            }}
                            className="action-link-sm"
                          >
                            <span>Inspect</span>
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
                        {selectedWard.name} — Hydrogeological Dossier
                      </span>
                      {selectedWard.risk === "critical" ? (
                        <span className="text-[11px] font-bold text-[#b3261e]">● Critical Stress</span>
                      ) : (
                        <span className="text-[11px] font-bold text-[#b87009]">● Watch</span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedWard(null)}
                      className="text-xs font-semibold text-[#6e6255] hover:text-[#1c1917]"
                    >
                      Close [✕]
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                    <div>
                      <span className="text-[#6e6255] block text-[11px]">Active Tube-Wells:</span>
                      <strong className="text-[#1c1917]">{selectedWard.borewells} Borewells</strong>
                    </div>
                    <div>
                      <span className="text-[#6e6255] block text-[11px]">Aquifer Layer:</span>
                      <strong className="text-[#1c1917]">{selectedWard.aquifer}</strong>
                    </div>
                    <div>
                      <span className="text-[#6e6255] block text-[11px]">Paddy Land Area:</span>
                      <strong className="text-[#1c1917]">{selectedWard.paddyArea}</strong>
                    </div>
                    <div>
                      <span className="text-[#6e6255] block text-[11px]">Recharge Proximity:</span>
                      <strong className="text-[#1c1917]">{selectedWard.rechargeLink}</strong>
                    </div>
                  </div>

                  <div className="mt-2.5 text-[11px] text-[#574d42] leading-relaxed">
                    <strong>Administrative Notes:</strong> {selectedWard.notes}
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-[#e5e0d8] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="text-[11px] text-[#6e6255]">
                      Mandated Order: <strong className="text-[#1c1917]">{selectedWard.action}</strong>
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
                      className="action-link"
                    >
                      <span>View Affected Farmers in Database</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* 4. RECENT ACTIVITY — Calm Low-Density Timeline */}
            <section className="pb-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#6e6255] mb-2.5">
                Recent Field Activity & Telemetry
              </div>
              <div className="divide-y divide-[#f0ece5] text-xs">
                <div className="py-2.5 flex items-center justify-between text-[#574d42]">
                  <div>
                    <strong className="text-[#1c1917]">Piezometer Telemetry:</strong> Ward 2 piezometer depth recorded at 42.0 m bgl.
                  </div>
                  <span className="text-[11px] text-[#6e6255] shrink-0 ml-2">2 hours ago</span>
                </div>
                <div className="py-2.5 flex items-center justify-between text-[#574d42]">
                  <div>
                    <strong className="text-[#1c1917]">On-Site Audit Verified:</strong> Er. Rajesh Verma verified 4.5 acres micro-drip installation for Balwinder Singh (FARM-1024).
                  </div>
                  <span className="text-[11px] text-[#6e6255] shrink-0 ml-2">1 day ago</span>
                </div>
                <div className="py-2.5 flex items-center justify-between text-[#574d42]">
                  <div>
                    <strong className="text-[#1c1917]">Subsidy Disbursement:</strong> HAR-MICADA approved 85% equipment subsidy tranche for 3 landholders.
                  </div>
                  <span className="text-[11px] text-[#6e6255] shrink-0 ml-2">2 days ago</span>
                </div>
              </div>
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
                  Village Farmer Register & Intervention Database
                </h2>
                <p className="text-xs text-[#6e6255] mt-0.5">
                  Complete landholder records, crop-wise practices, groundwater risk levels, and audit logs.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportMIS}
                  className="h-8 px-3 border border-[#d5cebf] bg-white text-xs font-semibold text-[#1c1917] hover:bg-[#faf8f5] flex items-center gap-1.5 rounded-sm transition-colors"
                >
                  <Download className="h-3.5 w-3.5 text-[#6e6255]" />
                  <span>Export CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAddModalOpen(true)}
                  className="h-8 px-3 bg-[#236338] hover:bg-[#1a4a2b] text-white text-xs font-semibold flex items-center gap-1.5 rounded-sm transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Register Farmer</span>
                </button>
              </div>
            </div>

            {/* Quick Filter Chips */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#6e6255] font-semibold text-[11px]">Quick Filters:</span>
              <button
                type="button"
                onClick={() => applyQuickFilter("all")}
                className={`px-2.5 py-1 rounded-sm border text-[11px] font-semibold transition-colors ${cropFilter === "all" && riskFilter === "all" && adoptionFilter === "all" && !searchTerm
                  ? "bg-[#236338] text-white border-[#236338]"
                  : "bg-white text-[#574d42] border-[#d5cebf] hover:bg-[#faf8f5]"
                  }`}
              >
                All Records ({farmers.length})
              </button>
              <button
                type="button"
                onClick={() => applyQuickFilter("critical")}
                className={`px-2.5 py-1 rounded-sm border text-[11px] font-semibold transition-colors ${riskFilter === "critical"
                  ? "bg-[#b3261e] text-white border-[#b3261e]"
                  : "bg-white text-[#b3261e] border-[#f3a5a0] hover:bg-[#fdf0ef]"
                  }`}
              >
                ● Critical Risk Zone
              </button>
              <button
                type="button"
                onClick={() => applyQuickFilter("pending")}
                className={`px-2.5 py-1 rounded-sm border text-[11px] font-semibold transition-colors ${adoptionFilter === "pending"
                  ? "bg-[#1b5e91] text-white border-[#1b5e91]"
                  : "bg-white text-[#1b5e91] border-[#91c4e6] hover:bg-[#e9f2f8]"
                  }`}
              >
                ◷ Pending Audits
              </button>
              <button
                type="button"
                onClick={() => applyQuickFilter("adopted")}
                className={`px-2.5 py-1 rounded-sm border text-[11px] font-semibold transition-colors ${adoptionFilter === "yes"
                  ? "bg-[#236338] text-white border-[#236338]"
                  : "bg-white text-[#236338] border-[#98cfa7] hover:bg-[#eaf5ee]"
                  }`}
              >
                ✓ Adopted & Verified
              </button>
            </div>

            {/* Filter Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs">
              <div className="sm:col-span-5 relative">
                <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#6e6255]" />
                <input
                  type="text"
                  placeholder="Search by Farm ID, Farmer Name, or Village..."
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
                  <option value="all">All Crops</option>
                  <option value="Rice">Rice (Paddy)</option>
                  <option value="Wheat">Wheat</option>
                  <option value="Cotton">Cotton</option>
                  <option value="Mustard">Mustard</option>
                  <option value="Vegetables">Vegetables</option>
                  <option value="Sugarcane">Sugarcane</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <select
                  value={riskFilter}
                  onChange={(e) => setRiskFilter(e.target.value)}
                  className="w-full border border-[#d5cebf] bg-white px-2 py-2 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                >
                  <option value="all">All Risk Levels</option>
                  <option value="critical">Critical Risk</option>
                  <option value="watch">Watch</option>
                  <option value="good">Stable / Good</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <select
                  value={adoptionFilter}
                  onChange={(e) => setAdoptionFilter(e.target.value)}
                  className="w-full border border-[#d5cebf] bg-white px-2 py-2 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                >
                  <option value="all">All Adoption Statuses</option>
                  <option value="yes">Adopted (Verified)</option>
                  <option value="partial">Partial Adoption</option>
                  <option value="no">Not Done</option>
                  <option value="pending">Pending Audit</option>
                </select>
              </div>

              <div className="sm:col-span-1">
                {(searchTerm || cropFilter !== "all" || riskFilter !== "all" || adoptionFilter !== "all") && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="w-full h-full border border-[#d5cebf] bg-white py-2 text-[11px] font-bold text-[#b3261e] hover:bg-[#fdf0ef] transition-colors"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-[#6e6255]">
              <span>
                Showing <strong>{filteredFarmers.length}</strong> of <strong>{farmers.length}</strong> registered farmer records
              </span>
              {(searchTerm || cropFilter !== "all" || riskFilter !== "all" || adoptionFilter !== "all") && (
                <button type="button" onClick={resetAllFilters} className="action-link-sm">
                  <span>Reset All Filters</span>
                </button>
              )}
            </div>

            {/* High Density Farmer Database Table */}
            <div className="overflow-x-auto border border-[#e5e0d8]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#faf8f5] border-b border-[#e5e0d8] text-[11px] font-bold text-[#574d42]">
                  <tr>
                    <th className="px-3 py-2.5">Farm ID</th>
                    <th className="px-3 py-2.5">Farmer Name</th>
                    <th className="px-3 py-2.5">Crop & Acreage</th>
                    <th className="px-3 py-2.5">Current Practice</th>
                    <th className="px-3 py-2.5">Aquifer Risk</th>
                    <th className="px-3 py-2.5">Prescribed Irrigation</th>
                    <th className="px-3 py-2.5">Linked Scheme</th>
                    <th className="px-3 py-2.5">Audit Status</th>
                    <th className="px-3 py-2.5 text-right">Dossier</th>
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
                          {f.name}
                          <span className="block text-[10px] font-normal text-[#6e6255]">
                            {f.village}, {f.district}
                          </span>
                        </td>
                        <td className="px-3 py-3">
                          <span className="font-semibold text-[#1c1917]">{f.crop}</span>
                          <span className="block text-[10px] text-[#6e6255]">{f.landArea} Acres</span>
                        </td>
                        <td className="px-3 py-3 text-[#574d42]">
                          {f.currentIrrigation}
                        </td>
                        <td className="px-3 py-3">
                          {f.groundwaterRisk === "critical" ? (
                            <span className="font-bold text-[#b3261e]">● Critical</span>
                          ) : f.groundwaterRisk === "watch" ? (
                            <span className="font-bold text-[#b87009]">● Watch</span>
                          ) : (
                            <span className="font-bold text-[#236338]">● Stable</span>
                          )}
                        </td>
                        <td className="px-3 py-3 font-semibold text-[#236338]">
                          {f.recommendedIrrigation}
                        </td>
                        <td className="px-3 py-3">
                          <span className="font-medium text-[#1c1917]">{f.scheme}</span>
                          <span className="block text-[10px] text-[#6e6255]">{f.subsidyAmount}</span>
                        </td>
                        <td className="px-3 py-3">
                          {f.adoptionStatus === "yes" ? (
                            <span className="font-bold text-[#236338]">✓ Adopted</span>
                          ) : f.adoptionStatus === "partial" ? (
                            <span className="font-bold text-[#b87009]">⚠ Partial</span>
                          ) : f.adoptionStatus === "no" ? (
                            <span className="font-bold text-[#b3261e]">✗ Not Done</span>
                          ) : (
                            <span className="text-[#6e6255] font-medium">◷ Pending</span>
                          )}
                        </td>
                        <td className="px-3 py-3 text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setInspectedFarmer(f);
                            }}
                            className="action-link-sm"
                          >
                            <span>View</span>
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
                          className="action-link-sm ml-2"
                        >
                          <span>Clear Filters</span>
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
        {/* TAB 3: GROUNDWATER — Hydrogeological Analysis & Station Monitoring */}
        {/* ========================================================================= */}
        {activeTab === "groundwater" && (
          <section className="space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e0d8]">
              <div>
                <h2 className="text-base font-bold text-[#1c1917]">
                  Groundwater Monitoring & Hydrogeological Analysis
                </h2>
                <p className="text-xs text-[#6e6255] mt-0.5">
                  Station piezometer depths, aquifer formation analysis, recharge structures, and mandated administrative orders.
                </p>
              </div>
            </div>

            {/* Basin Overview Metric Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-[#faf8f5] border border-[#e5e0d8] text-xs">
              <div>
                <span className="text-[#6e6255] block">Average Water Table:</span>
                <strong className="text-base font-bold text-[#b3261e]">38.4 m bgl</strong>
                <span className="text-[10px] text-[#6e6255] block">Over-Exploited Alluvial Basin</span>
              </div>
              <div>
                <span className="text-[#6e6255] block">Annual Depletion Rate:</span>
                <strong className="text-base font-bold text-[#b3261e]">-1.8 m / year</strong>
                <span className="text-[10px] text-[#6e6255] block">Exceeds annual recharge</span>
              </div>
              <div>
                <span className="text-[#6e6255] block">Active Piezometer Stations:</span>
                <strong className="text-base font-bold text-[#1c1917]">3 Telemetry Units</strong>
                <span className="text-[10px] text-[#236338] block font-bold">● Continuous DWLR Sync</span>
              </div>
              <div>
                <span className="text-[#6e6255] block">Check Dam Recharge Status:</span>
                <strong className="text-base font-bold text-[#236338]">Operational</strong>
                <span className="text-[10px] text-[#6e6255] block">Kirmach Pond Link Active</span>
              </div>
            </div>

            {/* Ward Analysis Table */}
            <div className="overflow-x-auto border border-[#e5e0d8]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#faf8f5] border-b border-[#e5e0d8] text-[11px] font-bold text-[#574d42]">
                  <tr>
                    <th className="px-3.5 py-2.5">Ward / Station Name</th>
                    <th className="px-3 py-2.5">Depth</th>
                    <th className="px-3 py-2.5">Trend</th>
                    <th className="px-3 py-2.5">Risk Status</th>
                    <th className="px-3 py-2.5">Active Wells</th>
                    <th className="px-3 py-2.5">Aquifer Layer</th>
                    <th className="px-3 py-2.5">Paddy Acreage</th>
                    <th className="px-3 py-2.5">Mandated Administrative Action</th>
                    <th className="px-3 py-2.5 text-right">Dossier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0ece5] bg-white">
                  {wardData.map((ward) => (
                    <tr
                      key={ward.id}
                      onClick={() => setSelectedWard(ward)}
                      className={`hover:bg-[#faf8f5] transition-colors cursor-pointer ${selectedWard?.id === ward.id ? "bg-[#f5f1ea]" : ""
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
                          <span className="font-bold text-[#b3261e]">● Critical</span>
                        ) : (
                          <span className="font-bold text-[#b87009]">● Watch</span>
                        )}
                      </td>
                      <td className="px-3 py-3 text-[#6e6255]">
                        {ward.borewells}
                      </td>
                      <td className="px-3 py-3 text-[#574d42]">
                        {ward.aquifer}
                      </td>
                      <td className="px-3 py-3 font-medium text-[#1c1917]">
                        {ward.paddyArea}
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
                          className="action-link-sm"
                        >
                          <span>Inspect</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Ward Detailed Dossier (When clicked) */}
            {selectedWard && (
              <div className="p-4 bg-[#faf8f5] border border-[#d5cebf] text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-[#e5e0d8] mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#1c1917] text-sm">
                      {selectedWard.name} — Hydrogeological Dossier
                    </span>
                    {selectedWard.risk === "critical" ? (
                      <span className="text-[11px] font-bold text-[#b3261e]">● Critical Stress</span>
                    ) : (
                      <span className="text-[11px] font-bold text-[#b87009]">● Watch</span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedWard(null)}
                    className="text-xs font-semibold text-[#6e6255] hover:text-[#1c1917]"
                  >
                    Close [✕]
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <span className="text-[#6e6255] block text-[11px]">Active Tube-Wells:</span>
                    <strong className="text-[#1c1917]">{selectedWard.borewells} Borewells</strong>
                  </div>
                  <div>
                    <span className="text-[#6e6255] block text-[11px]">Aquifer Layer:</span>
                    <strong className="text-[#1c1917]">{selectedWard.aquifer}</strong>
                  </div>
                  <div>
                    <span className="text-[#6e6255] block text-[11px]">Paddy Land Area:</span>
                    <strong className="text-[#1c1917]">{selectedWard.paddyArea}</strong>
                  </div>
                  <div>
                    <span className="text-[#6e6255] block text-[11px]">Recharge Proximity:</span>
                    <strong className="text-[#1c1917]">{selectedWard.rechargeLink}</strong>
                  </div>
                </div>

                <div className="mt-2.5 text-[11px] text-[#574d42] leading-relaxed">
                  <strong>Administrative Notes:</strong> {selectedWard.notes}
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#e5e0d8] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-[11px] text-[#6e6255]">
                    Mandated Order: <strong className="text-[#1c1917]">{selectedWard.action}</strong>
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
                    className="action-link"
                  >
                    <span>Filter Farmer Database for this Risk Level</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: IRRIGATION — Prescriptions Matrix & Water Budgeting */}
        {/* ========================================================================= */}
        {activeTab === "irrigation" && (
          <section className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e0d8]">
              <div>
                <h2 className="text-base font-bold text-[#1c1917]">
                  Prescribed Irrigation Methods by Crop & Aquifer Stress Level
                </h2>
                <p className="text-xs text-[#6e6255] mt-0.5">
                  Scientific water budgeting guidelines approved by Haryana Water Resources Authority & Atal Bhujal Yojana.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto border border-[#e5e0d8]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#faf8f5] border-b border-[#e5e0d8] text-[11px] font-bold text-[#574d42]">
                  <tr>
                    <th className="px-3.5 py-2.5">Crop</th>
                    <th className="px-3 py-2.5">Aquifer Stress</th>
                    <th className="px-3 py-2.5">Current Practice</th>
                    <th className="px-3 py-2.5">Prescribed Efficient Method</th>
                    <th className="px-3 py-2.5">Water Conserved</th>
                    <th className="px-3 py-2.5">Linked Scheme</th>
                    <th className="px-3 py-2.5">Technical & Agronomic Rationale</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0ece5] bg-white">
                  {ADVISORY_RULES.map((adv) => (
                    <tr key={adv.id} className="hover:bg-[#faf8f5] transition-colors">
                      <td className="px-3.5 py-3 font-bold text-[#1c1917]">{adv.crop}</td>
                      <td className="px-3 py-3">
                        {adv.risk === "critical" ? (
                          <span className="font-bold text-[#b3261e]">● Critical</span>
                        ) : (
                          <span className="font-bold text-[#b87009]">● Watch</span>
                        )}
                      </td>
                      <td className="px-3 py-3 text-[#574d42]">{adv.current}</td>
                      <td className="px-3 py-3 font-bold text-[#236338]">{adv.recommended}</td>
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
        {/* TAB 5: SCHEMES — Subsidies & Financial Assistance Directory */}
        {/* ========================================================================= */}
        {activeTab === "schemes" && (
          <section className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e0d8]">
              <div>
                <h2 className="text-base font-bold text-[#1c1917]">
                  Government Schemes & Agricultural Equipment Subsidies
                </h2>
                <p className="text-xs text-[#6e6255] mt-0.5">
                  Available central & state financial assistance programs for Gram Panchayat Kirmach landholders.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {GOVERNMENT_SCHEMES.map((sch) => (
                <div key={sch.id} className="border border-[#e5e0d8] bg-[#faf8f5] p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between pb-1.5 border-b border-[#e5e0d8] mb-2">
                      <span className="font-bold text-[#1c1917] font-mono">{sch.code}</span>
                      <span className="font-bold text-[#236338]">{sch.subsidyPct} Subsidy</span>
                    </div>

                    <h3 className="font-bold text-sm text-[#1c1917]">{sch.name}</h3>
                    <p className="text-[#574d42] text-xs mt-1 leading-relaxed">{sch.description}</p>

                    <div className="mt-3 space-y-1 text-[11px] text-[#574d42]">
                      <div><strong>Equipment Covered:</strong> {sch.equipmentList.join(", ")}</div>
                      <div><strong>Eligibility:</strong> {sch.eligibility}</div>
                      <div><strong>Financial Assistance:</strong> {sch.subsidyText}</div>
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
                      className="action-link"
                    >
                      <span>View Eligible Farmers in Database</span>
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
                  Farmer Administrative Record
                </span>
                <h3 className="text-sm font-bold text-[#1c1917]">
                  {inspectedFarmer.name} ({inspectedFarmer.id})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectedFarmer(null)}
                className="text-xs font-bold text-[#6e6255] hover:text-[#1c1917]"
              >
                Close [✕]
              </button>
            </div>

            <div className="mt-3 space-y-3">
              <div className="grid grid-cols-2 gap-2 p-2.5 border border-[#e5e0d8] bg-[#faf8f5]">
                <div><span className="text-[#6e6255]">Crop:</span> <strong className="text-[#1c1917] ml-1">{inspectedFarmer.crop}</strong></div>
                <div><span className="text-[#6e6255]">Landholding:</span> <strong className="text-[#1c1917] ml-1">{inspectedFarmer.landArea} Acres</strong></div>
                <div><span className="text-[#6e6255]">Current Practice:</span> <strong className="text-[#b3261e] ml-1">{inspectedFarmer.currentIrrigation}</strong></div>
                <div><span className="text-[#6e6255]">Prescribed:</span> <strong className="text-[#236338] ml-1">{inspectedFarmer.recommendedIrrigation}</strong></div>
                <div><span className="text-[#6e6255]">Linked Scheme:</span> <strong className="text-[#1c1917] ml-1">{inspectedFarmer.scheme}</strong></div>
                <div><span className="text-[#6e6255]">Subsidy Support:</span> <strong className="text-[#236338] ml-1">{inspectedFarmer.subsidyAmount}</strong></div>
              </div>

              {inspectedFarmer.auditorNotes && (
                <div className="p-2.5 border border-[#e5e0d8] bg-white">
                  <span className="font-bold text-[#1c1917] block mb-1">Field Auditor Geotagged Notes:</span>
                  <p className="text-[#574d42] leading-relaxed">{inspectedFarmer.auditorNotes}</p>
                  <div className="mt-1.5 text-[10px] text-[#6e6255]">
                    Auditor: <strong>{inspectedFarmer.verifiedBy}</strong> · Verification Date: <strong>{inspectedFarmer.auditDate}</strong>
                  </div>
                </div>
              )}

              <div>
                <span className="font-bold text-[#1c1917] block mb-1.5">
                  Chronological Seasonal History:
                </span>

                <div className="space-y-1 max-h-32 overflow-y-auto border border-[#e5e0d8] p-2 bg-[#faf8f5]">
                  {inspectedFarmer.historicalLogs && inspectedFarmer.historicalLogs.length > 0 ? (
                    inspectedFarmer.historicalLogs.map((log, i) => (
                      <div key={i} className="py-1 border-b border-[#f0ece5] last:border-0 flex justify-between items-center text-[11px]">
                        <div>
                          <strong>{log.season}</strong> — {log.crop} ({log.method})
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
                className="h-7 px-3 border border-[#d5cebf] bg-white text-xs font-semibold text-[#1c1917] hover:bg-[#faf8f5] transition-colors"
              >
                Close Record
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
                  Register Farmer / Add Seasonal Record
                </h3>
                <p className="text-[11px] text-[#6e6255] mt-0.5">
                  Preserves historical seasonal logs chronologically without overwriting.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="text-xs font-bold text-[#6e6255] hover:text-[#1c1917]"
              >
                Close [✕]
              </button>
            </div>

            <form onSubmit={handleAddNewFarmerSubmit} className="mt-3 space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#1c1917] mb-1">
                  Farmer Full Name *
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
                    Seasonal Crop *
                  </label>
                  <select
                    value={newCrop}
                    onChange={(e) => setNewCrop(e.target.value)}
                    className="w-full border border-[#d5cebf] bg-white p-1.5 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                  >
                    <option value="Rice (Paddy)">Rice (Paddy)</option>
                    <option value="Wheat">Wheat</option>
                    <option value="Cotton">Cotton</option>
                    <option value="Mustard">Mustard</option>
                    <option value="Sugarcane">Sugarcane</option>
                    <option value="Vegetables">Vegetables</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#1c1917] mb-1">
                    Land Area (Acres) *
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
                    Agricultural Season *
                  </label>
                  <select
                    value={newSeason}
                    onChange={(e) => setNewSeason(e.target.value)}
                    className="w-full border border-[#d5cebf] bg-white p-1.5 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                  >
                    <option value="Kharif 2026">Kharif 2026</option>
                    <option value="Rabi 2025-26">Rabi 2025-26</option>
                    <option value="Zaid / Summer 2026">Zaid / Summer 2026</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#1c1917] mb-1">
                    Borewell Depth (Meters)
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
                  Current Irrigation Method
                </label>
                <select
                  value={newCurrentIrrig}
                  onChange={(e) => setNewCurrentIrrig(e.target.value)}
                  className="w-full border border-[#d5cebf] bg-white p-1.5 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                >
                  <option value="Flood Irrigation">Continuous Flood Irrigation</option>
                  <option value="Tube-well Flood">Tube-well Flood</option>
                  <option value="Furrow Irrigation">Furrow Irrigation</option>
                  <option value="Drip Irrigation">Drip Irrigation (Existing)</option>
                </select>
              </div>

              <div className="pt-2.5 border-t border-[#e5e0d8] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="h-7 px-3 border border-[#d5cebf] bg-white text-xs font-semibold text-[#1c1917] hover:bg-[#faf8f5] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-7 px-3 bg-[#236338] hover:bg-[#1a4a2b] text-white text-xs font-semibold transition-colors"
                >
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
