import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import { AlertCircle, AlertTriangle, CheckCircle2, Clock, Check, X, ShieldAlert } from "lucide-react";

export function StatusBadge({ status, type = "risk", showIcon = true, size = "md" }) {
  const { t } = useLanguage();

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-xs sm:text-sm font-semibold",
    lg: "px-3 py-1.5 text-sm font-bold",
  }[size] || "px-2.5 py-1 text-xs";

  // 1. Groundwater Risk Badges (Red, Yellow, Green)
  if (type === "risk") {
    switch (status?.toLowerCase()) {
      case "critical":
      case "low":
      case "red":
        return (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border border-[#f3a5a0] bg-[#fdf0ef] text-[#b3261e] ${sizeClasses}`}
          >
            {showIcon && <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#b3261e]" />}
            <span>{t("statusCritical")}</span>
          </span>
        );

      case "watch":
      case "amber":
      case "yellow":
        return (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border border-[#f3cc8a] bg-[#fef6e9] text-[#b87009] ${sizeClasses}`}
          >
            {showIcon && <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#b87009]" />}
            <span>{t("statusWatch")}</span>
          </span>
        );

      case "good":
      case "stable":
      case "green":
      default:
        return (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border border-[#98cfa7] bg-[#eaf5ee] text-[#236338] ${sizeClasses}`}
          >
            {showIcon && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2d7a46]" />}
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
            className={`inline-flex items-center gap-1 rounded-full border border-[#f3a5a0] bg-[#fdf0ef] text-[#b3261e] font-bold ${sizeClasses}`}
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>{t("priorityHigh")}</span>
          </span>
        );

      case "medium":
        return (
          <span
            className={`inline-flex items-center gap-1 rounded-full border border-[#f3cc8a] bg-[#fef6e9] text-[#b87009] font-semibold ${sizeClasses}`}
          >
            <span>{t("priorityMedium")}</span>
          </span>
        );

      case "low":
      default:
        return (
          <span
            className={`inline-flex items-center gap-1 rounded-full border border-[#d8c8af] bg-[#f3ede2] text-[#63503e] ${sizeClasses}`}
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
            className={`inline-flex items-center gap-1 rounded-md border border-[#98cfa7] bg-[#eaf5ee] text-[#236338] font-bold ${sizeClasses}`}
          >
            <Check className="h-3.5 w-3.5 text-[#2d7a46]" />
            <span>{t("statusAdopted")}</span>
          </span>
        );

      case "no":
      case "not_adopted":
        return (
          <span
            className={`inline-flex items-center gap-1 rounded-md border border-[#f3a5a0] bg-[#fdf0ef] text-[#b3261e] font-bold ${sizeClasses}`}
          >
            <X className="h-3.5 w-3.5 text-[#b3261e]" />
            <span>{t("statusNotAdopted")}</span>
          </span>
        );

      case "partial":
      case "partially_done":
        return (
          <span
            className={`inline-flex items-center gap-1 rounded-md border border-[#f3cc8a] bg-[#fef6e9] text-[#b87009] font-bold ${sizeClasses}`}
          >
            <span className="h-2 w-2 rounded-full bg-[#b87009]" />
            <span>{t("statusPartiallyDone")}</span>
          </span>
        );

      case "pending":
      default:
        return (
          <span
            className={`inline-flex items-center gap-1 rounded-md border border-[#d8c8af] bg-[#f3ede2] text-[#63503e] font-medium ${sizeClasses}`}
          >
            <Clock className="h-3.5 w-3.5 text-[#63503e]" />
            <span>{t("statusPending")}</span>
          </span>
        );
    }
  }

  return (
    <span className={`inline-flex items-center rounded-md bg-[#f3ede2] text-[#2e1f10] ${sizeClasses}`}>
      {status}
    </span>
  );
}

