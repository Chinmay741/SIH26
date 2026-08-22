import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useAuthRole } from "../context/AuthRoleContext";
import { RiceFarmBackground } from "../components/common/RiceFarmBackground";
import { JalSaarthiEmblem } from "../components/common/JalSaarthiLogo";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "../components/ui/dialog";
import { ArrowRight } from "lucide-react";

export function LandingPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { loginAsRole } = useAuthRole();
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);

  const handleRoleDirectLaunch = (role) => {
    loginAsRole(role);
    if (role === "village_leader") navigate("/village");
    else if (role === "auditor") navigate("/auditor");
    else if (role === "government") navigate("/government");
  };

  const steps = [
    { num: "01", title: t("stepPredict"), desc: t("stepPredictDesc") },
    { num: "02", title: t("stepRecommend"), desc: t("stepRecommendDesc") },
    { num: "03", title: t("stepTarget"), desc: t("stepTargetDesc") },
    { num: "04", title: t("stepIntervene"), desc: t("stepInterveneDesc") },
    { num: "05", title: t("stepVerify"), desc: t("stepVerifyDesc") },
    { num: "06", title: t("stepScore"), desc: t("stepScoreDesc") },
    { num: "07", title: t("stepPrioritize"), desc: t("stepPrioritizeDesc") },
    { num: "08", title: t("stepRepeat"), desc: t("stepRepeatDesc") },
  ];

  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-[#fbf8f2] text-[#1c1917] text-left font-sans antialiased flex flex-col justify-center overflow-hidden">
      
      {/* 1. Full-Screen Minimal Agricultural Rice Farm Background */}
      <RiceFarmBackground />

      {/* 2. Interactive Hero Foreground Content */}
      <main className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        
        {/* Balanced Content Hierarchy */}
        <section className="max-w-2xl sm:max-w-3xl space-y-6 sm:space-y-7">
          
          {/* Brand & Subtitle */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-3">
              <JalSaarthiEmblem size={40} className="rounded-lg shadow-2xs" />
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1c1917]">
                Jal<span className="text-[#236338]">Saarthi</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#527d60] tracking-wide">
              {t("brandSubtitle")}
            </p>
          </div>

          {/* Main Headline */}
          <h1 className="text-2xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight text-[#1c1917] leading-[1.16]">
            {t("heroTitle")}
          </h1>

          {/* Supporting Text (Concise 2 lines max) */}
          <p className="text-sm sm:text-base text-[#574d42] leading-relaxed max-w-2xl font-medium">
            {t("heroSubtitle")}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            {/* Primary Dominant CTA */}
            <button
              type="button"
              onClick={() => handleRoleDirectLaunch("village_leader")}
              className="h-11 sm:h-12 px-6 bg-[#236338] hover:bg-[#1a4a2b] text-white flex items-center gap-2 rounded-sm transition-all shadow-md hover:shadow-lg font-semibold text-sm sm:text-base active:scale-98 cursor-pointer"
            >
              <span>{t("heroCtaVillage")}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            {/* Secondary CTA */}
            <button
              type="button"
              onClick={() => setHowItWorksOpen(true)}
              className="h-11 sm:h-12 px-5 border border-[#c5baaa] bg-white text-[#1c1917] hover:bg-[#faf8f5] hover:border-[#236338] flex items-center gap-2 rounded-sm transition-all shadow-2xs font-semibold text-sm sm:text-base cursor-pointer"
            >
              <span>{t("heroCtaHowItWorks")}</span>
            </button>
          </div>

          {/* Other Portals (Clean Text Link Style) */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6e6255] font-medium pt-1">
            <span className="font-semibold text-[#4a3e30]">{t("otherPortals")}</span>
            <button
              type="button"
              onClick={() => handleRoleDirectLaunch("auditor")}
              className="hover:text-[#236338] hover:underline transition-colors font-semibold cursor-pointer"
            >
              {t("heroCtaAuditor")}
            </button>
            <span className="text-[#9e9488]">·</span>
            <button
              type="button"
              onClick={() => handleRoleDirectLaunch("government")}
              className="hover:text-[#236338] hover:underline transition-colors font-semibold cursor-pointer"
            >
              {t("heroCtaGovernment")}
            </button>
          </div>

        </section>

      </main>

      {/* "Explore How It Works" Modal Dialog */}
      <Dialog open={howItWorksOpen} onOpenChange={setHowItWorksOpen}>
        <DialogContent className="max-w-2xl bg-white border-[#d5cebf] p-6 sm:p-8 text-left rounded-md shadow-2xl">
          <DialogHeader className="pb-4 border-b border-[#f0ece5]">
            <div className="flex items-center gap-2 mb-1">
              <span className="rounded-full bg-[#eef7f2] px-2.5 py-0.5 text-xs font-bold text-[#236338] border border-[#d5eada]">
                {t("howItWorksModalBadge")}
              </span>
            </div>
            <DialogTitle className="text-xl sm:text-2xl font-extrabold text-[#1c1917]">
              {t("howItWorksModalTitle")}
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm text-[#6e6255]">
              {t("howItWorksModalDesc")}
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 py-4 max-h-[60vh] overflow-y-auto pr-1">
            {steps.map((step) => (
              <div
                key={step.num}
                className="border border-[#e5e0d8] bg-[#faf8f5] p-3.5 rounded-sm space-y-1"
              >
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-[#236338] bg-[#eef7f2] px-1.5 py-0.2 rounded-xs border border-[#d5eada]">
                    {step.num}
                  </span>
                  <h4 className="text-sm font-bold text-[#1c1917]">{step.title}</h4>
                </div>
                <p className="text-xs text-[#574d42] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-[#f0ece5] flex items-center justify-between">
            <span className="text-xs text-[#6e6255]">
              {t("howItWorksModalFooterPrompt")}
            </span>
            <button
              type="button"
              onClick={() => {
                setHowItWorksOpen(false);
                handleRoleDirectLaunch("village_leader");
              }}
              className="px-4 py-2 bg-[#236338] hover:bg-[#1a4a2b] text-white text-xs font-semibold rounded-sm transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <span>{t("howItWorksModalLaunchBtn")}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
}
