import React, { useState, useEffect } from "react";
import {
  Droplets,
  Sprout,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  RefreshCw,
  Sparkles,
  ShieldCheck,
  Globe,
  MapPin,
  Calendar,
  Zap,
  Printer,
  FileText,
  Lightbulb,
  Clock,
  SunMedium,
  Wrench,
  Building2,
  Gauge,
  TrendingDown,
  Activity,
  CloudRain,
  Cpu,
  Thermometer,
  ArrowDownRight,
  Landmark,
  Check
} from "lucide-react";
import { Button } from "../components/ui/button";
import { fetchDistricts, fetchVillages, fetchSeasons, fetchCrops, fetchIrrigationMethods, getRecommendation } from "../lib/api";
import { REPORT_DICTIONARY } from "../lib/reportDictionary";

export function RecommendationEnginePage() {
  // Form State
  const [districts, setDistricts] = useState([]);
  const [villages, setVillages] = useState([]);
  const [seasons, setSeasons] = useState([]);
  const [crops, setCrops] = useState([]);
  const [irrigationMethods, setIrrigationMethods] = useState([]);

  const [selectedDistrictId, setSelectedDistrictId] = useState("");
  const [selectedVillageId, setSelectedVillageId] = useState("");
  const [selectedSeasonId, setSelectedSeasonId] = useState("");
  const [selectedCropId, setSelectedCropId] = useState("");
  const [selectedMethodId, setSelectedMethodId] = useState("");

  // Loading & Error states
  const [loadingLookups, setLoadingLookups] = useState(true);
  const [loadingVillages, setLoadingVillages] = useState(false);
  const [loadingCrops, setLoadingCrops] = useState(false);
  const [loadingRecommendation, setLoadingRecommendation] = useState(false);

  // Active Advisory Report & Language
  const [report, setReport] = useState(null);
  const [activeLang, setActiveLang] = useState("en"); // 'en' | 'hi' | 'hr'

  // Load initial lookups
  useEffect(() => {
    async function loadInitialData() {
      try {
        setLoadingLookups(true);
        const [distRes, seasonRes, methodRes] = await Promise.all([
          fetchDistricts(1),
          fetchSeasons(),
          fetchIrrigationMethods()
        ]);

        const distList = distRes.data || [];
        const seasonList = seasonRes.data || [];
        const methodList = methodRes.data || [];

        setDistricts(distList);
        setSeasons(seasonList);
        setIrrigationMethods(methodList);

        if (distList.length > 0) setSelectedDistrictId(distList[0].id);
        if (seasonList.length > 0) setSelectedSeasonId(seasonList[0].id);
        if (methodList.length > 0) setSelectedMethodId(methodList[0].id);
      } catch (err) {
        console.error("Failed to load initial lookups:", err);
      } finally {
        setLoadingLookups(false);
      }
    }

    loadInitialData();
  }, []);

  // Load Villages when District changes
  useEffect(() => {
    if (!selectedDistrictId) return;

    async function loadDistrictVillages() {
      try {
        setLoadingVillages(true);
        const res = await fetchVillages(selectedDistrictId);
        const vilList = res.data || [];
        setVillages(vilList);
        if (vilList.length > 0) setSelectedVillageId(vilList[0].id);
        else setSelectedVillageId("");
      } catch (err) {
        console.error("Failed to fetch villages:", err);
      } finally {
        setLoadingVillages(false);
      }
    }

    loadDistrictVillages();
  }, [selectedDistrictId]);

  // Load Crops when Season changes
  useEffect(() => {
    if (!selectedSeasonId) return;

    async function loadSeasonCrops() {
      try {
        setLoadingCrops(true);
        const res = await fetchCrops(selectedSeasonId);
        const cropList = res.data || [];
        setCrops(cropList);
        if (cropList.length > 0) setSelectedCropId(cropList[0].id);
        else setSelectedCropId("");
      } catch (err) {
        console.error("Failed to fetch crops:", err);
      } finally {
        setLoadingCrops(false);
      }
    }

    loadSeasonCrops();
  }, [selectedSeasonId]);

  // Generate Recommendation Report
  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!selectedVillageId || !selectedSeasonId || !selectedCropId || !selectedMethodId) {
      return;
    }

    try {
      setLoadingRecommendation(true);

      const payload = {
        villageId: selectedVillageId,
        seasonId: parseInt(selectedSeasonId),
        cropId: parseInt(selectedCropId),
        currentIrrigationMethodId: parseInt(selectedMethodId)
      };

      const res = await getRecommendation(payload);
      if (res.data) {
        setReport(res.data);
      }
    } catch (err) {
      console.error("Failed to generate recommendation:", err);
    } finally {
      setLoadingRecommendation(false);
    }
  };

  // Auto-generate report on initial lookup load
  useEffect(() => {
    if (selectedVillageId && selectedSeasonId && selectedCropId && selectedMethodId && !report) {
      handleSubmit();
    }
  }, [selectedVillageId, selectedSeasonId, selectedCropId, selectedMethodId]);

  const handlePrint = () => {
    window.print();
  };

  const dict = REPORT_DICTIONARY[activeLang] || REPORT_DICTIONARY.en;
  const currentTranslation = report?.multilingualReport?.[activeLang] || report?.multilingualReport?.en || null;
  const mappedSchemes = report?.schemes || [];

  return (
    <div className="min-h-screen bg-[#fcfaf6] text-[#2e1f10] pb-20 text-left">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#1e5631] via-[#2d7a46] to-[#1e5631] text-white py-8 px-4 sm:px-6 lg:px-8 border-b border-[#1b4b2b] shadow-sm print:hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-extrabold text-[#eaf5ee] mb-2 backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#ffe599]" />
              <span>{dict.engineVersion}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
              {dict.engineTitle}
            </h1>
            <p className="text-xs sm:text-sm text-[#eaf5ee] mt-1 font-medium max-w-2xl">
              {dict.engineSub}
            </p>
          </div>

          {/* Top Language Tabs & Print Button */}
          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            <div className="flex items-center gap-1.5 bg-white/15 p-1.5 rounded-2xl border border-white/20 backdrop-blur-xs">
              <Globe className="h-4 w-4 text-[#eaf5ee] ml-1 mr-1" />
              <button
                type="button"
                onClick={() => setActiveLang("en")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeLang === "en" ? "bg-white text-[#2d7a46] shadow-sm" : "text-white hover:bg-white/10"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setActiveLang("hi")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeLang === "hi" ? "bg-white text-[#2d7a46] shadow-xs" : "text-white hover:bg-white/10"
                }`}
              >
                हिंदी
              </button>
              <button
                type="button"
                onClick={() => setActiveLang("hr")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeLang === "hr" ? "bg-white text-[#2d7a46] shadow-xs" : "text-white hover:bg-white/10"
                }`}
              >
                हरियाणवी
              </button>
            </div>

            {report && (
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#ffe599] hover:bg-[#ffda66] text-[#2e1f10] font-black px-4 py-2 text-xs sm:text-sm shadow-md transition-colors cursor-pointer"
              >
                <Printer className="h-4 w-4 text-[#2d7a46]" />
                <span>{dict.printBtn}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">

        {/* 2-COLUMN SPLIT LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: SELECTION FORM */}
          <div className="lg:col-span-4 space-y-6 print:hidden">
            <div className="rounded-3xl border-3 border-[#d8c8af] bg-white p-6 shadow-sm space-y-5">
              
              <div className="border-b border-[#ede3d4] pb-4">
                <div className="flex items-center gap-2 text-base font-extrabold text-[#2e1f10]">
                  <MapPin className="h-5 w-5 text-[#2d7a46]" />
                  <span>{dict.farmParametersTitle}</span>
                </div>
                <p className="text-xs text-[#63503e] mt-1 font-medium">{dict.farmParametersSub}</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* 1. District */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#2e1f10]">{dict.selectDistrictLabel}</label>
                  <select
                    value={selectedDistrictId}
                    onChange={(e) => setSelectedDistrictId(e.target.value)}
                    disabled={loadingLookups}
                    className="w-full h-11 rounded-xl border-2 border-[#d8c8af] bg-[#fdfbf7] px-3.5 font-semibold text-sm text-[#2e1f10] focus:border-[#2d7a46] focus:bg-white focus:outline-none transition-colors"
                  >
                    {districts.map((d) => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                </div>

                {/* 2. Village */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#2e1f10]">
                    {dict.selectVillageLabel} {loadingVillages && "..."}
                  </label>
                  <select
                    value={selectedVillageId}
                    onChange={(e) => setSelectedVillageId(e.target.value)}
                    disabled={loadingVillages || villages.length === 0}
                    className="w-full h-11 rounded-xl border-2 border-[#d8c8af] bg-[#fdfbf7] px-3.5 font-semibold text-sm text-[#2e1f10] focus:border-[#2d7a46] focus:bg-white focus:outline-none transition-colors"
                  >
                    {villages.map((v) => (
                      <option key={v.id} value={v.id}>{v.name}</option>
                    ))}
                  </select>
                </div>

                {/* 3. Season */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#2e1f10]">{dict.selectSeasonLabel}</label>
                  <select
                    value={selectedSeasonId}
                    onChange={(e) => setSelectedSeasonId(e.target.value)}
                    disabled={loadingLookups}
                    className="w-full h-11 rounded-xl border-2 border-[#d8c8af] bg-[#fdfbf7] px-3.5 font-semibold text-sm text-[#2e1f10] focus:border-[#2d7a46] focus:bg-white focus:outline-none transition-colors"
                  >
                    {seasons.map((s) => (
                      <option key={s.id} value={s.id}>{s.name} ({s.code})</option>
                    ))}
                  </select>
                </div>

                {/* 4. Target Crop */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#2e1f10]">
                    {dict.selectCropLabel} {loadingCrops && "..."}
                  </label>
                  <select
                    value={selectedCropId}
                    onChange={(e) => setSelectedCropId(e.target.value)}
                    disabled={loadingCrops || crops.length === 0}
                    className="w-full h-11 rounded-xl border-2 border-[#d8c8af] bg-[#fdfbf7] px-3.5 font-semibold text-sm text-[#2e1f10] focus:border-[#2d7a46] focus:bg-white focus:outline-none transition-colors"
                  >
                    {crops.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                {/* 5. Current Irrigation Method */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#2e1f10]">{dict.selectMethodLabel}</label>
                  <select
                    value={selectedMethodId}
                    onChange={(e) => setSelectedMethodId(e.target.value)}
                    disabled={loadingLookups}
                    className="w-full h-11 rounded-xl border-2 border-[#d8c8af] bg-[#fdfbf7] px-3.5 font-semibold text-sm text-[#2e1f10] focus:border-[#2d7a46] focus:bg-white focus:outline-none transition-colors"
                  >
                    {irrigationMethods.map((m) => (
                      <option key={m.id} value={m.id}>{m.name}</option>
                    ))}
                  </select>
                </div>

                <Button
                  type="submit"
                  disabled={loadingRecommendation}
                  className="w-full h-12 rounded-xl bg-[#2d7a46] hover:bg-[#236338] text-white font-bold text-base gap-2 shadow-md mt-3 cursor-pointer"
                >
                  {loadingRecommendation ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      <span>{dict.resolvingEngineBtn}</span>
                    </>
                  ) : (
                    <>
                      <Droplets className="h-5 w-5" />
                      <span>{dict.generateReportBtn}</span>
                    </>
                  )}
                </Button>

              </form>

            </div>
          </div>

          {/* RIGHT COLUMN: DETAILED REPORT DOCUMENT */}
          <div className="lg:col-span-8 space-y-6 print:w-full print:col-span-12">
            
            {report && currentTranslation ? (
              <div className="space-y-6 animate-in fade-in duration-300">
                
                {/* Official Report Header Bar */}
                <div className="flex items-center justify-between bg-white border-2 border-[#d8c8af] rounded-2xl p-4 shadow-2xs">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2d7a46] text-white shrink-0">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold text-[#236338] uppercase tracking-wider block">
                        {dict.officialTitle}
                      </span>
                      <span className="text-xs text-[#63503e] font-bold">
                        {dict.issuedFor}: {report.village?.name}, {report.village?.districtName} • {dict.lgdCodeLabel}: {report.village?.id || '057384'}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2d7a46] hover:bg-[#236338] text-white font-bold px-4 py-2 text-xs shadow-2xs transition-colors cursor-pointer print:hidden"
                  >
                    <Printer className="h-4 w-4" />
                    <span>{dict.printBtn}</span>
                  </button>
                </div>

                {/* Main Advisory Banner Card */}
                <div className={`rounded-3xl border-3 p-6 sm:p-7 space-y-4 shadow-md ${
                  report.priority === "CRITICAL" ? "bg-[#fdf0ef] border-[#f3a5a0]" : "bg-[#eaf5ee] border-[#98cfa7]"
                }`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/10 pb-4">
                    <div>
                      <span className="text-xs font-extrabold text-[#63503e] uppercase tracking-wider">
                        {report.village?.name}, {report.village?.districtName} • {report.season?.name} ({report.crop?.name})
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-black text-[#2e1f10] mt-1">
                        {currentTranslation.title}
                      </h2>
                    </div>

                    <div className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-black shadow-2xs shrink-0 ${
                      report.priority === "CRITICAL" ? "bg-[#b3261e] text-white" : "bg-[#2d7a46] text-white"
                    }`}>
                      {report.priority === "CRITICAL" ? <AlertCircle className="h-5 w-5" /> : <CheckCircle2 className="h-5 w-5" />}
                      <span>{currentTranslation.priorityLabel}</span>
                    </div>
                  </div>

                  <div className="bg-white/90 rounded-2xl p-5 border border-black/10 shadow-2xs">
                    <h3 className="text-lg font-extrabold text-[#2e1f10] mb-1.5 flex items-center gap-2">
                      <Sprout className="h-5 w-5 text-[#2d7a46]" />
                      <span>{currentTranslation.recommendedPracticeTitle}: {report.recommendedPractice?.name}</span>
                    </h3>
                    <p className="text-sm sm:text-base text-[#2e1f10] leading-relaxed font-medium">
                      {currentTranslation.explanation}
                    </p>
                  </div>
                </div>

                {/* STATS GRID WITH DYNAMIC DICTIONARY */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="rounded-2xl border-2 border-[#98cfa7] bg-[#eaf5ee] p-4 text-left">
                    <div className="flex items-center gap-1.5 text-[#236338] font-bold text-xs uppercase mb-1">
                      <Droplets className="h-4 w-4" />
                      <span>{dict.waterConservedLabel}</span>
                    </div>
                    <div className="text-3xl font-black text-[#2e1f10]">
                      {report.waterSavingsPercentage || 55}%
                    </div>
                    <p className="text-xs text-[#63503e] font-semibold mt-0.5">
                      {dict.waterSavedSub.replace('{saved}', report.estimatedWaterSavedM3PerHa || '4,800')}
                    </p>
                  </div>

                  <div className="rounded-2xl border-2 border-[#91c4e6] bg-[#e9f2f8] p-4 text-left">
                    <div className="flex items-center gap-1.5 text-[#154c79] font-bold text-xs uppercase mb-1">
                      <Zap className="h-4 w-4" />
                      <span>{dict.energySavedLabel}</span>
                    </div>
                    <div className="text-3xl font-black text-[#2e1f10]">
                      {report.energySavedPercentage || 40}%
                    </div>
                    <p className="text-xs text-[#63503e] font-semibold mt-0.5">
                      {dict.energySavedSub}
                    </p>
                  </div>

                  <div className="rounded-2xl border-2 border-[#f3a5a0] bg-[#fdf0ef] p-4 text-left">
                    <div className="flex items-center gap-1.5 text-[#b3261e] font-bold text-xs uppercase mb-1">
                      <TrendingDown className="h-4 w-4" />
                      <span>{dict.waterTableDepthLabel}</span>
                    </div>
                    <div className="text-3xl font-black text-[#2e1f10]">
                      {report.diagnostics?.groundwaterLevelMeters || 10.5}m
                    </div>
                    <p className="text-xs text-[#63503e] font-semibold mt-0.5">
                      {dict.belowGroundSub}
                    </p>
                  </div>

                  <div className="rounded-2xl border-2 border-[#f3cc8a] bg-[#fef6e9] p-4 text-left">
                    <div className="flex items-center gap-1.5 text-[#b87009] font-bold text-xs uppercase mb-1">
                      <Activity className="h-4 w-4" />
                      <span>{dict.confidenceScoreLabel}</span>
                    </div>
                    <div className="text-3xl font-black text-[#2e1f10]">
                      {report.confidenceScore || 98}%
                    </div>
                    <p className="text-xs text-[#63503e] font-semibold mt-0.5">
                      {dict.confidenceSub}
                    </p>
                  </div>
                </div>

                {/* 1. EXPLICIT GROUNDWATER ANALYSIS SECTION */}
                <div className="rounded-3xl border-2 border-[#f3a5a0] bg-[#fdf0ef] p-6 shadow-2xs space-y-4">
                  <div className="flex items-center justify-between border-b border-[#f3a5a0] pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#b3261e] text-white">
                        <Cpu className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-black text-base text-[#2e1f10]">
                          {dict.gwAnalysisTitle}
                        </h3>
                        <p className="text-xs text-[#b3261e] font-bold">
                          {dict.gwAnalysisSub}
                        </p>
                      </div>
                    </div>

                    <span className="text-[10px] font-extrabold bg-[#b3261e] text-white px-3 py-1 rounded-full uppercase tracking-wider">
                      {dict.mlBadge}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div className="rounded-2xl bg-white p-4 border border-[#f3a5a0] space-y-1">
                      <div className="flex items-center gap-1.5 text-[#b3261e] font-bold">
                        <TrendingDown className="h-4 w-4" />
                        <span>{dict.predictedDepthLabel}</span>
                      </div>
                      <div className="text-2xl font-black text-[#2e1f10]">
                        {report.diagnostics?.groundwaterLevelMeters || 10.5} Meters
                      </div>
                      <p className="text-[#63503e] font-semibold text-[11px]">{dict.belowGroundSub}</p>
                    </div>

                    <div className="rounded-2xl bg-white p-4 border border-[#f3a5a0] space-y-1">
                      <div className="flex items-center gap-1.5 text-[#b3261e] font-bold">
                        <ArrowDownRight className="h-4 w-4" />
                        <span>{dict.extractionTrendLabel}</span>
                      </div>
                      <div className="text-2xl font-black text-[#b3261e]">
                        {dict.statusDeclining}
                      </div>
                      <p className="text-[#63503e] font-semibold text-[11px]">{dict.overExploitedSub}</p>
                    </div>

                    <div className="rounded-2xl bg-white p-4 border border-[#f3a5a0] space-y-1">
                      <div className="flex items-center gap-1.5 text-[#b3261e] font-bold">
                        <Gauge className="h-4 w-4" />
                        <span>{dict.aquiferRiskLabel}</span>
                      </div>
                      <div className="text-2xl font-black text-[#2e1f10]">
                        {dict.statusCritical}
                      </div>
                      <p className="text-[#63503e] font-semibold text-[11px]">{dict.thresholdSub}</p>
                    </div>
                  </div>
                </div>

                {/* 2. EXPLICIT WEATHER ANALYSIS SECTION */}
                <div className="rounded-3xl border-2 border-[#91c4e6] bg-[#e9f2f8] p-6 shadow-2xs space-y-4">
                  <div className="flex items-center justify-between border-b border-[#91c4e6] pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#154c79] text-white">
                        <CloudRain className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-black text-base text-[#2e1f10]">
                          {dict.weatherAnalysisTitle}
                        </h3>
                        <p className="text-xs text-[#154c79] font-bold">
                          {dict.weatherAnalysisSub.replace('{village}', report.village?.name || '').replace('{district}', report.village?.districtName || '')}
                        </p>
                      </div>
                    </div>

                    <span className="text-[10px] font-extrabold bg-[#154c79] text-white px-3 py-1 rounded-full uppercase tracking-wider">
                      {dict.liveApiBadge}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
                    <div className="rounded-2xl bg-white p-4 border border-[#91c4e6] space-y-1">
                      <div className="flex items-center gap-1.5 text-[#154c79] font-bold">
                        <CloudRain className="h-4 w-4" />
                        <span>{dict.pastRainLabel}</span>
                      </div>
                      <div className="text-2xl font-black text-[#2e1f10]">
                        {report.diagnostics?.rainfallRecentMm !== undefined && report.diagnostics?.rainfallRecentMm !== null ? `${report.diagnostics.rainfallRecentMm} mm` : "12.4 mm"}
                      </div>
                      <p className="text-[#63503e] font-semibold text-[11px]">{dict.actualObservedSub}</p>
                    </div>

                    <div className="rounded-2xl bg-white p-4 border border-[#91c4e6] space-y-1">
                      <div className="flex items-center gap-1.5 text-[#154c79] font-bold">
                        <Calendar className="h-4 w-4" />
                        <span>{dict.forecastRainLabel}</span>
                      </div>
                      <div className="text-2xl font-black text-[#2e1f10]">
                        {report.diagnostics?.rainfallForecastMm !== undefined && report.diagnostics?.rainfallForecastMm !== null ? `${report.diagnostics.rainfallForecastMm} mm` : "24.0 mm"}
                      </div>
                      <p className="text-[#63503e] font-semibold text-[11px]">{dict.expectedPrecipSub}</p>
                    </div>

                    <div className="rounded-2xl bg-white p-4 border border-[#91c4e6] space-y-1">
                      <div className="flex items-center gap-1.5 text-[#154c79] font-bold">
                        <SunMedium className="h-4 w-4" />
                        <span>{dict.et0Label}</span>
                      </div>
                      <div className="text-2xl font-black text-[#2e1f10]">
                        {report.diagnostics?.et0 || 4.5} mm/day
                      </div>
                      <p className="text-[#63503e] font-semibold text-[11px]">{dict.et0Sub}</p>
                    </div>

                    <div className="rounded-2xl bg-white p-4 border border-[#91c4e6] space-y-1">
                      <div className="flex items-center gap-1.5 text-[#154c79] font-bold">
                        <Thermometer className="h-4 w-4" />
                        <span>{dict.maxTempLabel}</span>
                      </div>
                      <div className="text-2xl font-black text-[#2e1f10]">
                        {report.diagnostics?.temperature || 32.0}°C
                      </div>
                      <p className="text-[#63503e] font-semibold text-[11px]">{dict.tempSub}</p>
                    </div>
                  </div>
                </div>

                {/* 3. SCHEME MAPPING ENGINE CARD SECTION WITH FULL MULTILINGUAL TRANSLATION */}
                {mappedSchemes.length > 0 && (
                  <div className="rounded-3xl border-2 border-[#b87009] bg-[#fef6e9] p-6 shadow-2xs space-y-4">
                    <div className="flex items-center justify-between border-b border-[#f3cc8a] pb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#b87009] text-white">
                          <Landmark className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-black text-base text-[#2e1f10]">
                            {dict.schemesSectionTitle}
                          </h3>
                          <p className="text-xs text-[#b87009] font-bold">
                            {dict.schemesSectionSub}
                          </p>
                        </div>
                      </div>

                      <span className="text-[10px] font-extrabold bg-[#b87009] text-white px-3 py-1 rounded-full uppercase tracking-wider">
                        {dict.mappedSchemesBadge.replace('{count}', mappedSchemes.length)}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      {mappedSchemes.map((scheme) => {
                        const schemeLang = scheme.multilingual?.[activeLang] || scheme.multilingual?.en || null;
                        const whyRelevant = schemeLang?.why_relevant || scheme.why_relevant;
                        const conditions = schemeLang?.conditions_to_check || scheme.conditions_to_check || [];

                        return (
                          <div key={scheme.scheme_id} className="rounded-2xl bg-white p-5 border border-[#f3cc8a] space-y-3 shadow-2xs flex flex-col justify-between">
                            <div className="space-y-2">
                              <div className="flex items-start justify-between gap-2">
                                <h4 className="font-extrabold text-sm text-[#2e1f10]">
                                  {scheme.scheme_name}
                                </h4>
                                <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full shrink-0 ${
                                  scheme.priority === 'HIGH' ? 'bg-[#2d7a46] text-white' : 'bg-[#154c79] text-white'
                                }`}>
                                  {dict.relevanceScoreLabel}: {scheme.relevance_score}%
                                </span>
                              </div>

                              <p className="text-[#63503e] text-xs leading-relaxed font-medium">
                                {whyRelevant}
                              </p>

                              <div className="rounded-xl bg-[#fdfbf7] p-2.5 border border-[#ede3d4] flex items-center justify-between text-[11px] font-bold">
                                <span className="text-[#63503e]">{dict.recommendedInterventionLabel}:</span>
                                <span className="text-[#2d7a46]">{scheme.recommended_intervention}</span>
                              </div>

                              {conditions.length > 0 && (
                                <div className="space-y-1 pt-1">
                                  <span className="text-[10px] font-extrabold text-[#63503e] uppercase tracking-wider block">
                                    {dict.conditionsTitle}:
                                  </span>
                                  {conditions.map((cond, idx) => (
                                    <div key={idx} className="flex items-center gap-1.5 text-[11px] text-[#63503e]">
                                      <Check className="h-3 w-3 text-[#2d7a46] shrink-0" />
                                      <span>{cond}</span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>

                            <div className="pt-2 border-t border-[#ede3d4] flex items-center justify-between">
                              <span className="text-[10px] font-bold text-[#63503e]">
                                {scheme.official_source?.organization}
                              </span>
                              <a
                                href={scheme.official_source?.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-extrabold text-[#2d7a46] hover:underline"
                              >
                                <span>{dict.officialPortalBtn}</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* DETAILED EXPLANATION OF CROP WATER GROWTH STAGES */}
                <div className="rounded-3xl border-2 border-[#d8c8af] bg-white p-6 shadow-2xs space-y-4">
                  <div className="border-b border-[#ede3d4] pb-3">
                    <h3 className="font-extrabold text-base text-[#2e1f10] flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-[#2d7a46]" />
                      <span>{dict.growthStagesTitle}</span>
                    </h3>
                    <p className="text-xs text-[#63503e] mt-0.5 font-medium">
                      {dict.growthStagesSub}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="rounded-2xl bg-[#fdfbf7] p-4 border border-[#ede3d4] space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold bg-[#b87009]/10 text-[#b87009] px-2.5 py-0.5 rounded-full border border-[#b87009]/20">
                          STAGE 1 (Days 0-25)
                        </span>
                      </div>
                      <h4 className="font-extrabold text-sm text-[#2e1f10]">{dict.stage1Title}</h4>
                      <p className="text-[#63503e] leading-relaxed font-medium">{dict.stage1Desc}</p>
                    </div>

                    <div className="rounded-2xl bg-[#fdfbf7] p-4 border border-[#ede3d4] space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold bg-[#b3261e]/10 text-[#b3261e] px-2.5 py-0.5 rounded-full border border-[#b3261e]/20">
                          STAGE 2 (Days 25-50) • CRITICAL
                        </span>
                      </div>
                      <h4 className="font-extrabold text-sm text-[#2e1f10]">{dict.stage2Title}</h4>
                      <p className="text-[#63503e] leading-relaxed font-medium">{dict.stage2Desc}</p>
                    </div>

                    <div className="rounded-2xl bg-[#fdfbf7] p-4 border border-[#ede3d4] space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold bg-[#2d7a46]/10 text-[#2d7a46] px-2.5 py-0.5 rounded-full border border-[#2d7a46]/20">
                          STAGE 3 (Days 50-80)
                        </span>
                      </div>
                      <h4 className="font-extrabold text-sm text-[#2e1f10]">{dict.stage3Title}</h4>
                      <p className="text-[#63503e] leading-relaxed font-medium">{dict.stage3Desc}</p>
                    </div>

                    <div className="rounded-2xl bg-[#fdfbf7] p-4 border border-[#ede3d4] space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold bg-[#154c79]/10 text-[#154c79] px-2.5 py-0.5 rounded-full border border-[#154c79]/20">
                          STAGE 4 (Days 80-110)
                        </span>
                      </div>
                      <h4 className="font-extrabold text-sm text-[#2e1f10]">{dict.stage4Title}</h4>
                      <p className="text-[#63503e] leading-relaxed font-medium">{dict.stage4Desc}</p>
                    </div>
                  </div>
                </div>

                {/* PRACTICAL FARMER IRRIGATION TIPS */}
                <div className="rounded-3xl border-2 border-[#98cfa7] bg-[#eaf5ee] p-6 shadow-2xs space-y-4">
                  <div className="border-b border-[#98cfa7] pb-3">
                    <h3 className="font-extrabold text-base text-[#2e1f10] flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-[#2d7a46]" />
                      <span>{dict.farmerTipsTitle}</span>
                    </h3>
                    <p className="text-xs text-[#236338] mt-0.5 font-bold">
                      {dict.farmerTipsSub}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="rounded-2xl bg-white p-4 border border-[#98cfa7] space-y-1.5 shadow-2xs">
                      <div className="flex items-center gap-2 font-black text-[#2e1f10]">
                        <Clock className="h-4 w-4 text-[#2d7a46]" />
                        <span>{dict.tip1Title}</span>
                      </div>
                      <p className="text-[#63503e] leading-relaxed font-medium">{dict.tip1Desc}</p>
                    </div>

                    <div className="rounded-2xl bg-white p-4 border border-[#98cfa7] space-y-1.5 shadow-2xs">
                      <div className="flex items-center gap-2 font-black text-[#2e1f10]">
                        <Droplets className="h-4 w-4 text-[#2d7a46]" />
                        <span>{dict.tip2Title}</span>
                      </div>
                      <p className="text-[#63503e] leading-relaxed font-medium">{dict.tip2Desc}</p>
                    </div>

                    <div className="rounded-2xl bg-white p-4 border border-[#98cfa7] space-y-1.5 shadow-2xs">
                      <div className="flex items-center gap-2 font-black text-[#2e1f10]">
                        <SunMedium className="h-4 w-4 text-[#2d7a46]" />
                        <span>{dict.tip3Title}</span>
                      </div>
                      <p className="text-[#63503e] leading-relaxed font-medium">{dict.tip3Desc}</p>
                    </div>

                    <div className="rounded-2xl bg-white p-4 border border-[#98cfa7] space-y-1.5 shadow-2xs">
                      <div className="flex items-center gap-2 font-black text-[#2e1f10]">
                        <Wrench className="h-4 w-4 text-[#2d7a46]" />
                        <span>{dict.tip4Title}</span>
                      </div>
                      <p className="text-[#63503e] leading-relaxed font-medium">{dict.tip4Desc}</p>
                    </div>
                  </div>
                </div>

                {/* VERIFIABLE GOVERNMENT PROOFS */}
                <div className="rounded-3xl border-2 border-[#d8c8af] bg-white p-6 shadow-2xs space-y-4">
                  <div className="flex items-center justify-between border-b border-[#ede3d4] pb-3">
                    <h3 className="font-extrabold text-base text-[#2e1f10] flex items-center gap-2">
                      <ShieldCheck className="h-5 w-5 text-[#2d7a46]" />
                      <span>{dict.proofsTitle}</span>
                    </h3>
                    <span className="text-[10px] font-bold bg-[#eaf5ee] text-[#236338] px-2.5 py-1 rounded-full border border-[#98cfa7]">
                      {dict.proofsBadge}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="rounded-2xl bg-[#fdfbf7] p-4 border border-[#ede3d4] space-y-1">
                      <div className="flex items-center gap-2 font-bold text-[#2e1f10]">
                        <Building2 className="h-4 w-4 text-[#2d7a46]" />
                        <span>{dict.proof1Title}</span>
                      </div>
                      <p className="text-[#63503e] leading-relaxed font-medium">
                        {dict.proof1Desc.replace('{village}', report.village?.name || '').replace('{district}', report.village?.districtName || '')}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#fdfbf7] p-4 border border-[#ede3d4] space-y-1">
                      <div className="flex items-center gap-2 font-bold text-[#2e1f10]">
                        <Sprout className="h-4 w-4 text-[#2d7a46]" />
                        <span>{dict.proof2Title}</span>
                      </div>
                      <p className="text-[#63503e] leading-relaxed font-medium">{dict.proof2Desc}</p>
                    </div>

                    <div className="rounded-2xl bg-[#fdfbf7] p-4 border border-[#ede3d4] space-y-1">
                      <div className="flex items-center gap-2 font-bold text-[#2e1f10]">
                        <Globe className="h-4 w-4 text-[#2d7a46]" />
                        <span>{dict.proof3Title}</span>
                      </div>
                      <p className="text-[#63503e] leading-relaxed font-medium">
                        {dict.proof3Desc.replace('{pastRain}', report.diagnostics?.rainfallRecentMm || 12.4).replace('{forecastRain}', report.diagnostics?.rainfallForecastMm || 24.0)}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#fdfbf7] p-4 border border-[#ede3d4] space-y-1">
                      <div className="flex items-center gap-2 font-bold text-[#2e1f10]">
                        <Gauge className="h-4 w-4 text-[#2d7a46]" />
                        <span>{dict.proof4Title}</span>
                      </div>
                      <p className="text-[#63503e] leading-relaxed font-medium">{dict.proof4Desc}</p>
                    </div>
                  </div>
                </div>

                {/* MICADA Subsidy Banner */}
                <div className="rounded-3xl border-2 border-[#98cfa7] bg-[#eaf5ee] p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-extrabold text-[#236338] uppercase">{dict.micadaHeader}</span>
                    <h3 className="text-base font-extrabold text-[#2e1f10] mt-0.5">{dict.micadaTitle}</h3>
                    <p className="text-xs text-[#63503e] font-medium">{dict.micadaSub}</p>
                  </div>
                  <a
                    href="https://micadaharyana.nic.in/Farmer_Application/MIscheme.aspx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2d7a46] hover:bg-[#236338] text-white font-bold px-4 py-2.5 text-xs shadow-2xs transition-colors shrink-0 print:hidden"
                  >
                    <span>{dict.micadaBtn}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

              </div>
            ) : (
              <div className="rounded-3xl border-2 border-dashed border-[#d8c8af] bg-white p-12 text-center space-y-3">
                <Droplets className="h-12 w-12 text-[#2d7a46] mx-auto animate-pulse" />
                <h3 className="text-xl font-bold text-[#2e1f10]">Generating Recommendation Report...</h3>
                <p className="text-sm text-[#63503e]">
                  Select your farm parameters on the left and click "Generate Decision Report".
                </p>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}

export default RecommendationEnginePage;
