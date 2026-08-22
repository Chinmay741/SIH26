import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { Droplets, Sprout, ShieldCheck, Heart } from "lucide-react";

export function GlobalFooter() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[#e5dcce] bg-[#f3ede2] text-[#2e1f10] pt-12 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-[#d8c8af]">
          
          {/* Col 1: Brand */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2d7a46] text-white shadow-sm">
                <Droplets className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-[#2e1f10]">
                {t("brandName")}
              </span>
            </div>
            <p className="text-sm text-[#63503e] max-w-md">
              {t("brandSubtitle")}. Built for Smart India Hackathon to ensure sustainable groundwater stewardship, seasonal farmer verification, and data-driven government intervention.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#236338] bg-[#eaf5ee] border border-[#98cfa7] rounded-md px-3 py-1.5 w-fit">
              <ShieldCheck className="h-4 w-4" />
              <span>Aligned with Central Ground Water Board (CGWB) & PMKSY-PDMC Framework</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#63503e] mb-3">
              Dashboards & Access
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/village" className="text-[#63503e] hover:text-[#2d7a46] transition-colors font-medium">
                  🌾 {t("navVillageDashboard")}
                </Link>
              </li>
              <li>
                <Link to="/auditor" className="text-[#63503e] hover:text-[#2d7a46] transition-colors font-medium">
                  📋 {t("navAuditorDashboard")}
                </Link>
              </li>
              <li>
                <Link to="/government" className="text-[#63503e] hover:text-[#2d7a46] transition-colors font-medium">
                  🏛️ {t("navGovDashboard")}
                </Link>
              </li>
              <li>
                <Link to="/" className="text-[#63503e] hover:text-[#2d7a46] transition-colors font-medium">
                  🏠 {t("navHome")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Core Schemes */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#63503e] mb-3">
              Government Schemes
            </h4>
            <ul className="space-y-1.5 text-xs text-[#63503e]">
              <li className="font-semibold text-[#2e1f10]">PMKSY — Per Drop More Crop</li>
              <li>Haryana MICADA Micro-Irrigation</li>
              <li>Atal Bhujal Yojana (ABY)</li>
              <li>SMAM — Laser Leveling Subsidy</li>
              <li>PM-KUSUM Solar Ag Pumps</li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#63503e]">
          <p>© 2026 JalDrishti Krishi. Smart India Hackathon Prototype.</p>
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

