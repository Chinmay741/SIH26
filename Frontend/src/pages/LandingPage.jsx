import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useAuthRole } from "../context/AuthRoleContext";
import { JalSaarthiEmblem } from "../components/common/JalSaarthiLogo";
import { WorkflowBanner } from "../components/common/WorkflowBanner";
import { AreaLookupPanel } from "../components/farmer/AreaLookupPanel";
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
    <div className="relative min-h-[calc(100vh-4rem)] bg-[#F0F7FF] text-[#0C4A6E] text-left font-sans antialiased flex flex-col justify-center overflow-hidden">
      
      {/* Hero Foreground Container */}
      <main className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        
        {/* Hero Section Header */}
        <section className="max-w-2xl sm:max-w-3xl space-y-6">
          
          {/* Brand Emblem & Subtitle */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <JalSaarthiEmblem size={38} className="rounded-xl shadow-2xs" />
              <span className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0C4A6E]">
                Jal<span className="text-[#0284C7]">Saarthi</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#0369A1] tracking-wide">
              {t("brandSubtitle")}
            </p>
          </div>

          {/* Main Headline */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0C4A6E] leading-tight">
            {t("heroTitle")}
          </h1>

          {/* Supporting Text */}
          <p className="text-sm sm:text-base text-[#334155] leading-relaxed max-w-2xl font-normal">
            {t("heroSubtitle")}
          </p>

          {/* CTA Button Bar */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => handleRoleDirectLaunch("village_leader")}
              className="h-11 px-6 bg-[#0284C7] hover:bg-[#0369A1] text-white flex items-center gap-2 rounded-xl transition-all shadow-sm font-semibold text-sm cursor-pointer"
            >
              <span>{t("heroCtaVillage")}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setHowItWorksOpen(true)}
              className="h-11 px-5 border border-[#BAE6FD] bg-white text-[#0C4A6E] hover:bg-[#F0F7FF] hover:border-[#7DD3FC] flex items-center gap-2 rounded-xl transition-all font-semibold text-sm cursor-pointer"
            >
              <span>{t("heroCtaHowItWorks")}</span>
            </button>
          </div>

          {/* Direct Role Links */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#334155] font-medium pt-1">
            <span className="font-semibold text-[#0C4A6E]">{t("otherPortals")}</span>
            <button
              type="button"
              onClick={() => handleRoleDirectLaunch("auditor")}
              className="hover:text-[#0284C7] hover:underline transition-colors font-semibold cursor-pointer"
            >
              {t("heroCtaAuditor")}
            </button>
            <span className="text-[#BAE6FD]">·</span>
            <button
              type="button"
              onClick={() => handleRoleDirectLaunch("government")}
              className="hover:text-[#0284C7] hover:underline transition-colors font-semibold cursor-pointer"
            >
              {t("heroCtaGovernment")}
            </button>
          </div>
        </section>

        {/* Closed Loop Workflow Visual Component */}
        <div className="pt-2">
          <WorkflowBanner />
        </div>

        {/* Interactive Area Lookup & Irrigation Advisory Engine Panel */}
        <div className="pt-2">
          <AreaLookupPanel />
        </div>

      </main>

      {/* "Explore How It Works" Modal Dialog */}
      <Dialog open={howItWorksOpen} onOpenChange={setHowItWorksOpen}>
        <DialogContent className="max-w-2xl bg-white border-[#BAE6FD] p-6 sm:p-8 text-left rounded-2xl shadow-xl">
          <DialogHeader className="pb-4 border-b border-[#E0F2FE]">
            <div className="flex items-center gap-2 mb-1">
              <span className="rounded-full bg-[#E0F2FE] px-3 py-0.5 text-xs font-bold text-[#0284C7] border border-[#7DD3FC]">
                {t("howItWorksModalBadge")}
              </span>
            </div>
            <DialogTitle className="text-xl sm:text-2xl font-bold text-[#0C4A6E]">
              {t("howItWorksModalTitle")}
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm text-[#334155]">
              {t("howItWorksModalDesc")}
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4 max-h-[60vh] overflow-y-auto pr-1">
            {steps.map((step) => (
              <div
                key={step.num}
                className="border border-[#BAE6FD] bg-[#F0F7FF] p-4 rounded-xl space-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-[#0284C7] bg-[#E0F2FE] px-2 py-0.5 rounded-md border border-[#7DD3FC]">
                    {step.num}
                  </span>
                  <h4 className="text-sm font-bold text-[#0C4A6E]">{step.title}</h4>
                </div>
                <p className="text-xs text-[#334155] leading-relaxed font-normal">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-[#E0F2FE] flex items-center justify-between">
            <span className="text-xs text-[#334155]">
              {t("howItWorksModalFooterPrompt")}
            </span>
            <button
              type="button"
              onClick={() => {
                setHowItWorksOpen(false);
                handleRoleDirectLaunch("village_leader");
              }}
              className="px-4 py-2 bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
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

export default LandingPage;
