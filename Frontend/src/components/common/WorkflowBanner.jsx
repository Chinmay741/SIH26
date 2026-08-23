import React, { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import {
  LineChart,
  Sprout,
  Target,
  Gift,
  CheckCircle2,
  Award,
  ArrowUpRight,
  RefreshCw,
  ChevronRight
} from "lucide-react";

export function WorkflowBanner({ compact = false }) {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: "predict",
      title: t("stepPredict"),
      desc: t("stepPredictDesc"),
      icon: LineChart,
      badge: t("badgeAquiferRisk"),
    },
    {
      id: "recommend",
      title: t("stepRecommend"),
      desc: t("stepRecommendDesc"),
      icon: Sprout,
      badge: t("badgeCropAdvisory"),
    },
    {
      id: "target",
      title: t("stepTarget"),
      desc: t("stepTargetDesc"),
      icon: Target,
      badge: t("badgeSchemeMatch"),
    },
    {
      id: "intervene",
      title: t("stepIntervene"),
      desc: t("stepInterveneDesc"),
      icon: Gift,
      badge: t("badgeSubsidyKits"),
    },
    {
      id: "verify",
      title: t("stepVerify"),
      desc: t("stepVerifyDesc"),
      icon: CheckCircle2,
      badge: t("badgeAuditorOnSite"),
    },
    {
      id: "score",
      title: t("stepScore"),
      desc: t("stepScoreDesc"),
      icon: Award,
      badge: t("badgeScoreIndex"),
    },
    {
      id: "prioritize",
      title: t("stepPrioritize"),
      desc: t("stepPrioritizeDesc"),
      icon: ArrowUpRight,
      badge: t("badgeGovRanking"),
    },
    {
      id: "repeat",
      title: t("stepRepeat"),
      desc: t("stepRepeatDesc"),
      icon: RefreshCw,
      badge: t("badgeNextSeason"),
    },
  ];

  if (compact) {
    return (
      <div className="border border-[#BAE6FD] bg-white p-4 rounded-2xl text-xs shadow-2xs">
        <div className="flex items-center justify-between pb-2.5 border-b border-[#E0F2FE] mb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#0284C7]" />
            <h4 className="font-bold text-[#0C4A6E] uppercase tracking-wider text-[11px]">
              {t("workflowTitle")}
            </h4>
          </div>
          <span className="text-[11px] font-semibold text-[#334155]">
            {t("workflowFeedbackLoop")}
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={s.id}
                className={`flex flex-col p-2.5 rounded-xl border transition-all cursor-pointer ${
                  activeStep === idx
                    ? "border-[#0284C7] bg-[#E0F2FE]/60"
                    : "border-[#BAE6FD] bg-[#F0F7FF] hover:bg-white hover:border-[#7DD3FC]"
                }`}
                onClick={() => setActiveStep(idx)}
                role="button"
                tabIndex={0}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold text-[#334155]">
                    #{idx + 1}
                  </span>
                  <Icon className="h-3.5 w-3.5 text-[#0284C7]" />
                </div>
                <span className="text-[11px] font-bold text-[#0C4A6E] line-clamp-1">
                  {s.title.split(".")[1] || s.title}
                </span>
                <span className="text-[10px] text-[#334155] line-clamp-1 mt-0.5 font-normal">
                  {s.badge}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="border border-[#BAE6FD] bg-white p-5 rounded-2xl text-xs shadow-2xs">
      {/* Header */}
      <div className="mb-4 pb-3 border-b border-[#E0F2FE]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#0284C7] uppercase tracking-wider text-[11px]">
              {t("workflowCycleHeader")}
            </span>
            <span className="text-[#334155]">/</span>
            <span className="text-[#334155] text-[11px] font-medium">{t("workflowProtocol")}</span>
          </div>
          <span className="text-[11px] text-[#334155] font-medium">{t("workflowCycleDesc")}</span>
        </div>
        <h3 className="text-base font-bold text-[#0C4A6E] mt-1">
          {t("workflowTitle")}
        </h3>
      </div>

      {/* Interactive 8-Step Visual Chain */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isSelected = activeStep === index;
          return (
            <div
              key={step.id}
              onClick={() => setActiveStep(index)}
              className={`flex flex-col justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                isSelected
                  ? "border-[#0284C7] bg-[#E0F2FE]/60 shadow-2xs"
                  : "border-[#BAE6FD] bg-[#F0F7FF] hover:bg-white hover:border-[#7DD3FC]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-bold text-[#334155]">
                    0{index + 1}
                  </span>
                  <Icon className="h-3.5 w-3.5 text-[#0284C7]" />
                </div>

                <h4 className="text-[11px] font-bold text-[#0C4A6E] leading-tight">
                  {step.title}
                </h4>

                <p className="text-[10px] text-[#334155] mt-1 line-clamp-2 leading-snug font-normal">
                  {step.desc}
                </p>
              </div>

              <div className="mt-2.5 pt-1.5 border-t border-[#BAE6FD] flex items-center justify-between">
                <span className="text-[9px] font-bold text-[#0284C7]">
                  {step.badge}
                </span>
                {index < 7 && (
                  <ChevronRight className="h-3 w-3 text-[#7DD3FC] hidden lg:block" />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Step Highlight Details */}
      <div className="mt-4 p-3.5 bg-[#F0F7FF] border border-[#BAE6FD] rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center bg-[#0284C7] text-white font-bold text-xs rounded-lg">
            {activeStep + 1}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <strong className="text-[#0C4A6E] text-xs font-bold">
                {steps[activeStep].title}
              </strong>
              <span className="text-[#334155] text-[10px]">({steps[activeStep].badge})</span>
            </div>
            <p className="text-[11px] text-[#334155] mt-0.5 font-normal">
              {steps[activeStep].desc}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveStep((prev) => (prev > 0 ? prev - 1 : 7))}
            className="px-3 py-1 text-xs border border-[#BAE6FD] bg-white text-[#0C4A6E] hover:bg-[#F0F7FF] transition-colors rounded-lg font-semibold cursor-pointer"
          >
            {t("btnPrev")}
          </button>
          <button
            type="button"
            onClick={() => setActiveStep((prev) => (prev < 7 ? prev + 1 : 0))}
            className="px-3 py-1 text-xs bg-[#0284C7] text-white hover:bg-[#0369A1] transition-colors rounded-lg font-semibold cursor-pointer shadow-2xs"
          >
            {t("btnNext")}
          </button>
        </div>
      </div>
    </div>
  );
}

export default WorkflowBanner;
