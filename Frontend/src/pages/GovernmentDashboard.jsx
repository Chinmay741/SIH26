import React, { useState, useMemo } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useAuthRole } from "../context/AuthRoleContext";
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
  Info,
  ArrowRight,
  Send,
  Check
} from "lucide-react";

export function GovernmentDashboard() {
  const { t } = useLanguage();
  const { currentUser } = useAuthRole();

  // Active view tab: 'overview' | 'gis' | 'blocks' | 'schemes' | 'farmers'
  const [activeTab, setActiveTab] = useState("overview");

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
  const [sortOrder, setSortOrder] = useState("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Selected Scheme for Modal Details
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [exportNotification, setExportNotification] = useState(false);
  const [disburseToast, setDisburseToast] = useState(false);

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

      const calculatedPriority =
        farmer.sustainabilityScore > 75
          ? "high"
          : farmer.sustainabilityScore >= 50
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
      totalVillages: VILLAGES_GIS_DATA.length,
      criticalVillages: criticalCount,
      watchVillages: watchCount,
      farmersIntervention: farmersIntervention * 45,
      activeSchemes: GOVERNMENT_SCHEMES.length,
      highPriorityFarmers: highPriorityCount * 38,
      avgSustainabilityScore: avgScore,
      totalBudget: "₹357.5 Cr"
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
    link.setAttribute("download", `JalSaarthi_Statewide_Prioritized_Farmers_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDisburseTranche = () => {
    setDisburseToast(true);
    setTimeout(() => setDisburseToast(false), 4500);
  };

  const handleAttentionAction = (actionKey) => {
    if (actionKey === "dark_zones") {
      setActiveTab("blocks");
    } else if (actionKey === "target_farmers") {
      setTableRiskFilter("critical");
      setTableDistrictFilter("all");
      setSearchTerm("");
      setActiveTab("farmers");
    } else if (actionKey === "disburse_grants") {
      setActiveTab("schemes");
    } else if (actionKey === "review_vwsp") {
      setActiveTab("gis");
    }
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
                onClick={() => setActiveTab("gis")}
                className={`flex items-center gap-1.5 py-2 px-1 text-xs sm:text-sm font-semibold transition-colors border-b-2 ${
                  activeTab === "gis"
                    ? "border-[#dfa164] text-[#dfa164] font-bold"
                    : "border-transparent text-[#c8ded0] hover:text-white"
                }`}
              >
                <span>GIS Aquifer Map</span>
                <span className={`text-[10px] font-medium px-1.5 py-0.2 rounded-full transition-colors ${
                  activeTab === "gis" ? "bg-white/20 text-[#dfa164] font-bold" : "bg-white/10 text-[#c8ded0]"
                }`}>
                  {VILLAGES_GIS_DATA.length} Villages
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("blocks")}
                className={`flex items-center gap-1.5 py-2 px-1 text-xs sm:text-sm font-semibold transition-colors border-b-2 ${
                  activeTab === "blocks"
                    ? "border-[#dfa164] text-[#dfa164] font-bold"
                    : "border-transparent text-[#c8ded0] hover:text-white"
                }`}
              >
                <span>Priority Blocks</span>
                <span className={`text-[10px] font-medium px-1.5 py-0.2 rounded-full transition-colors ${
                  activeTab === "blocks" ? "bg-white/20 text-[#dfa164] font-bold" : "bg-white/10 text-[#c8ded0]"
                }`}>
                  {stats.criticalVillages} Critical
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
                <span>Subsidy Schemes</span>
                <span className={`text-[10px] font-medium px-1.5 py-0.2 rounded-full transition-colors ${
                  activeTab === "schemes" ? "bg-white/20 text-[#dfa164] font-bold" : "bg-white/10 text-[#c8ded0]"
                }`}>
                  {GOVERNMENT_SCHEMES.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("farmers")}
                className={`py-2 px-1 text-xs sm:text-sm font-semibold transition-colors border-b-2 ${
                  activeTab === "farmers"
                    ? "border-[#dfa164] text-[#dfa164] font-bold"
                    : "border-transparent text-[#c8ded0] hover:text-white"
                }`}
              >
                High-Priority Farmers
              </button>
            </nav>

            {/* Right: Actions on Navbar */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleExportCsv}
                className="h-8 px-3.5 border border-white/20 bg-white/10 text-xs font-semibold text-white hover:bg-white/20 rounded-sm transition-colors"
              >
                <span className="hidden sm:inline">Export State CSV</span>
              </button>

              <button
                type="button"
                onClick={handleDisburseTranche}
                className="h-8 px-3.5 bg-[#236338] hover:bg-[#1a4a2b] border border-[#98cfa7]/40 text-white text-xs font-semibold rounded-sm transition-colors"
              >
                <span>+ Disburse Tranche</span>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Notifications */}
      {exportNotification && (
        <div className="fixed bottom-6 right-6 z-50 border border-[#98cfa7] bg-[#eaf5ee] p-3 text-[#236338] text-xs flex items-center gap-3 shadow-md">
          <Check className="h-4 w-4 shrink-0 text-[#236338]" />
          <div>
            <div className="font-bold">{t("alertExportStarted")}</div>
            <div className="text-[11px] text-[#4b6656]">Generated official CSV report based on active state filters.</div>
          </div>
          <button type="button" onClick={() => setExportNotification(false)} className="text-[#6e6255] hover:text-[#1c1917]">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {disburseToast && (
        <div className="fixed bottom-6 right-6 z-50 border border-[#98cfa7] bg-[#eaf5ee] p-3 text-[#236338] text-xs flex items-center gap-3 shadow-md">
          <Check className="h-4 w-4 shrink-0 text-[#236338]" />
          <div>
            <div className="font-bold">Subsidy Tranche Dispatched</div>
            <div className="text-[11px] text-[#4b6656]">Transferred ₹12.4 Cr matching grant to Kurukshetra and Karnal treasury accounts.</div>
          </div>
          <button type="button" onClick={() => setDisburseToast(false)} className="text-[#6e6255] hover:text-[#1c1917]">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">

        {/* ========================================================================= */}
        {/* TAB 1: OVERVIEW — High-Signal Executive Triage */}
        {/* ========================================================================= */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            
            {/* 1. REQUIRES ATTENTION — Top 4 State Actions */}
            <section className="border-b border-[#e5e0d8] pb-7">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#1c1917]">
                  Requires Attention
                </h2>
                <span className="text-[11px] text-[#6e6255]">
                  4 state administrative action items
                </span>
              </div>

              <div className="divide-y divide-[#f0ece5] text-xs">
                {/* Row 1 */}
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#faf8f5] px-2.5 -mx-2.5 transition-colors rounded-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-1 h-5 rounded-full bg-[#b3261e] shrink-0" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#b3261e] shrink-0">6 dark zone blocks</span>
                      <span className="text-[#6e6255]">—</span>
                      <span className="text-[#1c1917] font-medium">Groundwater depletion rate &gt; 1.8 m/yr exceeds critical threshold</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAttentionAction("dark_zones")}
                    className="action-link"
                  >
                    <span>Inspect</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                {/* Row 2 */}
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#faf8f5] px-2.5 -mx-2.5 transition-colors rounded-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-1 h-5 rounded-full bg-[#b3261e] shrink-0" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#b3261e] shrink-0">2,840 farmers</span>
                      <span className="text-[#6e6255]">—</span>
                      <span className="text-[#1c1917] font-medium">Flood irrigation in critical alluvial basin tracts</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAttentionAction("target_farmers")}
                    className="action-link"
                  >
                    <span>Target DSR & Drip</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                {/* Row 3 */}
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#faf8f5] px-2.5 -mx-2.5 transition-colors rounded-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-1 h-5 rounded-full bg-[#b87009] shrink-0" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#b87009] shrink-0">34 subsidy applications</span>
                      <span className="text-[#6e6255]">—</span>
                      <span className="text-[#1c1917] font-medium">Micro-irrigation tranche awaiting state matching share release</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAttentionAction("disburse_grants")}
                    className="action-link"
                  >
                    <span>Disburse</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                {/* Row 4 */}
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#faf8f5] px-2.5 -mx-2.5 transition-colors rounded-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-1 h-5 rounded-full bg-[#1b5e91] shrink-0" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#1b5e91] shrink-0">12 Gram Panchayats</span>
                      <span className="text-[#6e6255]">—</span>
                      <span className="text-[#1c1917] font-medium">Village Water Security Plans submitted for Atal Bhujal incentive</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAttentionAction("review_vwsp")}
                    className="action-link"
                  >
                    <span>Review VWSP</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </section>

            {/* 2. THIS SEASON — Statewide Performance Metric Strip */}
            <section className="border-b border-[#e5e0d8] pb-7">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#6e6255] mb-3">
                Statewide Performance — Kharif 2026 Summary
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-0 lg:divide-x lg:divide-[#e5e0d8] py-1">
                <div className="lg:pr-4">
                  <div className="text-xs text-[#6e6255]">Critical Dark Blocks</div>
                  <div className="text-lg font-bold text-[#b3261e] mt-0.5">
                    {stats.criticalVillages} / {stats.totalVillages} <span className="text-xs font-normal text-[#6e6255]">(50.0%)</span>
                  </div>
                </div>

                <div className="lg:px-4">
                  <div className="text-xs text-[#6e6255]">Watch / Stressed Blocks</div>
                  <div className="text-lg font-bold text-[#b87009] mt-0.5">
                    {stats.watchVillages} / {stats.totalVillages} <span className="text-xs font-normal text-[#6e6255]">(33.3%)</span>
                  </div>
                </div>

                <div className="lg:px-4">
                  <div className="text-xs text-[#6e6255]">Intervention Farmers</div>
                  <div className="text-lg font-bold text-[#1c1917] mt-0.5">
                    {stats.farmersIntervention.toLocaleString()} <span className="text-xs font-normal text-[#6e6255]">Targeted</span>
                  </div>
                </div>

                <div className="lg:px-4">
                  <div className="text-xs text-[#6e6255]">Active Scheme Programs</div>
                  <div className="text-lg font-bold text-[#1b5e91] mt-0.5">
                    {stats.activeSchemes} Schemes <span className="text-xs font-normal text-[#6e6255]">({stats.totalBudget})</span>
                  </div>
                </div>

                <div className="lg:pl-4">
                  <div className="text-xs text-[#6e6255]">State Sustainability Score</div>
                  <div className="text-lg font-bold text-[#236338] mt-0.5">
                    {stats.avgSustainabilityScore} / 100 <span className="text-xs font-normal text-[#236338]">(Grade B+)</span>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. PRIORITY BLOCK DEPLETION (Strictly 5 Columns) */}
            <section className="border-b border-[#e5e0d8] pb-7">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#1c1917]">
                    Priority Block Aquifer Depletion Status
                  </h2>
                  <p className="text-[11px] text-[#6e6255]">
                    Click Inspect to view detailed GIS layer, aquifer strata, and block intervention directives.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("blocks")}
                  className="action-link"
                >
                  <span>View All 12 Blocks</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>

              <div className="overflow-x-auto border border-[#e5e0d8]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#faf8f5] border-b border-[#e5e0d8] text-[11px] font-bold text-[#574d42]">
                    <tr>
                      <th className="px-4 py-2.5">Block / District</th>
                      <th className="px-4 py-2.5">Depth (m bgl)</th>
                      <th className="px-4 py-2.5">Annual Depletion</th>
                      <th className="px-4 py-2.5">Risk Classification</th>
                      <th className="px-4 py-2.5 text-right">Inspect</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f0ece5] bg-white">
                    {VILLAGES_GIS_DATA.slice(0, 6).map((vil) => (
                      <tr
                        key={vil.id}
                        onClick={() => {
                          setSelectedVillage(vil);
                          setActiveTab("gis");
                        }}
                        className="hover:bg-[#faf8f5] transition-colors cursor-pointer"
                      >
                        <td className="px-4 py-3 font-bold text-[#1c1917]">
                          {vil.name} ({vil.district})
                        </td>
                        <td className={`px-4 py-3 font-bold ${vil.risk === "critical" ? "text-[#b3261e]" : "text-[#b87009]"}`}>
                          {vil.depth} m
                        </td>
                        <td className="px-4 py-3 font-medium text-[#b3261e]">
                          {vil.depletionRate}
                        </td>
                        <td className="px-4 py-3">
                          {vil.risk === "critical" ? (
                            <span className="font-bold text-[#b3261e]">● Critical Dark Zone</span>
                          ) : (
                            <span className="font-bold text-[#b87009]">● Watch / Stressed</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedVillage(vil);
                              setActiveTab("gis");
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
            </section>

            {/* 4. RECENT ADMINISTRATIVE DIRECTIVES */}
            <section className="pb-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#6e6255] mb-2.5">
                Recent Administrative Directives & Fund Disbursements
              </div>
              <div className="divide-y divide-[#f0ece5] text-xs">
                <div className="py-2.5 flex items-center justify-between text-[#574d42]">
                  <div>
                    <strong className="text-[#1c1917]">HWRA Notification:</strong> Daytime tube-well pumping ban enforced across Pehowa and Shahabad blocks.
                  </div>
                  <span className="text-[11px] text-[#6e6255] shrink-0 ml-2">4 hours ago</span>
                </div>
                <div className="py-2.5 flex items-center justify-between text-[#574d42]">
                  <div>
                    <strong className="text-[#1c1917]">Matching Grant Disbursed:</strong> ₹18.5 Cr released under PMKSY-PDMC for 1,240 micro-irrigation sets.
                  </div>
                  <span className="text-[11px] text-[#6e6255] shrink-0 ml-2">1 day ago</span>
                </div>
                <div className="py-2.5 flex items-center justify-between text-[#574d42]">
                  <div>
                    <strong className="text-[#1c1917]">DWLR Piezometers Synced:</strong> 42 continuous telemetry recorders online across Kurukshetra and Karnal.
                  </div>
                  <span className="text-[11px] text-[#6e6255] shrink-0 ml-2">3 days ago</span>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: GIS AQUIFER MAP */}
        {/* ========================================================================= */}
        {activeTab === "gis" && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#e5e0d8]">
              <div>
                <h2 className="text-base font-bold text-[#1c1917]">
                  GIS Groundwater Basin Map & Hydrogeological Strata
                </h2>
                <p className="text-xs text-[#6e6255] mt-0.5">
                  Interactive spatial mapping of over-exploited blocks, paleochannel aquifers, and monitoring stations.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={mapDistrictFilter}
                  onChange={(e) => setMapDistrictFilter(e.target.value)}
                  className="border border-[#d5cebf] bg-white px-2.5 py-1.5 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                >
                  <option value="all">All Districts</option>
                  <option value="Kurukshetra">Kurukshetra</option>
                  <option value="Karnal">Karnal</option>
                  <option value="Sirsa">Sirsa</option>
                  <option value="Hisar">Hisar</option>
                  <option value="Ludhiana">Ludhiana (Punjab)</option>
                </select>

                <select
                  value={mapRiskFilter}
                  onChange={(e) => setMapRiskFilter(e.target.value)}
                  className="border border-[#d5cebf] bg-white px-2.5 py-1.5 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                >
                  <option value="all">All Risk Categories</option>
                  <option value="critical">🔴 Critical</option>
                  <option value="watch">🟡 Watch</option>
                  <option value="good">🟢 Good</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* GIS Canvas */}
              <div className="lg:col-span-8 relative border border-[#e5e0d8] bg-[#faf8f5] p-4 flex flex-col justify-between min-h-[420px] overflow-hidden">
                <div className="absolute top-3 left-3 z-20 flex flex-col gap-1 rounded border border-[#e5e0d8] bg-white/95 p-2 text-[11px]">
                  <span className="font-bold text-[#1c1917]">Groundwater Legend</span>
                  <span className="text-[#b3261e] font-semibold">🔴 Critical (&gt;35m Depth)</span>
                  <span className="text-[#b87009] font-semibold">🟠 Watch (20–35m Depth)</span>
                  <span className="text-[#236338] font-semibold">🟢 Stable (&lt;20m Depth)</span>
                </div>

                <div className="w-full h-full flex items-center justify-center py-4">
                  <svg viewBox="100 50 480 280" className="w-full h-full max-h-[380px] select-none">
                    <path
                      d="M 120 70 Q 250 50 400 60 Q 550 70 560 220 Q 400 330 200 320 Q 110 250 120 70 Z"
                      fill="#f0ece5"
                      stroke="#d5cebf"
                      strokeWidth="2"
                      strokeDasharray="4 2"
                    />
                    <path d="M 330 60 Q 380 180 430 310" fill="none" stroke="#91c4e6" strokeWidth="3" opacity="0.8" />
                    <path d="M 130 90 Q 220 180 270 310" fill="none" stroke="#91c4e6" strokeWidth="2.5" strokeDasharray="3 2" opacity="0.6" />

                    {filteredVillages.map((vil) => {
                      const isSelected = selectedVillage?.id === vil.id;
                      const fillColor = vil.risk === "critical" ? "#fdf0ef" : vil.risk === "watch" ? "#fef6e9" : "#eaf5ee";
                      const strokeColor = vil.risk === "critical" ? "#b3261e" : vil.risk === "watch" ? "#b87009" : "#236338";

                      return (
                        <g
                          key={vil.id}
                          onClick={() => setSelectedVillage(vil)}
                          onMouseEnter={() => setHoveredVillage(vil)}
                          onMouseLeave={() => setHoveredVillage(null)}
                          className="cursor-pointer"
                        >
                          <path
                            d={vil.polygon}
                            fill={fillColor}
                            stroke={isSelected ? "#1c1917" : strokeColor}
                            strokeWidth={isSelected ? "3" : "1.5"}
                          />
                          <circle cx={vil.x} cy={vil.y} r={isSelected ? "5.5" : "4"} fill={strokeColor} stroke="#ffffff" strokeWidth="1.5" />
                          <text x={vil.x} y={vil.y - 7} fontSize="10" fontWeight="bold" textAnchor="middle" fill="#1c1917">
                            {vil.name}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div className="text-[10px] text-[#6e6255] text-center italic">
                  Central Ground Water Board (CGWB) & HWRA Hydrogeological Survey Data 2026
                </div>
              </div>

              {/* Village Dossier Panel */}
              <div className="lg:col-span-4 border border-[#e5e0d8] bg-[#faf8f5] p-4 flex flex-col justify-between text-xs">
                <div>
                  <div className="flex items-center justify-between pb-2 border-b border-[#e5e0d8] mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#6e6255]">
                      Block Dossier
                    </span>
                    {selectedVillage.risk === "critical" ? (
                      <span className="font-bold text-[#b3261e]">● Critical</span>
                    ) : (
                      <span className="font-bold text-[#b87009]">● Watch</span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-[#1c1917]">{selectedVillage.name}</h3>
                  <div className="text-xs text-[#6e6255]">{selectedVillage.district} District, {selectedVillage.state}</div>

                  <div className="mt-3 space-y-2 text-xs">
                    <div className="flex justify-between py-1 border-b border-[#f0ece5]">
                      <span className="text-[#6e6255]">Water Depth:</span>
                      <strong className="text-[#1c1917]">{selectedVillage.depth} m bgl</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#f0ece5]">
                      <span className="text-[#6e6255]">Depletion Rate:</span>
                      <strong className="text-[#b3261e]">{selectedVillage.depletionRate}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#f0ece5]">
                      <span className="text-[#6e6255]">Aquifer Layer:</span>
                      <strong className="text-[#1c1917]">{selectedVillage.aquiferType}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#f0ece5]">
                      <span className="text-[#6e6255]">Total Farmers:</span>
                      <strong className="text-[#1c1917]">{selectedVillage.totalFarmers} ({selectedVillage.auditedFarmers} Audited)</strong>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-[#6e6255]">Priority Score:</span>
                      <strong className="text-[#236338]">{selectedVillage.priorityScore} / 100</strong>
                    </div>

                    <div className="pt-2 border-t border-[#f0ece5]">
                      <span className="text-[11px] font-bold text-[#6e6255]">Recommended Mandate:</span>
                      <p className="text-xs font-semibold text-[#236338] mt-0.5">{selectedVillage.recommendedMethod}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-2.5 border-t border-[#e5e0d8]">
                  <button
                    type="button"
                    onClick={() => {
                      setTableDistrictFilter(selectedVillage.district);
                      setSearchTerm(selectedVillage.name);
                      setActiveTab("farmers");
                    }}
                    className="action-link w-full justify-center"
                  >
                    <span>View High-Priority Farmers in {selectedVillage.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: PRIORITY BLOCKS */}
        {/* ========================================================================= */}
        {activeTab === "blocks" && (
          <section className="space-y-4">
            <div className="pb-3 border-b border-[#e5e0d8]">
              <h2 className="text-base font-bold text-[#1c1917]">
                Statewide Priority Blocks Ranking & Aquifer Classification
              </h2>
              <p className="text-xs text-[#6e6255] mt-0.5">
                Priority score derived from depth-to-water, annual drawdown rate, tube-well density, and basmati acreage.
              </p>
            </div>

            <div className="overflow-x-auto border border-[#e5e0d8]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#faf8f5] border-b border-[#e5e0d8] text-[11px] font-bold text-[#574d42]">
                  <tr>
                    <th className="px-3.5 py-2.5">Rank</th>
                    <th className="px-3.5 py-2.5">Block / Village</th>
                    <th className="px-3.5 py-2.5">District</th>
                    <th className="px-3.5 py-2.5">Depth</th>
                    <th className="px-3.5 py-2.5">Depletion</th>
                    <th className="px-3.5 py-2.5">Aquifer Type</th>
                    <th className="px-3.5 py-2.5">Priority Score</th>
                    <th className="px-3.5 py-2.5">Mandated Intervention</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0ece5] bg-white">
                  {[...VILLAGES_GIS_DATA].sort((a, b) => b.priorityScore - a.priorityScore).map((v, idx) => (
                    <tr key={v.id} className="hover:bg-[#faf8f5] transition-colors">
                      <td className="px-3.5 py-3 font-mono font-bold text-[#6e6255]">#{idx + 1}</td>
                      <td className="px-3.5 py-3 font-bold text-[#1c1917]">{v.name}</td>
                      <td className="px-3.5 py-3 text-[#574d42]">{v.district}</td>
                      <td className={`px-3.5 py-3 font-bold ${v.risk === "critical" ? "text-[#b3261e]" : "text-[#b87009]"}`}>{v.depth} m</td>
                      <td className="px-3.5 py-3 text-[#b3261e] font-medium">{v.depletionRate}</td>
                      <td className="px-3.5 py-3 text-[#574d42]">{v.aquiferType}</td>
                      <td className="px-3.5 py-3 font-bold text-[#236338]">{v.priorityScore} / 100</td>
                      <td className="px-3.5 py-3 font-semibold text-[#1c1917]">{v.recommendedMethod}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: SUBSIDY SCHEMES */}
        {/* ========================================================================= */}
        {activeTab === "schemes" && (
          <section className="space-y-4">
            <div className="pb-3 border-b border-[#e5e0d8]">
              <h2 className="text-base font-bold text-[#1c1917]">
                Government Agricultural Schemes & Financial Grant Allocations
              </h2>
              <p className="text-xs text-[#6e6255] mt-0.5">
                Central & State financial assistance programs synchronized across dark zone blocks.
              </p>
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
                      <div><strong>Enrolled Landholders:</strong> {sch.activeEnrolled} active</div>
                    </div>
                  </div>

                  <div className="mt-3.5 pt-2.5 border-t border-[#e5e0d8] flex items-center justify-between">
                    <span className="text-[11px] text-[#6e6255]">State Budget: <strong>{sch.budgetAllocated}</strong></span>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab("farmers");
                        setSearchTerm("");
                        setTableDistrictFilter("all");
                        setTableRiskFilter("all");
                      }}
                      className="action-link"
                    >
                      <span>Filter Target Farmers</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* TAB 5: HIGH-PRIORITY FARMERS */}
        {/* ========================================================================= */}
        {activeTab === "farmers" && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#e5e0d8]">
              <div>
                <h2 className="text-base font-bold text-[#1c1917]">
                  Statewide High-Priority Farmer Registry & Intervention Targeting
                </h2>
                <p className="text-xs text-[#6e6255] mt-0.5">
                  Algorithmic ranking based on Aquifer Stress Score, Crop Evapotranspiration, and Pumping Hours.
                </p>
              </div>

              <button
                type="button"
                onClick={handleExportCsv}
                className="h-8 px-3 border border-[#d5cebf] bg-white text-xs font-semibold text-[#1c1917] hover:bg-[#faf8f5] flex items-center gap-1.5 rounded-sm transition-colors self-start sm:self-auto"
              >
                <Download className="h-3.5 w-3.5 text-[#6e6255]" />
                <span>Export CSV Report</span>
              </button>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs">
              <div className="sm:col-span-5 relative">
                <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#6e6255]" />
                <input
                  type="text"
                  placeholder="Search by Farm ID, Farmer Name, Village..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full border border-[#d5cebf] bg-white py-2 pl-8 pr-2 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3">
                <select
                  value={tableDistrictFilter}
                  onChange={(e) => setTableDistrictFilter(e.target.value)}
                  className="w-full border border-[#d5cebf] bg-white px-2 py-2 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                >
                  <option value="all">All Districts</option>
                  <option value="Kurukshetra">Kurukshetra</option>
                  <option value="Karnal">Karnal</option>
                  <option value="Sirsa">Sirsa</option>
                  <option value="Hisar">Hisar</option>
                  <option value="Ludhiana">Ludhiana</option>
                </select>
              </div>

              <div className="sm:col-span-3">
                <select
                  value={tableRiskFilter}
                  onChange={(e) => setTableRiskFilter(e.target.value)}
                  className="w-full border border-[#d5cebf] bg-white px-2 py-2 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                >
                  <option value="all">All Risk Levels</option>
                  <option value="critical">🔴 Critical (&gt;75 Score)</option>
                  <option value="watch">🟡 Watch (50–75 Score)</option>
                  <option value="good">🟢 Good (&lt;50 Score)</option>
                </select>
              </div>

              <div className="sm:col-span-1">
                {(searchTerm || tableDistrictFilter !== "all" || tableRiskFilter !== "all") && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm("");
                      setTableDistrictFilter("all");
                      setTableRiskFilter("all");
                    }}
                    className="w-full h-full border border-[#d5cebf] bg-white py-2 text-[11px] font-bold text-[#b3261e] hover:bg-[#fdf0ef] transition-colors"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div className="overflow-x-auto border border-[#e5e0d8]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#faf8f5] border-b border-[#e5e0d8] text-[11px] font-bold text-[#574d42]">
                  <tr>
                    <th className="px-3.5 py-2.5">Farm ID</th>
                    <th className="px-3.5 py-2.5">Farmer Name</th>
                    <th className="px-3.5 py-2.5">Village & District</th>
                    <th className="px-3.5 py-2.5">Crop & Land</th>
                    <th className="px-3.5 py-2.5">Stress Score</th>
                    <th className="px-3.5 py-2.5">Priority Rank</th>
                    <th className="px-3.5 py-2.5">Recommended Irrigation</th>
                    <th className="px-3.5 py-2.5">Linked Scheme</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0ece5] bg-white">
                  {paginatedFarmers.map((f) => (
                    <tr key={f.id} className="hover:bg-[#faf8f5] transition-colors">
                      <td className="px-3.5 py-3 font-mono font-bold text-[#1b5e91]">{f.id}</td>
                      <td className="px-3.5 py-3 font-bold text-[#1c1917]">{f.name}</td>
                      <td className="px-3.5 py-3 text-[#574d42]">{f.village}, {f.district}</td>
                      <td className="px-3.5 py-3">
                        <span className="font-semibold text-[#1c1917]">{f.crop}</span>
                        <span className="block text-[10px] text-[#6e6255]">{f.landArea} Acres</span>
                      </td>
                      <td className="px-3.5 py-3">
                        <span className={`font-bold ${f.sustainabilityScore > 75 ? "text-[#b3261e]" : f.sustainabilityScore >= 50 ? "text-[#b87009]" : "text-[#236338]"}`}>
                          {f.sustainabilityScore} / 100
                        </span>
                      </td>
                      <td className="px-3.5 py-3">
                        {f.sustainabilityScore > 75 ? (
                          <span className="font-bold text-[#b3261e]">● HIGH PRIORITY</span>
                        ) : f.sustainabilityScore >= 50 ? (
                          <span className="font-bold text-[#b87009]">● MEDIUM</span>
                        ) : (
                          <span className="font-bold text-[#236338]">● STABLE</span>
                        )}
                      </td>
                      <td className="px-3.5 py-3 font-bold text-[#236338]">{f.recommendedIrrigation}</td>
                      <td className="px-3.5 py-3 font-medium text-[#1c1917]">{f.scheme}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between pt-3 text-xs text-[#6e6255]">
                <span>Page {currentPage} of {totalPages} ({filteredFarmers.length} total farmers)</span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                    className="px-2.5 py-1 border border-[#d5cebf] bg-white text-xs disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                    className="px-2.5 py-1 border border-[#d5cebf] bg-white text-xs disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

      </main>

    </div>
  );
}
