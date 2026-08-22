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
  Users,
  PlusCircle,
  Search,
  Filter,
  Droplets,
  Sprout,
  ShieldCheck,
  MapPin,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Award,
  Clock,
  Layers,
  Wrench,
  Sun,
  Activity,
  History,
  X,
  Check
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

export function VillageLeaderDashboard() {
  const { t } = useLanguage();
  const { currentUser } = useAuthRole();

  // Village context
  const villageData = VILLAGES_GIS_DATA[0]; // Kirmach Village, Kurukshetra
  const perfMetrics = VILLAGE_PERFORMANCE_METRICS.kirmach;

  // Local state for farmer records
  const [farmers, setFarmers] = useState(INITIAL_FARMERS_DATA);

  // Table filters
  const [searchTerm, setSearchTerm] = useState("");
  const [cropFilter, setCropFilter] = useState("all");
  const [riskFilter, setRiskFilter] = useState("all");

  // Add / Update Seasonal Record Modal State
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newFarmerName, setNewFarmerName] = useState("");
  const [newCrop, setNewCrop] = useState("Rice (Paddy)");
  const [newLandArea, setNewLandArea] = useState(3.5);
  const [newSeason, setNewSeason] = useState("Kharif 2026");
  const [newCurrentIrrig, setNewCurrentIrrig] = useState("Flood Irrigation");
  const [newBorewellDepth, setNewBorewellDepth] = useState(38);
  const [addNotification, setAddNotification] = useState(false);

  // Farmer Detail Modal
  const [inspectedFarmer, setInspectedFarmer] = useState(null);

  // Filtered farmers
  const filteredFarmers = useMemo(() => {
    return farmers.filter((f) => {
      const matchSearch =
        f.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.name.toLowerCase().includes(searchTerm.toLowerCase());

      const matchCrop = cropFilter === "all" || f.crop.toLowerCase().includes(cropFilter.toLowerCase());
      const matchRisk = riskFilter === "all" || f.groundwaterRisk === riskFilter;

      return matchSearch && matchCrop && matchRisk;
    });
  }, [farmers, searchTerm, cropFilter, riskFilter]);

  // Handle Add New Farmer Record (Preserving Historical Logs)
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
    <div className="min-h-screen bg-[#fcfaf6] text-[#2e1f10] pb-20">
      
      {/* Top Banner */}
      <div className="border-b border-[#e5dcce] bg-white px-4 sm:px-6 lg:px-8 py-6 shadow-2xs">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2d7a46] text-white">
                <Users className="h-4 w-4" />
              </span>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#2e1f10]">
                {t("villageDashTitle")}
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-[#63503e] mt-1">
              {villageData.name} Gram Panchayat ({villageData.district} District) · {t("villageDashSubtitle")}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={() => setAddModalOpen(true)}
              className="gap-2 bg-[#2d7a46] hover:bg-[#236338] text-white font-bold text-xs sm:text-sm rounded-lg shadow-xs"
            >
              <PlusCircle className="h-4 w-4" />
              <span>{t("btnAddFarmer")}</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Success Notification Toast */}
      {addNotification && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl border-2 border-[#98cfa7] bg-[#eaf5ee] p-4 shadow-xl text-[#236338] flex items-center gap-3 animate-in slide-in-from-bottom-5">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-[#2d7a46]" />
          <div>
            <div className="text-sm font-bold">{t("alertFarmerAddedTitle")}</div>
            <div className="text-xs text-[#63503e]">{t("alertFarmerAddedDesc")}</div>
          </div>
          <button
            type="button"
            onClick={() => setAddNotification(false)}
            className="ml-2 text-[#63503e] hover:text-[#2e1f10]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Live Interactive Recommendation Engine Component */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-6">
        <AreaLookupPanel titleOverride="🌾 Village Chief Groundwater & Irrigation Decision Engine" />
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Compact Workflow Status */}
        <WorkflowBanner compact={true} />

        {/* 1. Village Performance Score & Adoption Metrics */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          
          <div className="rounded-xl border border-[#98cfa7] bg-[#eaf5ee] p-4 shadow-2xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#236338]">
              {t("villageCardScore")}
            </span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl sm:text-3xl font-black text-[#236338]">
                {perfMetrics.sustainabilityScore}
              </span>
              <span className="text-xs font-bold text-[#2d7a46]">({perfMetrics.grade})</span>
            </div>
            <div className="text-[11px] text-[#63503e] mt-1">
              Aquifer Recovery Index
            </div>
          </div>

          <div className="rounded-xl border border-[#d8c8af] bg-white p-4 shadow-2xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#63503e]">
              {t("villageCardAdopting")}
            </span>
            <div className="text-2xl sm:text-3xl font-black text-[#2d7a46] mt-2">
              {perfMetrics.adoptingFarmers} / {perfMetrics.totalFarmers}
            </div>
            <div className="text-[11px] text-[#236338] mt-1 font-semibold">
              {perfMetrics.adoptionRate} Adoption Rate
            </div>
          </div>

          <div className="rounded-xl border border-[#d8c8af] bg-white p-4 shadow-2xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#63503e]">
              {t("villageCardAudited")}
            </span>
            <div className="text-2xl sm:text-3xl font-black text-[#1b5e91] mt-2">
              {perfMetrics.successfulAudits}
            </div>
            <div className="text-[11px] text-[#154c79] mt-1 font-semibold">
              Verified by Field Auditor
            </div>
          </div>

          <div className="rounded-xl border border-[#d8c8af] bg-white p-4 shadow-2xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#63503e]">
              {t("villageCardCompliance")}
            </span>
            <div className="text-2xl sm:text-3xl font-black text-[#b87009] mt-2">
              {perfMetrics.complianceRate}
            </div>
            <div className="text-[11px] text-[#63503e] mt-1">
              Active Subsidy Adherence
            </div>
          </div>

          <div className="rounded-xl border border-[#91c4e6] bg-[#e9f2f8] p-4 shadow-2xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#154c79]">
              {t("villageCardWaterSaved")}
            </span>
            <div className="text-2xl sm:text-3xl font-black text-[#1b5e91] mt-2">
              18.4 <span className="text-sm font-bold">Lakh L</span>
            </div>
            <div className="text-[11px] text-[#154c79] mt-1 font-semibold">
              Conserved this Season
            </div>
          </div>

        </section>

        {/* 2. Local Village Groundwater GIS Monitor */}
        <section className="rounded-2xl border-2 border-[#d8c8af] bg-white p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#ede3d4]">
            <div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-[#2d7a46]" />
                <h2 className="text-xl sm:text-2xl font-bold text-[#2e1f10]">
                  {t("villageGisTitle")} — {villageData.name}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#63503e] mt-0.5">
                {t("villageGisSubtitle")}
              </p>
            </div>

            {/* Visual 3-Level System */}
            <div className="flex items-center gap-2">
              <StatusBadge status="critical" size="sm" />
              <StatusBadge status="watch" size="sm" />
              <StatusBadge status="good" size="sm" />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Ward 1 */}
            <div className="rounded-xl border-2 border-[#f3a5a0] bg-[#fdf0ef] p-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#2e1f10] text-sm">Central Fields & Mandi Ward</span>
                <span className="h-3 w-3 rounded-full bg-[#b3261e]" />
              </div>
              <div className="text-2xl font-black text-[#b3261e] mt-2">42 meters</div>
              <p className="text-xs text-[#63503e] mt-1">
                🔴 <span className="font-bold text-[#b3261e]">Critical:</span> Deep aquifer drawdown due to summer paddy. Drip compulsory.
              </p>
            </div>

            {/* Ward 2 */}
            <div className="rounded-xl border-2 border-[#f3a5a0] bg-[#fdf0ef] p-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#2e1f10] text-sm">West Tubewell Cluster</span>
                <span className="h-3 w-3 rounded-full bg-[#b3261e]" />
              </div>
              <div className="text-2xl font-black text-[#b3261e] mt-2">39 meters</div>
              <p className="text-xs text-[#63503e] mt-1">
                🔴 <span className="font-bold text-[#b3261e]">Critical:</span> Heavy continuous pumping. Laser leveling recommended.
              </p>
            </div>

            {/* Ward 3 */}
            <div className="rounded-xl border-2 border-[#f3cc8a] bg-[#fef6e9] p-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#2e1f10] text-sm">East Canal Feeder Zone</span>
                <span className="h-3 w-3 rounded-full bg-[#b87009]" />
              </div>
              <div className="text-2xl font-black text-[#b87009] mt-2">34 meters</div>
              <p className="text-xs text-[#63503e] mt-1">
                🟡 <span className="font-bold text-[#b87009]">Watch:</span> Moderate recharge from canal seepage. Water carefully.
              </p>
            </div>

          </div>
        </section>

        {/* 3. Irrigation Advisory Engine */}
        <section className="rounded-2xl border-2 border-[#d8c8af] bg-white p-6 shadow-sm">
          <div className="pb-6 border-b border-[#ede3d4]">
            <div className="flex items-center gap-2">
              <Sprout className="h-5 w-5 text-[#2d7a46]" />
              <h2 className="text-xl sm:text-2xl font-bold text-[#2e1f10]">
                {t("villageAdvisoryTitle")}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#63503e] mt-0.5">
              {t("villageAdvisorySubtitle")}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ADVISORY_RULES.map((adv) => (
              <div
                key={adv.id}
                className="flex flex-col justify-between rounded-xl border border-[#d8c8af] bg-[#fcfaf6] p-5 shadow-2xs hover:border-[#2d7a46] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#2e1f10] bg-[#ede3d4] px-2 py-0.5 rounded">
                      Crop: {adv.crop}
                    </span>
                    <StatusBadge status={adv.risk} size="sm" />
                  </div>

                  <div className="mt-2 text-xs text-[#63503e]">
                    Current Practice: <span className="font-bold text-[#b3261e]">{adv.current}</span>
                  </div>

                  <div className="mt-3 p-3 rounded-lg bg-[#eaf5ee] border border-[#98cfa7]">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#236338] block">
                      Recommended Method:
                    </span>
                    <span className="text-xs font-black text-[#236338]">
                      {adv.recommended}
                    </span>
                  </div>

                  <p className="text-xs text-[#63503e] mt-3 leading-relaxed">
                    {adv.reason}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#ede3d4] space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#63503e]">{t("villageAdvisoryExpectedSaving")}:</span>
                    <span className="font-bold text-[#236338]">{adv.waterSaving}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#63503e]">Mapped Scheme:</span>
                    <span className="font-bold text-[#1b5e91]">{adv.scheme}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Scheme Recommendation & Farm Machinery Subsidies */}
        <section className="rounded-2xl border-2 border-[#d8c8af] bg-white p-6 shadow-sm">
          <div className="pb-6 border-b border-[#ede3d4]">
            <div className="flex items-center gap-2">
              <Wrench className="h-5 w-5 text-[#b87009]" />
              <h2 className="text-xl sm:text-2xl font-bold text-[#2e1f10]">
                {t("villageSchemeTitle")} & Farm Machinery Subsidies
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#63503e] mt-0.5">
              {t("villageSchemeSubtitle")} · {t("villageMachineryNote")}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Scheme 1 */}
            <div className="rounded-xl border border-[#98cfa7] bg-[#eaf5ee] p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold bg-white px-2 py-0.5 rounded text-[#236338] border border-[#98cfa7]">
                    Micro-Irrigation (PMKSY / MICADA)
                  </span>
                  <span className="text-xs font-bold text-[#236338]">85% Subsidy</span>
                </div>
                <h3 className="text-base font-bold text-[#2e1f10]">
                  Drip & Sprinkler Irrigation Setup
                </h3>
                <p className="text-xs text-[#63503e] mt-1.5 leading-relaxed">
                  Direct financial subsidy for lateral drip lines, screen filters, venturi units, and automatic valves. Up to ₹45,000 assistance per acre.
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#98cfa7]/40 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#236338]">Eligibility: All small & marginal landholders</span>
                <Button size="sm" className="bg-[#2d7a46] hover:bg-[#236338] text-white text-xs font-bold">
                  {t("btnApplyScheme")}
                </Button>
              </div>
            </div>

            {/* Scheme 2: Farm Machinery (SMAM) */}
            <div className="rounded-xl border border-[#f3cc8a] bg-[#fef6e9] p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold bg-white px-2 py-0.5 rounded text-[#b87009] border border-[#f3cc8a]">
                    SMAM Machinery Subsidy
                  </span>
                  <span className="text-xs font-bold text-[#b87009]">50% Subsidy</span>
                </div>
                <h3 className="text-base font-bold text-[#2e1f10]">
                  Laser Land Leveler & Direct Seeded Rice (DSR) Machines
                </h3>
                <p className="text-xs text-[#63503e] mt-1.5 leading-relaxed">
                  Financial assistance for precision laser levelers and tractor-mounted DSR seeders to eliminate flat flooded puddling.
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#f3cc8a]/40 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#b87009]">Subsidy up to ₹1.50 Lakh per unit</span>
                <Button size="sm" className="bg-[#b87009] hover:bg-[#965c07] text-white text-xs font-bold">
                  {t("btnApplyScheme")}
                </Button>
              </div>
            </div>

          </div>
        </section>

        {/* 5. Village Farmer Database & Seasonal Records Section */}
        <section className="rounded-2xl border-2 border-[#d8c8af] bg-white p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#ede3d4]">
            <div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-[#2d7a46]" />
                <h2 className="text-xl sm:text-2xl font-bold text-[#2e1f10]">
                  {t("villageFarmerDbTitle")}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#63503e] mt-0.5">
                {t("villageFarmerDbSubtitle")}
              </p>
            </div>

            <Button
              onClick={() => setAddModalOpen(true)}
              size="sm"
              className="bg-[#2d7a46] hover:bg-[#236338] text-white font-bold text-xs"
            >
              <PlusCircle className="h-4 w-4 mr-1.5" />
              {t("btnAddFarmer")}
            </Button>
          </div>

          {/* Search & Filters */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#63503e]" />
              <input
                type="text"
                placeholder={t("searchPlaceholder")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-[#d8c8af] bg-[#fcfaf6] py-1.5 pl-9 pr-3 text-xs font-semibold text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none"
              />
            </div>

            <select
              value={cropFilter}
              onChange={(e) => setCropFilter(e.target.value)}
              className="rounded-lg border border-[#d8c8af] bg-[#fcfaf6] px-3 py-1.5 text-xs font-bold text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none"
            >
              <option value="all">{t("filterCrop")}</option>
              <option value="Rice">Rice (Paddy)</option>
              <option value="Wheat">Wheat</option>
              <option value="Cotton">Cotton</option>
              <option value="Mustard">Mustard</option>
              <option value="Vegetables">Vegetables</option>
            </select>

            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="rounded-lg border border-[#d8c8af] bg-[#fcfaf6] px-3 py-1.5 text-xs font-bold text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none"
            >
              <option value="all">{t("filterRisk")}</option>
              <option value="critical">🔴 Critical Risk</option>
              <option value="watch">🟡 Watch</option>
              <option value="good">🟢 Good</option>
            </select>
          </div>

          {/* Table */}
          <div className="mt-6 overflow-x-auto rounded-xl border border-[#d8c8af]">
            <table className="w-full text-left text-xs text-[#2e1f10]">
              <thead className="bg-[#ede3d4] uppercase text-[11px] font-bold text-[#63503e] border-b border-[#d8c8af]">
                <tr>
                  <th className="px-3.5 py-3">{t("villageColFarmId")}</th>
                  <th className="px-3.5 py-3">{t("villageColFarmerName")}</th>
                  <th className="px-3.5 py-3">{t("villageColCrop")}</th>
                  <th className="px-3.5 py-3">{t("villageColLandArea")}</th>
                  <th className="px-3.5 py-3">{t("villageColSeason")}</th>
                  <th className="px-3.5 py-3">{t("villageColCurrentIrrig")}</th>
                  <th className="px-3.5 py-3">{t("villageColRisk")}</th>
                  <th className="px-3.5 py-3">{t("villageColRecIrrig")}</th>
                  <th className="px-3.5 py-3">{t("villageColScheme")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ede3d4] bg-white font-medium">
                {filteredFarmers.map((f) => (
                  <tr
                    key={f.id}
                    onClick={() => setInspectedFarmer(f)}
                    className="hover:bg-[#fcfaf6] transition-colors cursor-pointer"
                  >
                    <td className="px-3.5 py-3 font-bold font-mono text-[#1b5e91]">
                      {f.id}
                    </td>
                    <td className="px-3.5 py-3 font-bold text-[#2e1f10]">
                      {f.name}
                    </td>
                    <td className="px-3.5 py-3">{f.crop}</td>
                    <td className="px-3.5 py-3">{f.landArea} Acres</td>
                    <td className="px-3.5 py-3 text-[#63503e]">{f.season}</td>
                    <td className="px-3.5 py-3 text-[#63503e]">{f.currentIrrigation}</td>
                    <td className="px-3.5 py-3">
                      <StatusBadge status={f.groundwaterRisk} size="sm" />
                    </td>
                    <td className="px-3.5 py-3 font-bold text-[#236338] max-w-[200px]">
                      {f.recommendedIrrigation}
                    </td>
                    <td className="px-3.5 py-3">
                      <span className="inline-flex rounded bg-[#eaf5ee] border border-[#98cfa7] px-2 py-0.5 text-[11px] font-bold text-[#236338]">
                        {f.scheme}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </main>

      {/* 6. Add / Update Seasonal Farmer Information Modal */}
      {addModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg rounded-2xl border-2 border-[#d8c8af] bg-[#fcfaf6] p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#ede3d4]">
              <div>
                <h3 className="text-lg font-bold text-[#2e1f10]">
                  {t("villageModalAddTitle")}
                </h3>
                <p className="text-xs text-[#63503e]">
                  {t("villageModalAddSubtitle")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="rounded-full p-1.5 text-[#63503e] hover:bg-[#ede3d4]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddNewFarmerSubmit} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-[#2e1f10] mb-1">
                  {t("villageModalName")}
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Balwinder Singh"
                  value={newFarmerName}
                  onChange={(e) => setNewFarmerName(e.target.value)}
                  className="w-full rounded-lg border border-[#d8c8af] bg-white p-2.5 text-xs text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#2e1f10] mb-1">
                    {t("villageModalCrop")}
                  </label>
                  <select
                    value={newCrop}
                    onChange={(e) => setNewCrop(e.target.value)}
                    className="w-full rounded-lg border border-[#d8c8af] bg-white p-2.5 text-xs text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none"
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
                  <label className="block font-bold text-[#2e1f10] mb-1">
                    {t("villageModalLand")}
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={newLandArea}
                    onChange={(e) => setNewLandArea(e.target.value)}
                    className="w-full rounded-lg border border-[#d8c8af] bg-white p-2.5 text-xs text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#2e1f10] mb-1">
                    {t("villageModalSeason")}
                  </label>
                  <select
                    value={newSeason}
                    onChange={(e) => setNewSeason(e.target.value)}
                    className="w-full rounded-lg border border-[#d8c8af] bg-white p-2.5 text-xs text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none"
                  >
                    <option value="Kharif 2026">Kharif 2026</option>
                    <option value="Rabi 2025-26">Rabi 2025-26</option>
                    <option value="Zaid / Summer 2026">Zaid / Summer 2026</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#2e1f10] mb-1">
                    {t("villageModalBorewellDepth")}
                  </label>
                  <input
                    type="number"
                    value={newBorewellDepth}
                    onChange={(e) => setNewBorewellDepth(e.target.value)}
                    className="w-full rounded-lg border border-[#d8c8af] bg-white p-2.5 text-xs text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#2e1f10] mb-1">
                  {t("villageModalCurrentIrrigation")}
                </label>
                <select
                  value={newCurrentIrrig}
                  onChange={(e) => setNewCurrentIrrig(e.target.value)}
                  className="w-full rounded-lg border border-[#d8c8af] bg-white p-2.5 text-xs text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none"
                >
                  <option value="Flood Irrigation">Flood Irrigation (Canal / Tubewell)</option>
                  <option value="Tube-well Flood">Continuous Tubewell Flooding</option>
                  <option value="Furrow Irrigation">Furrow Irrigation</option>
                  <option value="Drip Irrigation">Drip Irrigation (Existing)</option>
                </select>
              </div>

              <div className="mt-5 pt-4 border-t border-[#ede3d4] flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setAddModalOpen(false)}
                  className="border-[#d8c8af]"
                >
                  {t("btnCancel")}
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  className="bg-[#2d7a46] hover:bg-[#236338] text-white font-bold"
                >
                  {t("btnSave")}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 7. Historical Records Inspection Modal */}
      {inspectedFarmer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg rounded-2xl border-2 border-[#d8c8af] bg-[#fcfaf6] p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#ede3d4]">
              <div>
                <span className="text-xs font-bold text-[#63503e]">Farmer Profile & Seasonal History</span>
                <h3 className="text-xl font-bold text-[#2e1f10]">{inspectedFarmer.name} ({inspectedFarmer.id})</h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectedFarmer(null)}
                className="rounded-full p-1.5 text-[#63503e] hover:bg-[#ede3d4]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2 p-3 rounded-xl border border-[#d8c8af] bg-white">
                <div><span className="text-[#63503e]">Crop:</span> <span className="font-bold">{inspectedFarmer.crop}</span></div>
                <div><span className="text-[#63503e]">Land:</span> <span className="font-bold">{inspectedFarmer.landArea} Acres</span></div>
                <div><span className="text-[#63503e]">Current Method:</span> <span className="font-bold text-[#b3261e]">{inspectedFarmer.currentIrrigation}</span></div>
                <div><span className="text-[#63503e]">Recommended:</span> <span className="font-bold text-[#236338]">{inspectedFarmer.recommendedIrrigation}</span></div>
              </div>

              <div>
                <span className="font-bold text-[#2e1f10] flex items-center gap-1.5 mb-2">
                  <History className="h-4 w-4 text-[#2d7a46]" />
                  Historical Seasonal Records (Retained Chronologically):
                </span>

                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {inspectedFarmer.historicalLogs && inspectedFarmer.historicalLogs.length > 0 ? (
                    inspectedFarmer.historicalLogs.map((log, i) => (
                      <div key={i} className="p-2.5 rounded-lg border border-[#ede3d4] bg-white flex justify-between items-center">
                        <div>
                          <div className="font-bold text-[#2e1f10]">{log.season} — {log.crop}</div>
                          <div className="text-[11px] text-[#63503e]">Method: {log.method}</div>
                        </div>
                        <span className="text-[11px] font-semibold text-[#2d7a46] bg-[#eaf5ee] px-2 py-0.5 rounded">
                          {log.audit || "Logged"}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="p-3 text-center text-xs text-[#63503e] bg-white rounded-lg border border-[#ede3d4]">
                      No previous season logs found. Initial cycle active.
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-[#ede3d4] flex justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setInspectedFarmer(null)}
                className="border-[#d8c8af]"
              >
                {t("btnClose")}
              </Button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

