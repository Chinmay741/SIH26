import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import { AlertCircle, AlertTriangle, CheckCircle2, Clock, Check, X, ShieldAlert } from "lucide-react";

export function StatusBadge({ status, type = "risk", showIcon = true, size = "md" }) {
  const { t } = useLanguage();

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs font-semibold",
    md: "px-2.5 py-1 text-xs font-semibold",
    lg: "px-3 py-1 text-xs font-bold",
  }[size] || "px-2.5 py-1 text-xs font-semibold";

  // 1. Groundwater Risk Badges (Red, Yellow, Sky Blue)
  if (type === "risk") {
    switch (status?.toLowerCase()) {
      case "critical":
      case "low":
      case "red":
        return (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border border-[#FCA5A5] bg-[#FEE2E2] text-[#991B1B] ${sizeClasses}`}
          >
            {showIcon && <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#DC2626]" />}
            <span>{t("statusCritical")}</span>
          </span>
        );

      case "watch":
      case "amber":
      case "yellow":
        return (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FEF3C7] text-[#B45309] ${sizeClasses}`}
          >
            {showIcon && <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#D97706]" />}
            <span>{t("statusWatch")}</span>
          </span>
        );

      case "good":
      case "stable":
      case "green":
      default:
        return (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border border-[#7DD3FC] bg-[#E0F2FE] text-[#0284C7] ${sizeClasses}`}
          >
            {showIcon && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0284C7]" />}
            <span>{t("statusGood")}</span>
          </span>
        );
    }
  }

  // 2. Government Prioritization Badges (>75 High, 50-75 Medium, <50 Low)
  if (type === "priority") {
    switch (status?.toLowerCase()) {
      case "high":
        return (
          <span
            className={`inline-flex items-center gap-1 rounded-full border border-[#FCA5A5] bg-[#FEE2E2] text-[#991B1B] font-bold ${sizeClasses}`}
          >
            <ShieldAlert className="h-3.5 w-3.5 text-[#DC2626]" />
            <span>{t("priorityHigh")}</span>
          </span>
        );

      case "medium":
        return (
          <span
            className={`inline-flex items-center gap-1 rounded-full border border-[#FDE68A] bg-[#FEF3C7] text-[#B45309] font-semibold ${sizeClasses}`}
          >
            <span>{t("priorityMedium")}</span>
          </span>
        );

      case "low":
      default:
        return (
          <span
            className={`inline-flex items-center gap-1 rounded-full border border-[#BAE6FD] bg-[#F0F7FF] text-[#334155] ${sizeClasses}`}
          >
            <span>{t("priorityLow")}</span>
          </span>
        );
    }
  }

  // 3. Auditor Seasonal Adoption Badges
  if (type === "audit") {
    switch (status?.toLowerCase()) {
      case "yes":
      case "adopted":
        return (
          <span
            className={`inline-flex items-center gap-1 rounded-md border border-[#7DD3FC] bg-[#E0F2FE] text-[#0284C7] font-bold ${sizeClasses}`}
          >
            <Check className="h-3.5 w-3.5 text-[#0284C7]" />
            <span>{t("statusAdopted")}</span>
          </span>
        );

      case "no":
      case "not_adopted":
        return (
          <span
            className={`inline-flex items-center gap-1 rounded-md border border-[#FCA5A5] bg-[#FEE2E2] text-[#991B1B] font-bold ${sizeClasses}`}
          >
            <X className="h-3.5 w-3.5 text-[#DC2626]" />
            <span>{t("statusNotAdopted")}</span>
          </span>
        );

      case "partial":
      case "partially_done":
        return (
          <span
            className={`inline-flex items-center gap-1 rounded-md border border-[#FDE68A] bg-[#FEF3C7] text-[#B45309] font-bold ${sizeClasses}`}
          >
            <span className="h-2 w-2 rounded-full bg-[#D97706]" />
            <span>{t("statusPartiallyDone")}</span>
          </span>
        );

      case "pending":
      default:
        return (
          <span
            className={`inline-flex items-center gap-1 rounded-md border border-[#BAE6FD] bg-[#F0F7FF] text-[#334155] font-medium ${sizeClasses}`}
          >
            <Clock className="h-3.5 w-3.5 text-[#334155]" />
            <span>{t("statusPending")}</span>
          </span>
        );
    }
  }

  return (
    <span className={`inline-flex items-center rounded-md bg-[#F0F7FF] text-[#0C4A6E] ${sizeClasses}`}>
      {status}
    </span>
  );
}
