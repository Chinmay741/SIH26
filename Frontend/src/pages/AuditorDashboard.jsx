import React, { useState, useMemo } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useAuthRole } from "../context/AuthRoleContext";
import { StatusBadge } from "../components/common/StatusBadge";
import { WorkflowBanner } from "../components/common/WorkflowBanner";
import { AreaLookupPanel } from "../components/farmer/AreaLookupPanel";
import { INITIAL_FARMERS_DATA } from "../lib/platformData";
import {
  ClipboardCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  Search,
  Filter,
  Save,
  Check,
  X,
  Eye,
  Camera,
  MapPin,
  FileCheck,
  Sparkles,
  Calendar,
  AlertTriangle,
  Send
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

export function AuditorDashboard() {
  const { t } = useLanguage();
  const { currentUser } = useAuthRole();

  // Working state for farmer audits (allows live in-memory updates)
  const [farmersList, setFarmersList] = useState(INITIAL_FARMERS_DATA);

  // Filters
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
    };
  }, [farmersList]);

  const handleSubmitBatch = () => {
    setSubmitToast(true);
    setTimeout(() => setSubmitToast(false), 5000);
  };

  return (
    <div className="min-h-screen bg-[#fcfaf6] text-[#2e1f10] pb-20">
      
      {/* Top Header */}
      <div className="border-b border-[#e5dcce] bg-white px-4 sm:px-6 lg:px-8 py-6 shadow-2xs">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1b5e91] text-white">
                <ClipboardCheck className="h-4 w-4" />
              </span>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#2e1f10]">
                {t("auditorDashTitle")}
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-[#63503e] mt-1">
              {t("auditorDashSubtitle")} · Logged in as <span className="font-bold text-[#2e1f10]">{currentUser?.name || "Field Auditor"}</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={handleSubmitBatch}
              className="gap-2 bg-[#2d7a46] hover:bg-[#236338] text-white font-bold text-xs sm:text-sm rounded-lg shadow-xs"
            >
              <Send className="h-4 w-4" />
              <span>{t("btnSubmitAudit")}</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Submission Success Toast */}
      {submitToast && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl border-2 border-[#98cfa7] bg-[#eaf5ee] p-4 shadow-xl text-[#236338] flex items-center gap-3 animate-in slide-in-from-bottom-5">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-[#2d7a46]" />
          <div>
            <div className="text-sm font-bold">{t("alertAuditSavedTitle")}</div>
            <div className="text-xs text-[#63503e]">{t("alertAuditSavedDesc")}</div>
          </div>
          <button
            type="button"
            onClick={() => setSubmitToast(false)}
            className="ml-2 text-[#63503e] hover:text-[#2e1f10]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Live Interactive Recommendation Engine Component */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-6">
        <AreaLookupPanel titleOverride="📋 Auditor Groundwater & Irrigation Check" />
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Compact Workflow Banner */}
        <WorkflowBanner compact={true} />

        {/* Auditor Rule Banner */}
        <div className="rounded-xl border border-[#91c4e6] bg-[#e9f2f8] p-4 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-[#1b5e91] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-[#154c79]">
            <span className="font-bold">Auditor Verification Mandate: </span>
            {t("auditorNotice")}
          </div>
        </div>

        {/* 1. Header Verification Counters */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          
          <div className="rounded-xl border border-[#d8c8af] bg-white p-4 shadow-2xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#63503e]">
              {t("auditorStatTotal")}
            </span>
            <div className="text-2xl sm:text-3xl font-black text-[#2e1f10] mt-2">
              {stats.total}
            </div>
            <div className="text-[11px] text-[#63503e] mt-1 font-medium">
              Assigned Field Plots
            </div>
          </div>

          <div className="rounded-xl border border-[#98cfa7] bg-[#eaf5ee] p-4 shadow-2xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#236338]">
              {t("auditorStatVerified")}
            </span>
            <div className="text-2xl sm:text-3xl font-black text-[#236338] mt-2">
              {stats.verified}
            </div>
            <div className="text-[11px] text-[#236338] mt-1 font-semibold">
              {Math.round((stats.verified / stats.total) * 100)}% Complete
            </div>
          </div>

          <div className="rounded-xl border border-[#d8c8af] bg-[#fcfaf6] p-4 shadow-2xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#63503e]">
              {t("auditorStatPending")}
            </span>
            <div className="text-2xl sm:text-3xl font-black text-[#63503e] mt-2">
              {stats.pending}
            </div>
            <div className="text-[11px] text-[#63503e] mt-1 font-medium">
              Pending Visits
            </div>
          </div>

          <div className="rounded-xl border border-[#98cfa7] bg-[#eaf5ee] p-4 shadow-2xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#236338]">
              {t("auditorStatYes")}
            </span>
            <div className="text-2xl sm:text-3xl font-black text-[#2d7a46] mt-2">
              {stats.yes}
            </div>
            <div className="text-[11px] text-[#236338] mt-1 font-semibold">
              Full Drip/Sprinkler
            </div>
          </div>

          <div className="rounded-xl border border-[#f3a5a0] bg-[#fdf0ef] p-4 shadow-2xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#b3261e]">
              {t("auditorStatNo")}
            </span>
            <div className="text-2xl sm:text-3xl font-black text-[#b3261e] mt-2">
              {stats.no}
            </div>
            <div className="text-[11px] text-[#b3261e] mt-1 font-semibold">
              Non-Compliance
            </div>
          </div>

          <div className="rounded-xl border border-[#f3cc8a] bg-[#fef6e9] p-4 shadow-2xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#b87009]">
              {t("auditorStatPartial")}
            </span>
            <div className="text-2xl sm:text-3xl font-black text-[#b87009] mt-2">
              {stats.partial}
            </div>
            <div className="text-[11px] text-[#b87009] mt-1 font-semibold">
              In Progress
            </div>
          </div>

        </section>

        {/* 2. Farmer Audit Grid Section */}
        <section className="rounded-2xl border-2 border-[#d8c8af] bg-white p-6 shadow-sm">
          
          {/* Header & Search/Filters */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#ede3d4]">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#2e1f10]">
                Farmer Audit Verification Grid
              </h2>
              <p className="text-xs sm:text-sm text-[#63503e] mt-0.5">
                Click [✓ Yes], [✕ No], or [◐ Partially Done] to update verification records dynamically.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#63503e]" />
                <input
                  type="text"
                  placeholder="Search Farm ID or Name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="rounded-lg border border-[#d8c8af] bg-[#fcfaf6] py-1.5 pl-9 pr-3 text-xs font-semibold text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none"
                />
              </div>

              <select
                value={villageFilter}
                onChange={(e) => setVillageFilter(e.target.value)}
                className="rounded-lg border border-[#d8c8af] bg-[#fcfaf6] px-3 py-1.5 text-xs font-bold text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none"
              >
                <option value="all">All Villages</option>
                <option value="Kirmach">Kirmach</option>
                <option value="Taraori">Taraori</option>
                <option value="Amin">Amin</option>
                <option value="Nilokheri">Nilokheri</option>
                <option value="Rania">Rania</option>
                <option value="Jagraon">Jagraon</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-[#d8c8af] bg-[#fcfaf6] px-3 py-1.5 text-xs font-bold text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none"
              >
                <option value="all">{t("filterStatus")}</option>
                <option value="yes">✓ Yes (Adopted)</option>
                <option value="no">✕ No (Not Adopted)</option>
                <option value="partial">◐ Partially Done</option>
                <option value="pending">⏳ Pending</option>
              </select>
            </div>
          </div>

          {/* Audit Grid / Table */}
          <div className="mt-6 overflow-x-auto rounded-xl border border-[#d8c8af]">
            <table className="w-full text-left text-xs text-[#2e1f10]">
              <thead className="bg-[#ede3d4] uppercase text-[11px] font-bold text-[#63503e] border-b border-[#d8c8af]">
                <tr>
                  <th className="px-3.5 py-3">{t("auditorColFarmId")}</th>
                  <th className="px-3.5 py-3">{t("auditorColFarmer")}</th>
                  <th className="px-3.5 py-3">{t("auditorColCrop")}</th>
                  <th className="px-3.5 py-3">{t("auditorColPrevIrrig")}</th>
                  <th className="px-3.5 py-3">{t("auditorColRecIrrig")}</th>
                  <th className="px-3.5 py-3">{t("auditorColScheme")}</th>
                  <th className="px-3.5 py-3">{t("auditorColVerify")}</th>
                  <th className="px-3.5 py-3 text-center">{t("auditorColDetails")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ede3d4] font-medium">
                {filteredFarmers.map((f) => {
                  // Dynamic row background based on verification status
                  const rowBg =
                    f.adoptionStatus === "yes"
                      ? "bg-[#eaf5ee]/40 hover:bg-[#eaf5ee]/70"
                      : f.adoptionStatus === "no"
                      ? "bg-[#fdf0ef]/40 hover:bg-[#fdf0ef]/70"
                      : f.adoptionStatus === "partial"
                      ? "bg-[#fef6e9]/40 hover:bg-[#fef6e9]/70"
                      : "bg-white hover:bg-[#fcfaf6]";

                  return (
                    <tr key={f.id} className={`${rowBg} transition-colors`}>
                      <td className="px-3.5 py-3 font-bold font-mono text-[#1b5e91]">
                        {f.id}
                      </td>
                      <td className="px-3.5 py-3">
                        <div className="font-bold text-[#2e1f10]">{f.name}</div>
                        <div className="text-[11px] text-[#63503e]">
                          {f.village}, {f.district}
                        </div>
                      </td>
                      <td className="px-3.5 py-3">
                        <span className="font-semibold text-[#2e1f10]">{f.crop}</span>
                        <div className="text-[11px] text-[#63503e]">{f.landArea} Acres</div>
                      </td>
                      <td className="px-3.5 py-3 text-[#63503e] line-through decoration-[#b3261e]">
                        {f.currentIrrigation}
                      </td>
                      <td className="px-3.5 py-3 font-bold text-[#236338] max-w-[180px]">
                        {f.recommendedIrrigation}
                      </td>
                      <td className="px-3.5 py-3">
                        <span className="inline-flex rounded bg-white border border-[#d8c8af] px-2 py-0.5 text-[11px] font-bold text-[#2e1f10]">
                          {f.scheme}
                        </span>
                      </td>

                      {/* 3 Interactive Verification Action Buttons */}
                      <td className="px-3.5 py-3">
                        <div className="flex items-center gap-1.5">
                          {/* YES BUTTON (Green) */}
                          <button
                            type="button"
                            onClick={() => handleVerifyAction(f.id, "yes")}
                            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold border transition-all ${
                              f.adoptionStatus === "yes"
                                ? "bg-[#2d7a46] text-white border-[#2d7a46] shadow-2xs scale-105"
                                : "bg-white text-[#236338] border-[#98cfa7] hover:bg-[#eaf5ee]"
                            }`}
                            title="Mark as successfully adopted & verified"
                          >
                            <Check className="h-3.5 w-3.5" />
                            <span>Yes</span>
                          </button>

                          {/* NO BUTTON (Red) */}
                          <button
                            type="button"
                            onClick={() => handleVerifyAction(f.id, "no")}
                            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold border transition-all ${
                              f.adoptionStatus === "no"
                                ? "bg-[#b3261e] text-white border-[#b3261e] shadow-2xs scale-105"
                                : "bg-white text-[#b3261e] border-[#f3a5a0] hover:bg-[#fdf0ef]"
                            }`}
                            title="Mark as not adopted (non-compliant)"
                          >
                            <X className="h-3.5 w-3.5" />
                            <span>No</span>
                          </button>

                          {/* PARTIALLY DONE BUTTON (Yellow/Amber) */}
                          <button
                            type="button"
                            onClick={() => handleVerifyAction(f.id, "partial")}
                            className={`flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold border transition-all ${
                              f.adoptionStatus === "partial"
                                ? "bg-[#b87009] text-white border-[#b87009] shadow-2xs scale-105"
                                : "bg-white text-[#b87009] border-[#f3cc8a] hover:bg-[#fef6e9]"
                            }`}
                            title="Mark as partially implemented / in-progress"
                          >
                            <span className="h-2 w-2 rounded-full bg-current" />
                            <span>Partial</span>
                          </button>
                        </div>
                      </td>

                      {/* Detail View Button */}
                      <td className="px-3.5 py-3 text-center">
                        <button
                          type="button"
                          onClick={() => handleOpenDetailModal(f)}
                          className="inline-flex items-center justify-center p-1.5 rounded-lg border border-[#d8c8af] bg-white text-[#2e1f10] hover:bg-[#f3ede2] transition-colors"
                          title="Open complete seasonal audit file"
                        >
                          <Eye className="h-4 w-4 text-[#1b5e91]" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

        </section>

      </main>

      {/* 3. Detailed Audit Record Modal */}
      {selectedFarmer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-2xl rounded-2xl border-2 border-[#d8c8af] bg-[#fcfaf6] p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#ede3d4]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#63503e]">
                  {t("auditModalTitle")}
                </span>
                <h3 className="text-xl font-bold text-[#2e1f10]">
                  {selectedFarmer.name} ({selectedFarmer.id})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFarmer(null)}
                className="rounded-full p-1.5 text-[#63503e] hover:bg-[#ede3d4]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Audit Details Form / Info Grid */}
            <div className="mt-5 space-y-4 text-xs">
              
              {/* Geotag & Photo Verification Card */}
              <div className="rounded-xl border border-[#98cfa7] bg-[#eaf5ee] p-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Camera className="h-5 w-5 text-[#2d7a46]" />
                  <div>
                    <div className="font-bold text-[#236338]">{t("auditModalGeoProofVerified")}</div>
                    <div className="text-[11px] text-[#63503e]">
                      Lat: {selectedFarmer.lat || "29.9821"}° N · Long: {selectedFarmer.lng || "76.8124"}° E · Timestamp: {selectedFarmer.auditDate}
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-white border border-[#98cfa7] px-2.5 py-1 font-bold text-[#236338] text-[11px]">
                  GPS Synced
                </span>
              </div>

              {/* 2-Column Property Details */}
              <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#d8c8af] bg-white p-4">
                <div>
                  <span className="text-[#63503e] block">{t("auditModalFarmerId")}:</span>
                  <span className="font-bold font-mono text-[#1b5e91]">{selectedFarmer.id}</span>
                </div>
                <div>
                  <span className="text-[#63503e] block">{t("auditModalCrop")}:</span>
                  <span className="font-bold text-[#2e1f10]">{selectedFarmer.crop}</span>
                </div>
                <div>
                  <span className="text-[#63503e] block">{t("auditModalLandArea")}:</span>
                  <span className="font-bold text-[#2e1f10]">{selectedFarmer.landArea} Acres</span>
                </div>
                <div>
                  <span className="text-[#63503e] block">{t("auditModalPrevIrrigation")}:</span>
                  <span className="font-bold text-[#b3261e]">{selectedFarmer.currentIrrigation}</span>
                </div>
                <div>
                  <span className="text-[#63503e] block">{t("auditModalRecIrrigation")}:</span>
                  <span className="font-bold text-[#236338]">{selectedFarmer.recommendedIrrigation}</span>
                </div>
                <div>
                  <span className="text-[#63503e] block">{t("auditModalScheme")}:</span>
                  <span className="font-bold text-[#2e1f10]">{selectedFarmer.scheme}</span>
                </div>
                <div>
                  <span className="text-[#63503e] block">{t("auditModalIntervention")}:</span>
                  <span className="font-bold text-[#b87009]">{selectedFarmer.subsidyAmount}</span>
                </div>
                <div>
                  <span className="text-[#63503e] block">{t("auditModalDate")}:</span>
                  <span className="font-bold text-[#2e1f10]">{selectedFarmer.auditDate}</span>
                </div>
              </div>

              {/* Adoption Status Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#63503e] mb-2">
                  {t("auditModalAdoptionStatus")}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setModalAdoption("yes")}
                    className={`py-2.5 px-3 rounded-lg border text-xs font-bold transition-all ${
                      modalAdoption === "yes"
                        ? "bg-[#2d7a46] text-white border-[#2d7a46] shadow-sm"
                        : "bg-white text-[#236338] border-[#98cfa7] hover:bg-[#eaf5ee]"
                    }`}
                  >
                    ✓ Yes (Adopted & Running)
                  </button>

                  <button
                    type="button"
                    onClick={() => setModalAdoption("no")}
                    className={`py-2.5 px-3 rounded-lg border text-xs font-bold transition-all ${
                      modalAdoption === "no"
                        ? "bg-[#b3261e] text-white border-[#b3261e] shadow-sm"
                        : "bg-white text-[#b3261e] border-[#f3a5a0] hover:bg-[#fdf0ef]"
                    }`}
                  >
                    ✕ No (Not Adopted)
                  </button>

                  <button
                    type="button"
                    onClick={() => setModalAdoption("partial")}
                    className={`py-2.5 px-3 rounded-lg border text-xs font-bold transition-all ${
                      modalAdoption === "partial"
                        ? "bg-[#b87009] text-white border-[#b87009] shadow-sm"
                        : "bg-white text-[#b87009] border-[#f3cc8a] hover:bg-[#fef6e9]"
                    }`}
                  >
                    ◐ Partially Installed
                  </button>
                </div>
              </div>

              {/* Field Auditor Notes */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#63503e] mb-1">
                  {t("auditModalAuditorNotes")}
                </label>
                <textarea
                  rows="3"
                  value={modalNotes}
                  onChange={(e) => setModalNotes(e.target.value)}
                  placeholder="Record on-ground observations: emitter pressure, filter cleanliness, crop response..."
                  className="w-full rounded-lg border border-[#d8c8af] bg-white p-2.5 text-xs text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none"
                />
              </div>

            </div>

            {/* Modal Actions */}
            <div className="mt-6 pt-4 border-t border-[#ede3d4] flex justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedFarmer(null)}
                className="border-[#d8c8af]"
              >
                {t("btnCancel")}
              </Button>
              <Button
                size="sm"
                onClick={handleSaveModalRecord}
                className="bg-[#2d7a46] hover:bg-[#236338] text-white font-bold"
              >
                {t("btnSave")}
              </Button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

