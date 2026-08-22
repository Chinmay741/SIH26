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
    <header className="sticky top-0 z-40 w-full border-b border-[#e5e0d8] bg-white/95 backdrop-blur-md transition-colors">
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
          <div className="flex items-center border border-[#d5cebf] bg-[#faf8f5] p-0.5 text-xs text-[#1c1917] rounded-sm shadow-2xs">
            <Globe className="h-3.5 w-3.5 text-[#6e6255] ml-1.5 mr-1 hidden xs:inline" />
            {supportedLanguages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code)}
                className={`px-2 py-0.5 text-xs transition-colors rounded-xs cursor-pointer ${
                  language === lang.code
                    ? "bg-[#236338] text-white font-bold shadow-2xs"
                    : "text-[#6e6255] hover:bg-white hover:text-[#1c1917]"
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
              className="flex items-center gap-1.5 border border-[#d5cebf] bg-white px-2.5 py-1 text-xs font-semibold text-[#1c1917] hover:bg-[#faf8f5] transition-colors rounded-sm cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#b87009]" />
              <span>
                {currentRole === "public"
                  ? t("switchRole")
                  : currentRole === "village_leader"
                  ? t("personaVillage")
                  : currentRole === "auditor"
                  ? t("personaAuditor")
                  : t("personaGov")}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-[#6e6255]" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-72 border border-[#d5cebf] bg-white p-2 shadow-xl z-50 animate-in fade-in text-xs">
                <div className="px-2 py-1 border-b border-[#f0ece5] mb-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#6e6255]">
                    {t("switchRole")} / {t("demoAccess")}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleRoleQuickSwitch("village_leader")}
                  className={`w-full flex items-center gap-2.5 p-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                    currentRole === "village_leader"
                      ? "bg-[#eaf5ee] text-[#236338]"
                      : "text-[#1c1917] hover:bg-[#faf8f5]"
                  }`}
                >
                  <Users className="h-4 w-4 text-[#236338] shrink-0" />
                  <div>
                    <div>{t("navVillageDashboard")}</div>
                    <span className="text-[10px] text-[#6e6255] font-normal">{t("personaVillageSub")}</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleRoleQuickSwitch("auditor")}
                  className={`w-full flex items-center gap-2.5 p-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                    currentRole === "auditor"
                      ? "bg-[#e9f2f8] text-[#1b5e91]"
                      : "text-[#1c1917] hover:bg-[#faf8f5]"
                  }`}
                >
                  <ClipboardCheck className="h-4 w-4 text-[#1b5e91] shrink-0" />
                  <div>
                    <div>{t("navAuditorDashboard")}</div>
                    <span className="text-[10px] text-[#6e6255] font-normal">{t("personaAuditorSub")}</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleRoleQuickSwitch("government")}
                  className={`w-full flex items-center gap-2.5 p-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                    currentRole === "government"
                      ? "bg-[#fef6e9] text-[#b87009]"
                      : "text-[#1c1917] hover:bg-[#faf8f5]"
                  }`}
                >
                  <Building2 className="h-4 w-4 text-[#b87009] shrink-0" />
                  <div>
                    <div>{t("navGovDashboard")}</div>
                    <span className="text-[10px] text-[#6e6255] font-normal">{t("personaGovSub")}</span>
                  </div>
                </button>

                {currentRole !== "public" && (
                  <div className="mt-1 pt-1 border-t border-[#f0ece5]">
                    <button
                      type="button"
                      onClick={() => handleRoleQuickSwitch("public")}
                      className="w-full flex items-center gap-2 p-2 text-left text-xs font-semibold text-[#b3261e] hover:bg-[#fdf0ef] cursor-pointer"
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
              className="flex items-center gap-1.5 font-semibold bg-[#236338] hover:bg-[#1a4a2b] text-white text-xs h-8 px-3 rounded-sm transition-colors cursor-pointer shadow-2xs"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>{t("navLogin")}</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex flex-col text-right">
                <span className="text-xs font-bold text-[#1c1917] line-clamp-1">
                  {currentUser?.name}
                </span>
                <span className="text-[10px] text-[#6e6255] line-clamp-1">
                  {currentUser?.location}
                </span>
              </div>
              <button
                type="button"
                onClick={logout}
                title={t("navLogout")}
                className="flex h-8 w-8 items-center justify-center border border-[#f3a5a0] bg-[#fdf0ef] text-[#b3261e] hover:bg-[#fce5e3] transition-colors rounded-sm cursor-pointer"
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
            className="md:hidden flex h-8 w-8 items-center justify-center border border-[#d5cebf] bg-white text-[#1c1917] rounded-sm cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

      </div>

      {/* Mobile Sheet Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#e5e0d8] bg-white px-4 py-4 space-y-3">
          <div>
            <p className="text-xs font-bold text-[#6e6255] mb-2">{t("switchRole")} (1-Click Demo)</p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleRoleQuickSwitch("village_leader")}
                className="p-2 rounded-sm bg-[#eaf5ee] border border-[#98cfa7] text-[11px] font-bold text-[#236338] text-center cursor-pointer"
              >
                {t("personaVillage")}
              </button>
              <button
                type="button"
                onClick={() => handleRoleQuickSwitch("auditor")}
                className="p-2 rounded-sm bg-[#e9f2f8] border border-[#91c4e6] text-[11px] font-bold text-[#1b5e91] text-center cursor-pointer"
              >
                {t("personaAuditor")}
              </button>
              <button
                type="button"
                onClick={() => handleRoleQuickSwitch("government")}
                className="p-2 rounded-sm bg-[#fef6e9] border border-[#f3cc8a] text-[11px] font-bold text-[#b87009] text-center cursor-pointer"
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
