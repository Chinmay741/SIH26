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
              {t("brandSubtitle")}. Built for Smart India Hackathon to ensure sustainable groundwater stewardship, seasonal farmer verification, and data-driven government intervention.
            </p>
            <div className="flex items-center gap-2 text-[11px] font-semibold text-[#236338] bg-[#eaf5ee] border border-[#98cfa7] p-1.5 rounded-sm w-fit">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Aligned with Central Ground Water Board (CGWB) & Atal Bhujal Yojana</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#6e6255] mb-3">
              Role Portals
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
              Government Schemes
            </h4>
            <ul className="space-y-1.5 text-xs text-[#574d42]">
              <li className="font-semibold text-[#1c1917]">PMKSY — Per Drop More Crop</li>
              <li>Haryana MICADA Micro-Irrigation</li>
              <li>Atal Bhujal Yojana (ABY)</li>
              <li>SMAM — Laser Leveling Subsidy</li>
              <li>PM-KUSUM Solar Ag Pumps</li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#6e6255]">
          <p>© 2026 JalSaarthi. Ministry of Jal Shakti & Smart India Hackathon MIS.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              Made with <Heart className="h-3 w-3 text-[#b3261e] fill-[#b3261e]" /> for Indian Agriculture
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
