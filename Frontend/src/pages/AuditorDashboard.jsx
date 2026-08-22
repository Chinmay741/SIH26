import React, { useState, useMemo } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useAuthRole } from "../context/AuthRoleContext";
import { INITIAL_FARMERS_DATA } from "../lib/platformData";
import {
  ClipboardCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  Search,
  Download,
  Check,
  X,
  Eye,
  Camera,
  MapPin,
  FileCheck,
  ArrowRight,
  Send,
  Plus
} from "lucide-react";

export function AuditorDashboard() {
  const { t } = useLanguage();
  const { currentUser } = useAuthRole();

  // Working state for farmer audits (allows live in-memory updates)
  const [farmersList, setFarmersList] = useState(INITIAL_FARMERS_DATA);

  // Active view tab: 'overview' | 'queue' | 'verified' | 'log'
  const [activeTab, setActiveTab] = useState("overview");

  // Filters for Queue & Verified tabs
  const [searchTerm, setSearchTerm] = useState("");
  const [villageFilter, setVillageFilter] = useState("all");
  const [cropFilter, setCropFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Selected Farmer for Detail Inspection Modal
  const [selectedFarmer, setSelectedFarmer] = useState(null);
  const [modalNotes, setModalNotes] = useState("");
  const [modalAdoption, setModalAdoption] = useState("yes");

  // Audit submission toast
  const [submitToast, setSubmitToast] = useState(false);

  // Dynamic status change handler
  const handleVerifyAction = (farmId, newStatus) => {
    setFarmersList((prev) =>
      prev.map((f) => {
        if (f.id === farmId) {
          return {
            ...f,
            adoptionStatus: newStatus,
            auditDate: new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric"
            }),
            verifiedBy: currentUser?.name || "Er. Rajesh Verma (Auditor)",
          };
        }
        return f;
      })
    );
  };

  // Open modal with prefilled data
  const handleOpenDetailModal = (farmer) => {
    setSelectedFarmer(farmer);
    setModalNotes(farmer.auditorNotes || "");
    setModalAdoption(farmer.adoptionStatus || "yes");
  };

  // Save changes from modal
  const handleSaveModalRecord = () => {
    if (!selectedFarmer) return;
    setFarmersList((prev) =>
      prev.map((f) => {
        if (f.id === selectedFarmer.id) {
          return {
            ...f,
            adoptionStatus: modalAdoption,
            auditorNotes: modalNotes,
            auditDate: new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric"
            }),
            verifiedBy: currentUser?.name || "Er. Rajesh Verma (Auditor)",
          };
        }
        return f;
      })
    );
    setSelectedFarmer(null);
  };

  // Filtered farmers list
  const filteredFarmers = useMemo(() => {
    return farmersList.filter((f) => {
      const matchSearch =
        f.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.village.toLowerCase().includes(searchTerm.toLowerCase());

      const matchVillage = villageFilter === "all" || f.village.toLowerCase() === villageFilter.toLowerCase();
      const matchCrop = cropFilter === "all" || f.crop.toLowerCase().includes(cropFilter.toLowerCase());
      const matchStatus = statusFilter === "all" || f.adoptionStatus === statusFilter;

      return matchSearch && matchVillage && matchCrop && matchStatus;
    });
  }, [farmersList, searchTerm, villageFilter, cropFilter, statusFilter]);

  // Dynamic Audit Statistics
  const stats = useMemo(() => {
    const total = farmersList.length;
    const yesCount = farmersList.filter((f) => f.adoptionStatus === "yes").length;
    const noCount = farmersList.filter((f) => f.adoptionStatus === "no").length;
    const partialCount = farmersList.filter((f) => f.adoptionStatus === "partial").length;
    const pendingCount = farmersList.filter((f) => f.adoptionStatus === "pending").length;
    const verifiedTotal = yesCount + noCount + partialCount;

    return {
      total,
      verified: verifiedTotal,
      pending: pendingCount,
      yes: yesCount,
      no: noCount,
      partial: partialCount,
      complianceRate: total > 0 ? Math.round((yesCount / total) * 100) : 0
    };
  }, [farmersList]);

  const handleSubmitBatch = () => {
    setSubmitToast(true);
    setTimeout(() => setSubmitToast(false), 4500);
  };

  const handleAttentionAction = (actionKey) => {
    if (actionKey === "unverified_critical") {
      setStatusFilter("pending");
      setVillageFilter("all");
      setCropFilter("all");
      setSearchTerm("");
      setActiveTab("queue");
    } else if (actionKey === "non_compliance") {
      setStatusFilter("no");
      setVillageFilter("all");
      setCropFilter("all");
      setSearchTerm("");
      setActiveTab("queue");
    } else if (actionKey === "partial_install") {
      setStatusFilter("partial");
      setVillageFilter("all");
      setCropFilter("all");
      setSearchTerm("");
      setActiveTab("queue");
    } else if (actionKey === "submit_batch") {
      handleSubmitBatch();
    }
  };

  const resetAllFilters = () => {
    setSearchTerm("");
    setVillageFilter("all");
    setCropFilter("all");
    setStatusFilter("all");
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
                onClick={() => setActiveTab("queue")}
                className={`flex items-center gap-1.5 py-2 px-1 text-xs sm:text-sm font-semibold transition-colors border-b-2 ${
                  activeTab === "queue"
                    ? "border-[#dfa164] text-[#dfa164] font-bold"
                    : "border-transparent text-[#c8ded0] hover:text-white"
                }`}
              >
                <span>Verification Queue</span>
                <span className={`text-[10px] font-medium px-1.5 py-0.2 rounded-full transition-colors ${
                  activeTab === "queue" ? "bg-white/20 text-[#dfa164] font-bold" : "bg-white/10 text-[#c8ded0]"
                }`}>
                  {stats.pending}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("verified")}
                className={`flex items-center gap-1.5 py-2 px-1 text-xs sm:text-sm font-semibold transition-colors border-b-2 ${
                  activeTab === "verified"
                    ? "border-[#dfa164] text-[#dfa164] font-bold"
                    : "border-transparent text-[#c8ded0] hover:text-white"
                }`}
              >
                <span>Verified Records</span>
                <span className={`text-[10px] font-medium px-1.5 py-0.2 rounded-full transition-colors ${
                  activeTab === "verified" ? "bg-white/20 text-[#dfa164] font-bold" : "bg-white/10 text-[#c8ded0]"
                }`}>
                  {stats.verified}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("log")}
                className={`py-2 px-1 text-xs sm:text-sm font-semibold transition-colors border-b-2 ${
                  activeTab === "log"
                    ? "border-[#dfa164] text-[#dfa164] font-bold"
                    : "border-transparent text-[#c8ded0] hover:text-white"
                }`}
              >
                Inspection Log
              </button>
            </nav>

            {/* Right: Actions on Navbar */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleSubmitBatch}
                className="h-8 px-3.5 bg-[#236338] hover:bg-[#1a4a2b] border border-[#98cfa7]/40 text-white text-xs font-semibold rounded-sm transition-colors"
              >
                <span>Submit Batch Sync</span>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Success Notification Toast */}
      {submitToast && (
        <div className="fixed bottom-6 right-6 z-50 border border-[#98cfa7] bg-[#eaf5ee] p-3 text-[#236338] text-xs flex items-center gap-3 shadow-md">
          <Check className="h-4 w-4 shrink-0 text-[#236338]" />
          <div>
            <div className="font-bold">{t("alertAuditSavedTitle")}</div>
            <div className="text-[11px] text-[#4b6656]">{t("alertAuditSavedDesc")}</div>
          </div>
          <button
            type="button"
            onClick={() => setSubmitToast(false)}
            className="text-[#6e6255] hover:text-[#1c1917]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">

        {/* ========================================================================= */}
        {/* TAB 1: OVERVIEW — High-Signal Triage for Field Auditor */}
        {/* ========================================================================= */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            
            {/* 1. REQUIRES ATTENTION — Top 4 Audit Action Items */}
            <section className="border-b border-[#e5e0d8] pb-7">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#1c1917]">
                  Requires Attention
                </h2>
                <span className="text-[11px] text-[#6e6255]">
                  4 operational field actions
                </span>
              </div>

              <div className="divide-y divide-[#f0ece5] text-xs">
                {/* Row 1: Unverified plots */}
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#faf8f5] px-2.5 -mx-2.5 transition-colors rounded-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-1 h-5 rounded-full bg-[#b3261e] shrink-0" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#b3261e] shrink-0">12 plots</span>
                      <span className="text-[#6e6255]">—</span>
                      <span className="text-[#1c1917] font-medium">Critical zone unverified flood irrigation</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAttentionAction("unverified_critical")}
                    className="action-link"
                  >
                    <span>Inspect</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                {/* Row 2: Non-compliance */}
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#faf8f5] px-2.5 -mx-2.5 transition-colors rounded-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-1 h-5 rounded-full bg-[#b3261e] shrink-0" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#b3261e] shrink-0">4 warnings</span>
                      <span className="text-[#6e6255]">—</span>
                      <span className="text-[#1c1917] font-medium">Equipment delivered but flood pump active</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAttentionAction("non_compliance")}
                    className="action-link"
                  >
                    <span>Review</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                {/* Row 3: Partial installations */}
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#faf8f5] px-2.5 -mx-2.5 transition-colors rounded-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-1 h-5 rounded-full bg-[#b87009] shrink-0" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#b87009] shrink-0">6 partial</span>
                      <span className="text-[#6e6255]">—</span>
                      <span className="text-[#1c1917] font-medium">Farm pond excavated, drip connecting valve pending</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAttentionAction("partial_install")}
                    className="action-link"
                  >
                    <span>Re-audit</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                {/* Row 4: Submit Batch */}
                <div className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#faf8f5] px-2.5 -mx-2.5 transition-colors rounded-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-1 h-5 rounded-full bg-[#1b5e91] shrink-0" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#1b5e91] shrink-0">28 submissions</span>
                      <span className="text-[#6e6255]">—</span>
                      <span className="text-[#1c1917] font-medium">Verified on-site, ready for state MIS batch transmission</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAttentionAction("submit_batch")}
                    className="action-link"
                  >
                    <span>Submit batch</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </section>

            {/* 2. THIS SEASON — Audit Progress Metric Strip */}
            <section className="border-b border-[#e5e0d8] pb-7">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#6e6255] mb-3">
                This Season — Field Verification Progress
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-0 lg:divide-x lg:divide-[#e5e0d8] py-1">
                <div className="lg:pr-4">
                  <div className="text-xs text-[#6e6255]">Assigned Plots</div>
                  <div className="text-lg font-bold text-[#1c1917] mt-0.5">
                    {stats.total} <span className="text-xs font-normal text-[#6e6255]">Plots</span>
                  </div>
                </div>

                <div className="lg:px-4">
                  <div className="text-xs text-[#6e6255]">Verified On-Site</div>
                  <div className="text-lg font-bold text-[#236338] mt-0.5">
                    {stats.verified} <span className="text-xs font-normal text-[#6e6255]">({Math.round((stats.verified / stats.total) * 100)}%)</span>
                  </div>
                </div>

                <div className="lg:px-4">
                  <div className="text-xs text-[#6e6255]">Pending Visits</div>
                  <div className="text-lg font-bold text-[#b87009] mt-0.5">
                    {stats.pending} <span className="text-xs font-normal text-[#6e6255]">Plots</span>
                  </div>
                </div>

                <div className="lg:px-4">
                  <div className="text-xs text-[#6e6255]">Full Drip Adoption</div>
                  <div className="text-lg font-bold text-[#236338] mt-0.5">
                    {stats.yes} <span className="text-xs font-normal text-[#236338]">✓ Confirmed</span>
                  </div>
                </div>

                <div className="lg:px-4">
                  <div className="text-xs text-[#6e6255]">Non-Compliance</div>
                  <div className="text-lg font-bold text-[#b3261e] mt-0.5">
                    {stats.no} <span className="text-xs font-normal text-[#b3261e]">✕ Flagged</span>
                  </div>
                </div>

                <div className="lg:pl-4">
                  <div className="text-xs text-[#6e6255]">In-Progress / Partial</div>
                  <div className="text-lg font-bold text-[#1b5e91] mt-0.5">
                    {stats.partial} <span className="text-xs font-normal text-[#6e6255]">Plots</span>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. PRIORITY FIELD INSPECTIONS TABLE (Strictly 5 Columns) */}
            <section className="border-b border-[#e5e0d8] pb-7">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#1c1917]">
                    Priority Field Inspection Queue
                  </h2>
                  <p className="text-[11px] text-[#6e6255]">
                    Click Inspect to record geotagged photos, flow-rate tests, and verification notes.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("queue")}
                  className="action-link"
                >
                  <span>Full Verification Queue</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>

              <div className="overflow-x-auto border border-[#e5e0d8]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#faf8f5] border-b border-[#e5e0d8] text-[11px] font-bold text-[#574d42]">
                    <tr>
                      <th className="px-4 py-2.5">Farm ID</th>
                      <th className="px-4 py-2.5">Farmer & Village</th>
                      <th className="px-4 py-2.5">Crop & Land</th>
                      <th className="px-4 py-2.5">Audit Status</th>
                      <th className="px-4 py-2.5 text-right">Inspect</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f0ece5] bg-white">
                    {farmersList.slice(0, 5).map((f) => (
                      <tr
                        key={f.id}
                        onClick={() => handleOpenDetailModal(f)}
                        className="hover:bg-[#faf8f5] transition-colors cursor-pointer"
                      >
                        <td className="px-4 py-3 font-mono font-bold text-[#1b5e91]">
                          {f.id}
                        </td>
                        <td className="px-4 py-3 font-bold text-[#1c1917]">
                          {f.name}
                          <span className="block text-[10px] font-normal text-[#6e6255]">{f.village}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="font-semibold text-[#1c1917]">{f.crop}</span>
                          <span className="block text-[10px] text-[#6e6255]">{f.landArea} Acres</span>
                        </td>
                        <td className="px-4 py-3">
                          {f.adoptionStatus === "yes" ? (
                            <span className="font-bold text-[#236338]">✓ Adopted</span>
                          ) : f.adoptionStatus === "partial" ? (
                            <span className="font-bold text-[#b87009]">⚠ Partial</span>
                          ) : f.adoptionStatus === "no" ? (
                            <span className="font-bold text-[#b3261e]">✗ Flagged</span>
                          ) : (
                            <span className="text-[#6e6255] font-medium">◷ Pending Visit</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenDetailModal(f);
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

            {/* 4. RECENT ACTIVITY */}
            <section className="pb-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#6e6255] mb-2.5">
                Recent Field Verification Activity
              </div>
              <div className="divide-y divide-[#f0ece5] text-xs">
                <div className="py-2.5 flex items-center justify-between text-[#574d42]">
                  <div>
                    <strong className="text-[#1c1917]">GPS Verification:</strong> Balwinder Singh (FARM-1024) micro-drip inspection saved with geotagged photo.
                  </div>
                  <span className="text-[11px] text-[#6e6255] shrink-0 ml-2">3 hours ago</span>
                </div>
                <div className="py-2.5 flex items-center justify-between text-[#574d42]">
                  <div>
                    <strong className="text-[#1c1917]">Notice Issued:</strong> Kuldeep Malik (FARM-1026) issued non-compliance notice for diesel flood pumping.
                  </div>
                  <span className="text-[11px] text-[#6e6255] shrink-0 ml-2">1 day ago</span>
                </div>
                <div className="py-2.5 flex items-center justify-between text-[#574d42]">
                  <div>
                    <strong className="text-[#1c1917]">Batch Sync:</strong> 18 verified records submitted to Haryana Water Resources Authority server.
                  </div>
                  <span className="text-[11px] text-[#6e6255] shrink-0 ml-2">2 days ago</span>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: FIELD VERIFICATION QUEUE */}
        {/* ========================================================================= */}
        {activeTab === "queue" && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#e5e0d8]">
              <div>
                <h2 className="text-base font-bold text-[#1c1917]">
                  Field Verification Queue & 1-Click Status Update
                </h2>
                <p className="text-xs text-[#6e6255] mt-0.5">
                  Click [✓ Yes], [✕ No], or [◐ Partial] to update field verification records dynamically in real-time.
                </p>
              </div>

              <button
                type="button"
                onClick={handleSubmitBatch}
                className="h-8 px-3 bg-[#236338] hover:bg-[#1a4a2b] text-white text-xs font-semibold flex items-center gap-1.5 rounded-sm transition-colors self-start sm:self-auto"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Submit Batch Sync</span>
              </button>
            </div>

            {/* Filter Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs">
              <div className="sm:col-span-5 relative">
                <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#6e6255]" />
                <input
                  type="text"
                  placeholder="Search Farm ID, Farmer Name, or Village..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full border border-[#d5cebf] bg-white py-2 pl-8 pr-2 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3">
                <select
                  value={villageFilter}
                  onChange={(e) => setVillageFilter(e.target.value)}
                  className="w-full border border-[#d5cebf] bg-white px-2 py-2 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                >
                  <option value="all">All Villages</option>
                  <option value="Kirmach">Kirmach</option>
                  <option value="Taraori">Taraori</option>
                  <option value="Amin">Amin</option>
                  <option value="Nilokheri">Nilokheri</option>
                  <option value="Rania">Rania</option>
                  <option value="Jagraon">Jagraon</option>
                </select>
              </div>

              <div className="sm:col-span-3">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full border border-[#d5cebf] bg-white px-2 py-2 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                >
                  <option value="all">All Statuses</option>
                  <option value="yes">✓ Yes (Adopted)</option>
                  <option value="no">✕ No (Flagged)</option>
                  <option value="partial">◐ Partially Done</option>
                  <option value="pending">⏳ Pending Visit</option>
                </select>
              </div>

              <div className="sm:col-span-1">
                {(searchTerm || villageFilter !== "all" || statusFilter !== "all") && (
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

            {/* Verification Table */}
            <div className="overflow-x-auto border border-[#e5e0d8]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#faf8f5] border-b border-[#e5e0d8] text-[11px] font-bold text-[#574d42]">
                  <tr>
                    <th className="px-3.5 py-2.5">Farm ID</th>
                    <th className="px-3.5 py-2.5">Farmer Name</th>
                    <th className="px-3.5 py-2.5">Crop & Land</th>
                    <th className="px-3.5 py-2.5">Prescribed Irrigation</th>
                    <th className="px-3.5 py-2.5">Linked Scheme</th>
                    <th className="px-3.5 py-2.5">1-Click Verification</th>
                    <th className="px-3.5 py-2.5 text-right">Dossier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0ece5] bg-white">
                  {filteredFarmers.map((f) => (
                    <tr key={f.id} className="hover:bg-[#faf8f5] transition-colors">
                      <td className="px-3.5 py-3 font-mono font-bold text-[#1b5e91]">
                        {f.id}
                      </td>
                      <td className="px-3.5 py-3 font-bold text-[#1c1917]">
                        {f.name}
                        <span className="block text-[10px] font-normal text-[#6e6255]">
                          {f.village}, {f.district}
                        </span>
                      </td>
                      <td className="px-3.5 py-3">
                        <span className="font-semibold text-[#1c1917]">{f.crop}</span>
                        <span className="block text-[10px] text-[#6e6255]">{f.landArea} Acres</span>
                      </td>
                      <td className="px-3.5 py-3 font-bold text-[#236338]">
                        {f.recommendedIrrigation}
                      </td>
                      <td className="px-3.5 py-3">
                        <span className="font-medium text-[#1c1917]">{f.scheme}</span>
                      </td>
                      <td className="px-3.5 py-3">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleVerifyAction(f.id, "yes")}
                            className={`flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold border transition-all ${
                              f.adoptionStatus === "yes"
                                ? "bg-[#236338] text-white border-[#236338]"
                                : "bg-white text-[#236338] border-[#98cfa7] hover:bg-[#eaf5ee]"
                            }`}
                          >
                            <Check className="h-3 w-3" />
                            <span>Yes</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleVerifyAction(f.id, "no")}
                            className={`flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold border transition-all ${
                              f.adoptionStatus === "no"
                                ? "bg-[#b3261e] text-white border-[#b3261e]"
                                : "bg-white text-[#b3261e] border-[#f3a5a0] hover:bg-[#fdf0ef]"
                            }`}
                          >
                            <X className="h-3 w-3" />
                            <span>No</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleVerifyAction(f.id, "partial")}
                            className={`flex items-center gap-1 px-2 py-1 text-[11px] font-bold border transition-all ${
                              f.adoptionStatus === "partial"
                                ? "bg-[#b87009] text-white border-[#b87009]"
                                : "bg-white text-[#b87009] border-[#f3cc8a] hover:bg-[#fef6e9]"
                            }`}
                          >
                            <span>Partial</span>
                          </button>
                        </div>
                      </td>
                      <td className="px-3.5 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleOpenDetailModal(f)}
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
        )}

        {/* ========================================================================= */}
        {/* TAB 3: VERIFIED RECORDS */}
        {/* ========================================================================= */}
        {activeTab === "verified" && (
          <section className="space-y-4">
            <div className="pb-3 border-b border-[#e5e0d8]">
              <h2 className="text-base font-bold text-[#1c1917]">
                Verified Records & Geotag Audit Register
              </h2>
              <p className="text-xs text-[#6e6255] mt-0.5">
                Plots with complete field verifications, GPS coordinates, and auditor sign-off.
              </p>
            </div>

            <div className="overflow-x-auto border border-[#e5e0d8]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#faf8f5] border-b border-[#e5e0d8] text-[11px] font-bold text-[#574d42]">
                  <tr>
                    <th className="px-3.5 py-2.5">Farm ID</th>
                    <th className="px-3.5 py-2.5">Farmer</th>
                    <th className="px-3.5 py-2.5">Status</th>
                    <th className="px-3.5 py-2.5">Auditor</th>
                    <th className="px-3.5 py-2.5">Verification Date</th>
                    <th className="px-3.5 py-2.5">Auditor Notes</th>
                    <th className="px-3.5 py-2.5 text-right">Dossier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0ece5] bg-white">
                  {farmersList.filter((f) => f.adoptionStatus !== "pending").map((f) => (
                    <tr key={f.id} className="hover:bg-[#faf8f5] transition-colors">
                      <td className="px-3.5 py-3 font-mono font-bold text-[#1b5e91]">
                        {f.id}
                      </td>
                      <td className="px-3.5 py-3 font-bold text-[#1c1917]">
                        {f.name}
                        <span className="block text-[10px] font-normal text-[#6e6255]">{f.village}</span>
                      </td>
                      <td className="px-3.5 py-3">
                        {f.adoptionStatus === "yes" ? (
                          <span className="font-bold text-[#236338]">✓ Adopted</span>
                        ) : f.adoptionStatus === "partial" ? (
                          <span className="font-bold text-[#b87009]">⚠ Partial</span>
                        ) : (
                          <span className="font-bold text-[#b3261e]">✗ Flagged</span>
                        )}
                      </td>
                      <td className="px-3.5 py-3 text-[#574d42]">
                        {f.verifiedBy}
                      </td>
                      <td className="px-3.5 py-3 text-[#6e6255]">
                        {f.auditDate}
                      </td>
                      <td className="px-3.5 py-3 text-[#574d42] max-w-xs truncate">
                        {f.auditorNotes || "No notes logged."}
                      </td>
                      <td className="px-3.5 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleOpenDetailModal(f)}
                          className="action-link-sm"
                        >
                          <span>View</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: INSPECTION LOG */}
        {/* ========================================================================= */}
        {activeTab === "log" && (
          <section className="space-y-4">
            <div className="pb-3 border-b border-[#e5e0d8]">
              <h2 className="text-base font-bold text-[#1c1917]">
                Field Inspection Activity Log
              </h2>
              <p className="text-xs text-[#6e6255] mt-0.5">
                Chronological log of all field audits, GPS pings, and status updates.
              </p>
            </div>

            <div className="divide-y divide-[#e5e0d8] border border-[#e5e0d8] bg-white text-xs">
              <div className="p-4 flex items-start justify-between">
                <div>
                  <div className="font-bold text-[#1c1917]">FARM-1024 (Balwinder Singh) · Kirmach Village</div>
                  <p className="text-[#574d42] mt-0.5">Drip laterals installed across 4.5 acres. Filter unit cleaned. 42% reduction in pump run hours.</p>
                  <span className="text-[10px] text-[#6e6255] block mt-1">Geotag: Lat 29.9821° N, Long 76.8124° E · Er. Rajesh Verma</span>
                </div>
                <span className="font-bold text-[#236338]">✓ Verified</span>
              </div>
              <div className="p-4 flex items-start justify-between">
                <div>
                  <div className="font-bold text-[#1c1917]">FARM-1025 (Rameshwar Dhull) · Kirmach Village</div>
                  <p className="text-[#574d42] mt-0.5">Pond excavated and drip pipes delivered. Connecting pump valve pending from supplier.</p>
                  <span className="text-[10px] text-[#6e6255] block mt-1">Geotag: Lat 29.9845° N, Long 76.8156° E · Er. Rajesh Verma</span>
                </div>
                <span className="font-bold text-[#b87009]">⚠ Partial</span>
              </div>
              <div className="p-4 flex items-start justify-between">
                <div>
                  <div className="font-bold text-[#1c1917]">FARM-1026 (Kuldeep Malik) · Taraori Village</div>
                  <p className="text-[#574d42] mt-0.5">Received equipment subsidy voucher but still running continuous diesel flood pump. Notice issued.</p>
                  <span className="text-[10px] text-[#6e6255] block mt-1">Geotag: Lat 29.8032° N, Long 76.9241° E · Er. Rajesh Verma</span>
                </div>
                <span className="font-bold text-[#b3261e]">✗ Notice Issued</span>
              </div>
            </div>
          </section>
        )}

      </main>

      {/* ========================================================================= */}
      {/* MODAL: DETAILED AUDIT RECORD & GEOTAG FILE */}
      {/* ========================================================================= */}
      {selectedFarmer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-2xs animate-in fade-in">
          <div className="w-full max-w-lg border border-[#d5cebf] bg-white p-5 shadow-xl text-xs">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#e5e0d8]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#6e6255]">
                  Geotagged Field Audit Dossier
                </span>
                <h3 className="text-sm font-bold text-[#1c1917]">
                  {selectedFarmer.name} ({selectedFarmer.id})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFarmer(null)}
                className="text-xs font-bold text-[#6e6255] hover:text-[#1c1917]"
              >
                Close [✕]
              </button>
            </div>

            <div className="mt-3 space-y-3">
              <div className="grid grid-cols-2 gap-2 p-2.5 border border-[#e5e0d8] bg-[#faf8f5]">
                <div><span className="text-[#6e6255]">Village:</span> <strong className="text-[#1c1917] ml-1">{selectedFarmer.village}</strong></div>
                <div><span className="text-[#6e6255]">Crop & Land:</span> <strong className="text-[#1c1917] ml-1">{selectedFarmer.crop} ({selectedFarmer.landArea} Ac)</strong></div>
                <div><span className="text-[#6e6255]">Prescribed:</span> <strong className="text-[#236338] ml-1">{selectedFarmer.recommendedIrrigation}</strong></div>
                <div><span className="text-[#6e6255]">Scheme:</span> <strong className="text-[#1c1917] ml-1">{selectedFarmer.scheme}</strong></div>
              </div>

              <div className="p-2.5 border border-[#98cfa7] bg-[#eaf5ee] text-[11px] text-[#236338] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Camera className="h-4 w-4 text-[#236338]" />
                  <span>GPS Geotag: Lat {selectedFarmer.lat || "29.9821"}° N, Long {selectedFarmer.lng || "76.8124"}° E</span>
                </div>
                <span className="font-bold">● Validated</span>
              </div>

              <div>
                <label className="block font-bold text-[#1c1917] mb-1">
                  Adoption Status Decision:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setModalAdoption("yes")}
                    className={`py-1.5 text-xs font-bold border rounded-sm transition-colors ${
                      modalAdoption === "yes"
                        ? "bg-[#236338] text-white border-[#236338]"
                        : "bg-white text-[#236338] border-[#98cfa7] hover:bg-[#eaf5ee]"
                    }`}
                  >
                    ✓ Yes (Adopted)
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalAdoption("partial")}
                    className={`py-1.5 text-xs font-bold border rounded-sm transition-colors ${
                      modalAdoption === "partial"
                        ? "bg-[#b87009] text-white border-[#b87009]"
                        : "bg-white text-[#b87009] border-[#f3cc8a] hover:bg-[#fef6e9]"
                    }`}
                  >
                    ◐ Partial
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalAdoption("no")}
                    className={`py-1.5 text-xs font-bold border rounded-sm transition-colors ${
                      modalAdoption === "no"
                        ? "bg-[#b3261e] text-white border-[#b3261e]"
                        : "bg-white text-[#b3261e] border-[#f3a5a0] hover:bg-[#fdf0ef]"
                    }`}
                  >
                    ✕ Non-Compliant
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#1c1917] mb-1">
                  Auditor Field Observations & Notes:
                </label>
                <textarea
                  rows={3}
                  value={modalNotes}
                  onChange={(e) => setModalNotes(e.target.value)}
                  placeholder="Enter on-site verification notes, flow rate, pressure readings..."
                  className="w-full border border-[#d5cebf] bg-white p-2 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-3.5 pt-2.5 border-t border-[#e5e0d8] flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedFarmer(null)}
                className="h-7 px-3 border border-[#d5cebf] bg-white text-xs font-semibold text-[#1c1917] hover:bg-[#faf8f5] transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveModalRecord}
                className="h-7 px-3 bg-[#236338] hover:bg-[#1a4a2b] text-white text-xs font-semibold transition-colors"
              >
                Save Audit Record
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
