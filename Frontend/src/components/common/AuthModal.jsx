import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { useAuthRole, DEMO_PROFILES } from "../../context/AuthRoleContext";
import { ShieldCheck, User, KeyRound, ArrowRight, Sparkles, Building2, ClipboardCheck, Users, X } from "lucide-react";

export function AuthModal() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const {
    authModalOpen,
    closeLoginModal,
    targetAuthRole,
    setTargetAuthRole,
    loginAsRole
  } = useAuthRole();

  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);

  // Sync demo credentials when switching tabs
  const handleRoleTabChange = (role) => {
    setTargetAuthRole(role);
    const demo = DEMO_PROFILES[role];
    if (demo) {
      setUserId(demo.id);
      setPassword("sih2026water");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    loginAsRole(targetAuthRole);
    closeLoginModal();
    if (targetAuthRole === "village_leader") navigate("/village");
    else if (targetAuthRole === "auditor") navigate("/auditor");
    else if (targetAuthRole === "government") navigate("/government");
  };

  const handleQuickDemo = (role) => {
    loginAsRole(role);
    closeLoginModal();
    if (role === "village_leader") navigate("/village");
    else if (role === "auditor") navigate("/auditor");
    else if (role === "government") navigate("/government");
  };

  if (!authModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-2xs animate-in fade-in duration-150 text-xs text-left">
      <div className="relative w-full max-w-md border border-[#d5cebf] bg-white p-6 shadow-xl">
        {/* Close Button */}
        <button
          type="button"
          onClick={closeLoginModal}
          className="absolute top-4 right-4 p-1 text-[#6e6255] hover:text-[#1c1917] transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="text-center mb-5">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#236338] text-white shadow-2xs mb-2">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h2 className="text-base font-bold text-[#1c1917] tracking-tight">
            {t("authModalTitle")}
          </h2>
          <p className="text-xs text-[#6e6255] mt-0.5">
            {t("authModalSubtitle")}
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div className="mb-4">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#6e6255] mb-1.5">
            {t("authRoleSelect")}
          </label>
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#faf8f5] border border-[#e5e0d8]">
            <button
              type="button"
              onClick={() => handleRoleTabChange("village_leader")}
              className={`flex flex-col items-center justify-center py-2 px-1 text-xs font-semibold transition-colors cursor-pointer ${
                targetAuthRole === "village_leader"
                  ? "bg-[#236338] text-white font-bold"
                  : "text-[#1c1917] hover:bg-white"
              }`}
            >
              <Users className="h-3.5 w-3.5 mb-0.5" />
              <span className="line-clamp-1 text-[11px]">{t("authRoleVillage")}</span>
            </button>

            <button
              type="button"
              onClick={() => handleRoleTabChange("auditor")}
              className={`flex flex-col items-center justify-center py-2 px-1 text-xs font-semibold transition-colors cursor-pointer ${
                targetAuthRole === "auditor"
                  ? "bg-[#236338] text-white font-bold"
                  : "text-[#1c1917] hover:bg-white"
              }`}
            >
              <ClipboardCheck className="h-3.5 w-3.5 mb-0.5" />
              <span className="line-clamp-1 text-[11px]">{t("authRoleAuditor")}</span>
            </button>

            <button
              type="button"
              onClick={() => handleRoleTabChange("government")}
              className={`flex flex-col items-center justify-center py-2 px-1 text-xs font-semibold transition-colors cursor-pointer ${
                targetAuthRole === "government"
                  ? "bg-[#236338] text-white font-bold"
                  : "text-[#1c1917] hover:bg-white"
              }`}
            >
              <Building2 className="h-3.5 w-3.5 mb-0.5" />
              <span className="line-clamp-1 text-[11px]">{t("authRoleGov")}</span>
            </button>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-[#1c1917] mb-1">
              {t("authUserId")}
            </label>
            <div className="relative">
              <User className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#6e6255]" />
              <input
                type="text"
                required
                value={userId || DEMO_PROFILES[targetAuthRole]?.id || ""}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="e.g. VP-HAR-KR-104"
                className="w-full border border-[#d5cebf] bg-white py-1.5 pl-8 pr-2 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1c1917] mb-1">
              {t("authPassword")}
            </label>
            <div className="relative">
              <KeyRound className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#6e6255]" />
              <input
                type="password"
                required
                value={password || "••••••••"}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-[#d5cebf] bg-white py-1.5 pl-8 pr-2 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#6e6255] pt-1">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="text-[#236338] focus:ring-[#236338]"
              />
              <span>{t("authRemember")}</span>
            </label>
            <button
              type="button"
              onClick={() => alert("Demo Password: sih2026water")}
              className="text-[#236338] hover:underline cursor-pointer font-medium"
            >
              <span>{t("authForgotPin")}</span>
            </button>
          </div>

          <button
            type="submit"
            className="w-full h-8 flex items-center justify-center gap-1.5 bg-[#236338] hover:bg-[#1a4a2b] text-white font-semibold text-xs rounded-sm transition-colors mt-2 cursor-pointer shadow-2xs"
          >
            <span>{t("authBtnLogin")}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </form>

        {/* Quick 1-Click Demo Launcher */}
        <div className="mt-4 pt-3.5 border-t border-[#e5e0d8]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#6e6255] flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-[#b87009]" />
              {t("demoAccess")} (1-Click)
            </span>
            <span className="text-[10px] text-[#236338] font-semibold">{t("quickDemoNoPassword")}</span>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => handleQuickDemo("village_leader")}
              className="p-2 border border-[#98cfa7] bg-[#eaf5ee] hover:bg-[#236338] hover:text-white text-left transition-colors group cursor-pointer"
            >
              <div className="text-[11px] font-bold text-[#236338] group-hover:text-white">🌾 {t("authRoleVillage").split("/")[0]}</div>
              <div className="text-[9px] text-[#6e6255] group-hover:text-white/90 truncate">{t("demoSarpanch")}</div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemo("auditor")}
              className="p-2 border border-[#91c4e6] bg-[#e9f2f8] hover:bg-[#1b5e91] hover:text-white text-left transition-colors group cursor-pointer"
            >
              <div className="text-[11px] font-bold text-[#1b5e91] group-hover:text-white">📋 {t("authRoleAuditor").split("(")[0]}</div>
              <div className="text-[9px] text-[#6e6255] group-hover:text-white/90 truncate">{t("demoAuditor")}</div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemo("government")}
              className="p-2 border border-[#f3cc8a] bg-[#fef6e9] hover:bg-[#b87009] hover:text-white text-left transition-colors group cursor-pointer"
            >
              <div className="text-[11px] font-bold text-[#b87009] group-hover:text-white">🏛️ {t("authRoleGov")}</div>
              <div className="text-[9px] text-[#6e6255] group-hover:text-white/90 truncate">{t("demoGov")}</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
