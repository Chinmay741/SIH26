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
      color: "bg-[#b3261e]/10 text-[#b3261e] border-[#f3a5a0]",
      badge: "Aquifer Risk",
    },
    {
      id: "recommend",
      title: t("stepRecommend"),
      desc: t("stepRecommendDesc"),
      icon: Sprout,
      color: "bg-[#2d7a46]/10 text-[#2d7a46] border-[#98cfa7]",
      badge: "Crop Advisory",
    },
    {
      id: "target",
      title: t("stepTarget"),
      desc: t("stepTargetDesc"),
      icon: Target,
      color: "bg-[#1b5e91]/10 text-[#1b5e91] border-[#91c4e6]",
      badge: "Scheme Match",
    },
    {
      id: "intervene",
      title: t("stepIntervene"),
      desc: t("stepInterveneDesc"),
      icon: Gift,
      color: "bg-[#b87009]/10 text-[#b87009] border-[#f3cc8a]",
      badge: "Subsidy & Kits",
    },
    {
      id: "verify",
      title: t("stepVerify"),
      desc: t("stepVerifyDesc"),
      icon: CheckCircle2,
      color: "bg-[#2d7a46]/10 text-[#2d7a46] border-[#98cfa7]",
      badge: "Auditor On-Site",
    },
    {
      id: "score",
      title: t("stepScore"),
      desc: t("stepScoreDesc"),
      icon: Award,
      color: "bg-[#1b5e91]/10 text-[#1b5e91] border-[#91c4e6]",
      badge: "Score (0-100)",
    },
    {
      id: "prioritize",
      title: t("stepPrioritize"),
      desc: t("stepPrioritizeDesc"),
      icon: ArrowUpRight,
      color: "bg-[#b3261e]/10 text-[#b3261e] border-[#f3a5a0]",
      badge: "Gov Ranking",
    },
    {
      id: "repeat",
      title: t("stepRepeat"),
      desc: t("stepRepeatDesc"),
      icon: RefreshCw,
      color: "bg-[#63503e]/10 text-[#63503e] border-[#d8c8af]",
      badge: "Next Season",
    },
  ];

  if (compact) {
    return (
      <div className="rounded-xl border border-[#d8c8af] bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#ede3d4] mb-3">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-[#2d7a46] animate-ping" />
            <h4 className="text-sm font-bold text-[#2e1f10] uppercase tracking-wide">
              {t("workflowTitle")}
            </h4>
          </div>
          <span className="text-xs font-semibold text-[#63503e] bg-[#f3ede2] px-2.5 py-1 rounded-full">
            8-Step Cycle
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={s.id}
                className={`flex flex-col p-2.5 rounded-lg border text-left transition-all ${
                  activeStep === idx
                    ? "border-[#2d7a46] bg-[#eaf5ee] shadow-sm"
                    : "border-[#e5dcce] bg-[#fcfaf6] hover:bg-white"
                }`}
                onClick={() => setActiveStep(idx)}
                role="button"
                tabIndex={0}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-bold text-[#63503e]">
                    #{idx + 1}
                  </span>
                  <Icon className="h-4 w-4 text-[#2d7a46]" />
                </div>
                <span className="text-xs font-bold text-[#2e1f10] line-clamp-1">
                  {s.title.split(".")[1] || s.title}
                </span>
                <span className="text-[10px] text-[#63503e] line-clamp-2 mt-0.5">
                  {s.desc}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <section className="relative my-8 rounded-2xl border-2 border-[#d8c8af] bg-white p-6 sm:p-8 shadow-sm overflow-hidden">
      {/* Background soft soil tint */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#eaf5ee]/50 rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* Header */}
      <div className="max-w-3xl mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#eaf5ee] border border-[#98cfa7] text-[#236338] text-xs font-bold mb-2">
          <RefreshCw className="h-3.5 w-3.5 animate-spin" style={{ animationDuration: "8s" }} />
          <span>Closed-Loop Core Workflow</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-[#2e1f10] tracking-tight">
          {t("workflowTitle")}
        </h3>
        <p className="text-sm sm:text-base text-[#63503e] mt-1">
          {t("workflowSubtitle")}
        </p>
      </div>

      {/* Interactive 8-Step Visual Chain */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 relative">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isSelected = activeStep === index;
          return (
            <div
              key={step.id}
              onClick={() => setActiveStep(index)}
              className={`group relative flex flex-col justify-between p-3.5 rounded-xl border transition-all cursor-pointer ${
                isSelected
                  ? "border-[#2d7a46] bg-[#eaf5ee] shadow-md ring-2 ring-[#2d7a46]/20 -translate-y-1"
                  : "border-[#e5dcce] bg-[#fcfaf6] hover:border-[#d8c8af] hover:bg-white"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold text-[#63503e] bg-[#ede3d4] px-2 py-0.5 rounded-md">
                    0{index + 1}
                  </span>
                  <div className={`p-1.5 rounded-lg border ${step.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                <h4 className="text-xs sm:text-sm font-bold text-[#2e1f10] group-hover:text-[#236338] transition-colors leading-tight">
                  {step.title}
                </h4>

                <p className="text-[11px] text-[#63503e] mt-1 line-clamp-3 leading-snug">
                  {step.desc}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-[#ede3d4]/70 flex items-center justify-between">
                <span className="text-[10px] font-semibold text-[#2d7a46] bg-white px-2 py-0.5 rounded border border-[#d8c8af]/60">
                  {step.badge}
                </span>
                {index < 7 && (
                  <ChevronRight className="h-3.5 w-3.5 text-[#d8c8af] hidden lg:block" />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Step Highlight Details */}
      <div className="mt-6 rounded-xl border border-[#98cfa7] bg-[#eaf5ee] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2d7a46] text-white font-bold">
            {activeStep + 1}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#236338] uppercase tracking-wider">
                Active Cycle Stage
              </span>
              <span className="text-xs text-[#63503e]">·</span>
              <span className="text-xs font-semibold text-[#2e1f10]">
                {steps[activeStep].badge}
              </span>
            </div>
            <p className="text-sm font-semibold text-[#2e1f10] mt-0.5">
              {steps[activeStep].title}: <span className="font-normal text-[#63503e]">{steps[activeStep].desc}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveStep((prev) => (prev > 0 ? prev - 1 : 7))}
            className="px-3 py-1.5 text-xs font-semibold rounded-md border border-[#d8c8af] bg-white text-[#2e1f10] hover:bg-[#f3ede2]"
          >
            ← Previous
          </button>
          <button
            type="button"
            onClick={() => setActiveStep((prev) => (prev < 7 ? prev + 1 : 0))}
            className="px-3 py-1.5 text-xs font-semibold rounded-md bg-[#2d7a46] text-white hover:bg-[#236338]"
          >
            Next Step →
          </button>
        </div>
      </div>
    </section>
  );
}

