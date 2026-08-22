import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { JalSaarthiLogo } from "../common/JalSaarthiLogo";
import { ShieldCheck, Heart } from "lucide-react";

export function GlobalFooter() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[#e5e0d8] bg-[#faf8f5] text-[#1c1917] pt-10 pb-8 text-left text-xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-[#e5e0d8]">
          
          {/* Col 1: Brand */}
          <div className="md:col-span-2 space-y-3">
            <JalSaarthiLogo variant="light" size="md" />
            <p className="text-xs text-[#574d42] max-w-md leading-relaxed">
              {t("footerMission")}
            </p>
            <div className="flex items-center gap-2 text-[11px] font-semibold text-[#236338] bg-[#eaf5ee] border border-[#98cfa7] p-1.5 rounded-sm w-fit">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{t("footerAlignment")}</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#6e6255] mb-3">
              {t("footerPortalsTitle")}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/village" className="text-[#574d42] hover:text-[#236338] transition-colors font-medium">
                  🌾 {t("navVillageDashboard")}
                </Link>
              </li>
              <li>
                <Link to="/auditor" className="text-[#574d42] hover:text-[#236338] transition-colors font-medium">
                  📋 {t("navAuditorDashboard")}
                </Link>
              </li>
              <li>
                <Link to="/government" className="text-[#574d42] hover:text-[#236338] transition-colors font-medium">
                  🏛️ {t("navGovDashboard")}
                </Link>
              </li>
              <li>
                <Link to="/" className="text-[#574d42] hover:text-[#236338] transition-colors font-medium">
                  🏠 {t("navHome")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Core Schemes */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#6e6255] mb-3">
              {t("footerSchemesTitle")}
            </h4>
            <ul className="space-y-1.5 text-xs text-[#574d42]">
              <li className="font-semibold text-[#1c1917]">{t("scheme1Name")}</li>
              <li>{t("scheme2Name")}</li>
              <li>{t("scheme3Name")}</li>
              <li>{t("scheme4Name")}</li>
              <li>{t("scheme5Name")}</li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#6e6255]">
          <p>{t("footerCopyright")}</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              {t("footerMadeWith")} <Heart className="h-3 w-3 text-[#b3261e] fill-[#b3261e]" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
