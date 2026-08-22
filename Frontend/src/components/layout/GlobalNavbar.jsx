import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { useAuthRole, DEMO_PROFILES } from "../../context/AuthRoleContext";
import {
  Droplets,
  Sprout,
  Globe,
  User,
  LogOut,
  LogIn,
  Menu,
  X,
  ChevronDown,
  Building2,
  ClipboardCheck,
  Users,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { Button } from "../ui/button";

export function GlobalNavbar() {
  const { language, setLanguage, t } = useLanguage();
  const { currentRole, currentUser, logout, openLoginModal, loginAsRole } = useAuthRole();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const languages = [
    { code: "en", label: "English" },
    { code: "hi", label: "हिंदी" },
    { code: "hr", label: "हरियाणवी" },
  ];

  const navLinks = [
    { name: t("navHome"), path: "/", roleRequired: null },
    { name: "🤖 AI Prediction", path: "/predict", roleRequired: null },
    { name: "⚡ Irrigation Engine", path: "/engine", roleRequired: null },
    { name: t("navVillageDashboard"), path: "/village", roleRequired: "village_leader", icon: Users },
    { name: t("navAuditorDashboard"), path: "/auditor", roleRequired: "auditor", icon: ClipboardCheck },
    { name: t("navGovDashboard"), path: "/government", roleRequired: "government", icon: Building2 },
  ];

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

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
    <header className="sticky top-0 z-40 w-full border-b border-[#e5dcce] bg-[#fcfaf6]/95 backdrop-blur-md transition-colors shadow-xs">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand & Project Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 text-[#2e1f10] transition-opacity hover:opacity-90 focus-visible:outline-none"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2d7a46] text-white shadow-sm shrink-0">
            <div className="relative flex items-center justify-center">
              <Droplets className="h-6 w-6 text-white" />
              <Sprout className="h-4 w-4 text-[#eaf5ee] absolute -bottom-1 -right-1" />
            </div>
          </div>

          <div className="flex flex-col text-left">
            <div className="flex items-center gap-2">
              <span className="text-xl sm:text-2xl font-black tracking-tight text-[#2e1f10]">
                {t("brandName")}
              </span>
              <span className="hidden lg:inline-flex items-center rounded-md bg-[#eaf5ee] border border-[#98cfa7] px-2 py-0.5 text-[11px] font-bold text-[#236338]">
                SIH'26 Live
              </span>
            </div>
            <span className="text-xs font-medium text-[#63503e] hidden sm:block line-clamp-1">
              {t("brandSubtitle")}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1.5 bg-[#ede3d4]/60 p-1.5 rounded-xl border border-[#d8c8af]">
          {navLinks.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-colors ${
                  active
                    ? "bg-[#2d7a46] text-white shadow-sm"
                    : "text-[#63503e] hover:bg-[#f3ede2] hover:text-[#2e1f10]"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Right Section: Multilingual Selector + Role Switcher / Auth */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* 3-Language Selector Bar */}
          <div className="flex items-center rounded-lg border border-[#d8c8af] bg-white p-1 text-xs font-bold text-[#2e1f10] shadow-2xs">
            <Globe className="h-3.5 w-3.5 text-[#63503e] ml-1 mr-1 hidden xs:inline" />
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code)}
                className={`rounded px-2.5 py-1 transition-colors ${
                  language === lang.code
                    ? "bg-[#2d7a46] text-white font-bold shadow-2xs"
                    : "text-[#63503e] hover:bg-[#f3ede2] hover:text-[#2e1f10]"
                }`}
                aria-label={`Switch language to ${lang.label}`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {/* Role Quick-Switch Dropdown (Hackathon Reviewer Friendly) */}
          <div className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="flex items-center gap-1.5 rounded-lg border border-[#d8c8af] bg-white px-3 py-1.5 text-xs font-bold text-[#2e1f10] shadow-2xs hover:bg-[#f3ede2] transition-colors"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#b87009]" />
              <span>
                {currentRole === "public"
                  ? t("switchRole")
                  : currentRole === "village_leader"
                  ? "🌾 Village Chief"
                  : currentRole === "auditor"
                  ? "📋 Auditor"
                  : "🏛️ Govt Official"}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-[#63503e]" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-xl border border-[#d8c8af] bg-white p-2 shadow-xl z-50 animate-in fade-in zoom-in-95">
                <div className="px-2 py-1.5 border-b border-[#ede3d4] mb-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#63503e]">
                    {t("switchRole")} / Demo Persona
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleRoleQuickSwitch("village_leader")}
                  className={`w-full flex items-center gap-2.5 rounded-lg p-2 text-left text-xs font-bold transition-colors ${
                    currentRole === "village_leader"
                      ? "bg-[#eaf5ee] text-[#236338]"
                      : "text-[#2e1f10] hover:bg-[#fcfaf6]"
                  }`}
                >
                  <Users className="h-4 w-4 text-[#2d7a46]" />
                  <div>
                    <div>{t("navVillageDashboard")}</div>
                    <span className="text-[10px] text-[#63503e] font-normal">Farmer database & advisory</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleRoleQuickSwitch("auditor")}
                  className={`w-full flex items-center gap-2.5 rounded-lg p-2 text-left text-xs font-bold transition-colors ${
                    currentRole === "auditor"
                      ? "bg-[#e9f2f8] text-[#154c79]"
                      : "text-[#2e1f10] hover:bg-[#fcfaf6]"
                  }`}
                >
                  <ClipboardCheck className="h-4 w-4 text-[#1b5e91]" />
                  <div>
                    <div>{t("navAuditorDashboard")}</div>
                    <span className="text-[10px] text-[#63503e] font-normal">Seasonal verification audits</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleRoleQuickSwitch("government")}
                  className={`w-full flex items-center gap-2.5 rounded-lg p-2 text-left text-xs font-bold transition-colors ${
                    currentRole === "government"
                      ? "bg-[#fef6e9] text-[#b87009]"
                      : "text-[#2e1f10] hover:bg-[#fcfaf6]"
                  }`}
                >
                  <Building2 className="h-4 w-4 text-[#b87009]" />
                  <div>
                    <div>{t("navGovDashboard")}</div>
                    <span className="text-[10px] text-[#63503e] font-normal">GIS & intervention priority</span>
                  </div>
                </button>

                {currentRole !== "public" && (
                  <div className="mt-1 pt-1 border-t border-[#ede3d4]">
                    <button
                      type="button"
                      onClick={() => handleRoleQuickSwitch("public")}
                      className="w-full flex items-center gap-2 rounded-lg p-2 text-left text-xs font-bold text-[#b3261e] hover:bg-[#fdf0ef]"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>{t("navLogout")} (Back to Public)</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Login / Profile Button */}
          {currentRole === "public" ? (
            <Button
              size="sm"
              onClick={() => openLoginModal("village_leader")}
              className="gap-1.5 font-bold bg-[#2d7a46] hover:bg-[#236338] text-white text-xs sm:text-sm h-9 sm:h-10 rounded-lg px-3 sm:px-4"
            >
              <LogIn className="h-4 w-4" />
              <span>{t("navLogin")}</span>
            </Button>
          ) : (
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex flex-col text-right">
                <span className="text-xs font-bold text-[#2e1f10] line-clamp-1">
                  {currentUser?.name}
                </span>
                <span className="text-[10px] text-[#63503e] line-clamp-1">
                  {currentUser?.location}
                </span>
              </div>
              <button
                type="button"
                onClick={logout}
                title={t("navLogout")}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#f3a5a0] bg-[#fdf0ef] text-[#b3261e] hover:bg-[#fce5e3] transition-colors"
                aria-label="Logout"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-[#d8c8af] bg-white text-[#2e1f10]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Sheet Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-[#e5dcce] bg-[#fcfaf6] px-4 py-4 space-y-3">
          <div className="space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-bold ${
                  isActive(item.path)
                    ? "bg-[#2d7a46] text-white"
                    : "text-[#2e1f10] hover:bg-[#ede3d4]"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-[#ede3d4]">
            <p className="text-xs font-bold text-[#63503e] mb-2">{t("switchRole")} (1-Click Demo)</p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleRoleQuickSwitch("village_leader")}
                className="p-2 rounded-lg bg-[#eaf5ee] border border-[#98cfa7] text-[11px] font-bold text-[#236338] text-center"
              >
                🌾 Village
              </button>
              <button
                type="button"
                onClick={() => handleRoleQuickSwitch("auditor")}
                className="p-2 rounded-lg bg-[#e9f2f8] border border-[#91c4e6] text-[11px] font-bold text-[#154c79] text-center"
              >
                📋 Auditor
              </button>
              <button
                type="button"
                onClick={() => handleRoleQuickSwitch("government")}
                className="p-2 rounded-lg bg-[#fef6e9] border border-[#f3cc8a] text-[11px] font-bold text-[#b87009] text-center"
              >
                🏛️ Official
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

