import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { useAuthRole } from "../../context/AuthRoleContext";
import { JalSaarthiLogo } from "../common/JalSaarthiLogo";
import {
  Globe,
  LogOut,
  LogIn,
  Menu,
  X,
  ChevronDown,
  Building2,
  ClipboardCheck,
  Users,
  Sparkles
} from "lucide-react";

export function GlobalNavbar() {
  const { language, setLanguage, t, supportedLanguages } = useLanguage();
  const { currentRole, currentUser, logout, openLoginModal, loginAsRole } = useAuthRole();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const languagesList = supportedLanguages || [
    { code: "en", label: "English" },
    { code: "hi", label: "हिंदी" },
    { code: "hr", label: "हरियाणवी" }
  ];

  const handleRoleQuickSwitch = (role) => {
    loginAsRole(role);
    setRoleDropdownOpen(false);
    setMobileMenuOpen(false);
    if (role === "village_leader") navigate("/village");
    else if (role === "auditor") navigate("/auditor");
    else if (role === "government") navigate("/government");
    else if (role === "public") navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#BAE6FD] bg-white/95 backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand & Project Logo */}
        <Link
          to="/"
          className="flex items-center transition-opacity hover:opacity-90 focus-visible:outline-none"
        >
          <JalSaarthiLogo variant="light" size="md" />
        </Link>

        {/* Right Section: Multilingual Selector + Role Switcher / Auth */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Language Selector Bar (English, Hindi, Haryanvi) */}
          <div className="flex items-center border border-[#BAE6FD] bg-[#F0F7FF] p-1 text-xs text-[#0C4A6E] rounded-lg shadow-2xs">
            <Globe className="h-3.5 w-3.5 text-[#334155] ml-1.5 mr-1 hidden xs:inline" />
            {languagesList.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code)}
                className={`px-2.5 py-1 text-xs font-semibold transition-all rounded-md cursor-pointer ${
                  language === lang.code
                    ? "bg-[#0284C7] text-white shadow-2xs"
                    : "text-[#334155] hover:bg-white hover:text-[#0C4A6E]"
                }`}
                aria-label={`Switch language to ${lang.label}`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {/* Role Quick-Switch Dropdown */}
          <div className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="flex items-center gap-1.5 border border-[#BAE6FD] bg-white px-3 py-1.5 text-xs font-semibold text-[#0C4A6E] hover:bg-[#F0F7FF] hover:border-[#7DD3FC] transition-all rounded-lg cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
              <span>
                {currentRole === "public"
                  ? t("switchRole")
                  : currentRole === "village_leader"
                  ? t("personaVillage")
                  : currentRole === "auditor"
                  ? t("personaAuditor")
                  : t("personaGov")}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-[#334155]" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-72 border border-[#BAE6FD] bg-white p-2 shadow-lg rounded-xl z-50 animate-in fade-in duration-150 text-xs">
                <div className="px-2.5 py-1.5 border-b border-[#E0F2FE] mb-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#334155]">
                    {t("switchRole")} / {t("demoAccess")}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleRoleQuickSwitch("village_leader")}
                  className={`w-full flex items-center gap-2.5 p-2.5 rounded-lg text-left text-xs font-semibold transition-colors cursor-pointer ${
                    currentRole === "village_leader"
                      ? "bg-[#E0F2FE] text-[#0284C7]"
                      : "text-[#0C4A6E] hover:bg-[#F0F7FF]"
                  }`}
                >
                  <Users className="h-4 w-4 text-[#0284C7] shrink-0" />
                  <div>
                    <div>{t("navVillageDashboard")}</div>
                    <span className="text-[10px] text-[#334155] font-normal">{t("personaVillageSub")}</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleRoleQuickSwitch("auditor")}
                  className={`w-full flex items-center gap-2.5 p-2.5 rounded-lg text-left text-xs font-semibold transition-colors cursor-pointer ${
                    currentRole === "auditor"
                      ? "bg-[#E0F2FE] text-[#0284C7]"
                      : "text-[#0C4A6E] hover:bg-[#F0F7FF]"
                  }`}
                >
                  <ClipboardCheck className="h-4 w-4 text-[#0284C7] shrink-0" />
                  <div>
                    <div>{t("navAuditorDashboard")}</div>
                    <span className="text-[10px] text-[#334155] font-normal">{t("personaAuditorSub")}</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleRoleQuickSwitch("government")}
                  className={`w-full flex items-center gap-2.5 p-2.5 rounded-lg text-left text-xs font-semibold transition-colors cursor-pointer ${
                    currentRole === "government"
                      ? "bg-[#FEF3C7] text-[#B45309]"
                      : "text-[#0C4A6E] hover:bg-[#F0F7FF]"
                  }`}
                >
                  <Building2 className="h-4 w-4 text-[#B45309] shrink-0" />
                  <div>
                    <div>{t("navGovDashboard")}</div>
                    <span className="text-[10px] text-[#334155] font-normal">{t("personaGovSub")}</span>
                  </div>
                </button>

                {currentRole !== "public" && (
                  <div className="mt-1 pt-1 border-t border-[#E0F2FE]">
                    <button
                      type="button"
                      onClick={() => handleRoleQuickSwitch("public")}
                      className="w-full flex items-center gap-2 p-2 rounded-lg text-left text-xs font-semibold text-[#DC2626] hover:bg-[#FEE2E2] cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>{t("navLogout")} ({t("publicView")})</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Login / Profile Button */}
          {currentRole === "public" ? (
            <button
              type="button"
              onClick={() => openLoginModal("village_leader")}
              className="flex items-center gap-1.5 font-semibold bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs h-9 px-3.5 rounded-lg transition-colors cursor-pointer shadow-2xs"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>{t("navLogin")}</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex flex-col text-right">
                <span className="text-xs font-bold text-[#0C4A6E] line-clamp-1">
                  {currentUser?.name}
                </span>
                <span className="text-[10px] text-[#334155] line-clamp-1">
                  {currentUser?.location}
                </span>
              </div>
              <button
                type="button"
                onClick={logout}
                title={t("navLogout")}
                className="flex h-8 w-8 items-center justify-center border border-[#FEE2E2] bg-[#FEE2E2]/60 text-[#991B1B] hover:bg-[#FEE2E2] transition-colors rounded-lg cursor-pointer"
                aria-label="Logout"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex h-9 w-9 items-center justify-center border border-[#BAE6FD] bg-white text-[#0C4A6E] rounded-lg cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

      </div>

      {/* Mobile Sheet Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#BAE6FD] bg-white px-4 py-4 space-y-3">
          <div>
            <p className="text-xs font-bold text-[#334155] mb-2">{t("switchRole")} (1-Click Demo)</p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleRoleQuickSwitch("village_leader")}
                className="p-2 rounded-lg bg-[#E0F2FE] border border-[#7DD3FC] text-[11px] font-bold text-[#0284C7] text-center cursor-pointer"
              >
                {t("personaVillage")}
              </button>
              <button
                type="button"
                onClick={() => handleRoleQuickSwitch("auditor")}
                className="p-2 rounded-lg bg-[#E0F2FE] border border-[#7DD3FC] text-[11px] font-bold text-[#0284C7] text-center cursor-pointer"
              >
                {t("personaAuditor")}
              </button>
              <button
                type="button"
                onClick={() => handleRoleQuickSwitch("government")}
                className="p-2 rounded-lg bg-[#FEF3C7] border border-[#FDE68A] text-[11px] font-bold text-[#B45309] text-center cursor-pointer"
              >
                {t("personaGov")}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default GlobalNavbar;
