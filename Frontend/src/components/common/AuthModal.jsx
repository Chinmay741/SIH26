import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { useAuthRole, DEMO_PROFILES } from "../../context/AuthRoleContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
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
    // Redirect to relevant dashboard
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-2xl border-2 border-[#d8c8af] bg-[#fcfaf6] p-6 sm:p-8 shadow-2xl">
        {/* Close Button */}
        <button
          type="button"
          onClick={closeLoginModal}
          className="absolute top-4 right-4 rounded-full p-2 text-[#63503e] hover:bg-[#ede3d4] hover:text-[#2e1f10] transition-colors"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2d7a46] text-white shadow-md mb-3">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-bold text-[#2e1f10] tracking-tight">
            {t("authModalTitle")}
          </h2>
          <p className="text-sm text-[#63503e] mt-1">
            {t("authModalSubtitle")}
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div className="mb-5">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#63503e] mb-2">
            {t("authRoleSelect")}
          </label>
          <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-[#ede3d4] border border-[#d8c8af]">
            <button
              type="button"
              onClick={() => handleRoleTabChange("village_leader")}
              className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg text-xs font-bold transition-all ${
                targetAuthRole === "village_leader"
                  ? "bg-[#2d7a46] text-white shadow-sm"
                  : "text-[#2e1f10] hover:bg-[#f3ede2]"
              }`}
            >
              <Users className="h-4 w-4 mb-1" />
              <span className="line-clamp-1">{t("authRoleVillage")}</span>
            </button>

            <button
              type="button"
              onClick={() => handleRoleTabChange("auditor")}
              className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg text-xs font-bold transition-all ${
                targetAuthRole === "auditor"
                  ? "bg-[#2d7a46] text-white shadow-sm"
                  : "text-[#2e1f10] hover:bg-[#f3ede2]"
              }`}
            >
              <ClipboardCheck className="h-4 w-4 mb-1" />
              <span className="line-clamp-1">{t("authRoleAuditor")}</span>
            </button>

            <button
              type="button"
              onClick={() => handleRoleTabChange("government")}
              className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg text-xs font-bold transition-all ${
                targetAuthRole === "government"
                  ? "bg-[#2d7a46] text-white shadow-sm"
                  : "text-[#2e1f10] hover:bg-[#f3ede2]"
              }`}
            >
              <Building2 className="h-4 w-4 mb-1" />
              <span className="line-clamp-1">{t("authRoleGov")}</span>
            </button>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#2e1f10] mb-1">
              {t("authUserId")}
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-3 h-4 w-4 text-[#63503e]" />
              <input
                type="text"
                required
                value={userId || DEMO_PROFILES[targetAuthRole]?.id || ""}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="e.g. VP-HAR-KR-104"
                className="w-full rounded-lg border border-[#d8c8af] bg-white py-2.5 pl-10 pr-4 text-sm text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none focus:ring-1 focus:ring-[#2d7a46]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2e1f10] mb-1">
              {t("authPassword")}
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3.5 top-3 h-4 w-4 text-[#63503e]" />
              <input
                type="password"
                required
                value={password || "••••••••"}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-[#d8c8af] bg-white py-2.5 pl-10 pr-4 text-sm text-[#2e1f10] focus:border-[#2d7a46] focus:outline-none focus:ring-1 focus:ring-[#2d7a46]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#63503e]">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-[#d8c8af] text-[#2d7a46] focus:ring-[#2d7a46]"
              />
              <span>{t("authRemember")}</span>
            </label>
            <span className="text-[#1b5e91] hover:underline cursor-pointer">
              Forgot ID / PIN?
            </span>
          </div>

          <Button
            type="submit"
            className="w-full h-11 justify-center gap-2 bg-[#2d7a46] hover:bg-[#236338] text-white font-bold rounded-lg text-sm shadow-sm"
          >
            {t("authBtnLogin")}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>

        {/* Quick 1-Click Demo Launcher (Ideal for Evaluation & Hackathon Presentation) */}
        <div className="mt-6 pt-5 border-t border-[#ede3d4]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#63503e] flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#b87009]" />
              {t("demoAccess")} (1-Click)
            </span>
            <span className="text-[11px] text-[#2d7a46] font-semibold">No password required</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemo("village_leader")}
              className="p-2.5 rounded-lg border border-[#98cfa7] bg-[#eaf5ee] hover:bg-[#d8edd9] text-left transition-colors group"
            >
              <div className="text-[11px] font-bold text-[#236338]">🌾 Village Chief</div>
              <div className="text-[10px] text-[#63503e] truncate">Sarpanch Sukhdev</div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemo("auditor")}
              className="p-2.5 rounded-lg border border-[#91c4e6] bg-[#e9f2f8] hover:bg-[#d5e7f3] text-left transition-colors group"
            >
              <div className="text-[11px] font-bold text-[#154c79]">📋 Field Auditor</div>
              <div className="text-[10px] text-[#63503e] truncate">Er. Rajesh Verma</div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemo("government")}
              className="p-2.5 rounded-lg border border-[#f3cc8a] bg-[#fef6e9] hover:bg-[#fceacc] text-left transition-colors group"
            >
              <div className="text-[11px] font-bold text-[#b87009]">🏛️ State Official</div>
              <div className="text-[10px] text-[#63503e] truncate">Dr. A. Sharma IAS</div>
            </button>
          </div>
        </div>

        {/* Signup footnote */}
        <p className="text-center text-xs text-[#63503e] mt-5">
          {t("authSignupPrompt")}
        </p>
      </div>
    </div>
  );
}

