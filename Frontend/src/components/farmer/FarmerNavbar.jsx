import React, { useState } from "react";
import { Droplets, Sprout, MapPin, Globe, Menu, X, Check } from "lucide-react";
import { Button } from "../ui/button";

export function FarmerNavbar({ onScrollToLookup }) {
  const [selectedLang, setSelectedLang] = useState("en");
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const languages = [
    { code: "en", label: "English" },
    { code: "hi", label: "हिंदी" },
    { code: "te", label: "తెలుగు" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#e5dcce] bg-[#fcfaf6]/95 backdrop-blur-none transition-colors">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
        
        {/* Brand & Wordmark */}
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="flex items-center gap-3 text-[#2e1f10] transition-opacity hover:opacity-90 focus-visible:outline-none"
          >
            {/* Water + Leaf Icon */}
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2d7a46] text-white shadow-sm shrink-0">
              <div className="relative flex items-center justify-center">
                <Droplets className="h-6 w-6 text-white" />
                <Sprout className="h-4 w-4 text-[#eaf5ee] absolute -bottom-1 -right-1" />
              </div>
            </div>

            <div className="flex flex-col text-left">
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#2e1f10]">
                CGWB Groundwater PS
              </span>
              <span className="text-xs sm:text-sm font-medium text-[#63503e]">
                Groundwater information for farmers
              </span>
            </div>
          </a>
        </div>

        {/* Right: Language Selector & "Check your area" Outlined Button */}
        <div className="flex items-center gap-2 sm:gap-4">
          
          {/* Language Selector Placeholder Tabs */}
          <div className="flex items-center rounded-lg border border-[#d8c8af] bg-white p-1 text-xs sm:text-sm font-medium text-[#2e1f10] shadow-sm">
            <Globe className="h-4 w-4 text-[#63503e] ml-1.5 mr-1 hidden xs:inline" />
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setSelectedLang(lang.code)}
                className={`rounded px-2.5 py-1 transition-colors ${
                  selectedLang === lang.code
                    ? "bg-[#2d7a46] text-white font-semibold"
                    : "text-[#63503e] hover:bg-[#f3ede2] hover:text-[#2e1f10]"
                }`}
                aria-label={`Switch language to ${lang.label}`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {/* Outlined Action Button */}
          <Button
            variant="outline"
            onClick={onScrollToLookup}
            className="hidden sm:inline-flex items-center gap-2 border-2 border-[#2d7a46] text-[#236338] hover:bg-[#eaf5ee] font-bold text-sm sm:text-base px-4 h-11 rounded-lg"
          >
            <MapPin className="h-4 w-4 text-[#2d7a46]" />
            Check your area
          </Button>

        </div>

      </div>
    </header>
  );
}
