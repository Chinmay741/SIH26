import React from "react";
import { Droplets, Sprout, Heart, PhoneCall, ShieldCheck } from "lucide-react";

export function FarmerFooter({ onOpenHelpDialog, onOpenTipsDialog }) {
  return (
    <footer className="border-t-2 border-[#e5dcce] bg-[#fdfbf7] py-12 text-left">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#ede3d4]">
          
          {/* Brand & Purpose */}
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2d7a46] text-white">
                <Droplets className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold text-[#2e1f10]">
                CGWB Groundwater PS
              </span>
            </div>
            <p className="text-base text-[#63503e] max-w-md">
              Helping farming communities understand groundwater.
            </p>
          </div>

          {/* Clean Civic Links */}
          <nav className="flex flex-wrap gap-y-2 gap-x-6 text-base font-semibold text-[#2e1f10]">
            <button
              type="button"
              onClick={onOpenHelpDialog}
              className="text-[#63503e] hover:text-[#2d7a46] transition-colors"
            >
              How it works
            </button>
            <button
              type="button"
              onClick={onOpenTipsDialog}
              className="text-[#63503e] hover:text-[#2d7a46] transition-colors"
            >
              Water-saving tips
            </button>
            <a
              href="#accessibility"
              onClick={(e) => {
                e.preventDefault();
                alert("Accessibility: Designed with 18px body text, high-contrast colors, and large touch targets for all farmers.");
              }}
              className="text-[#63503e] hover:text-[#2d7a46] transition-colors"
            >
              Accessibility
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                alert("Farmer Helpdesk: Toll-Free Kisan Advisory Pilot: 1800-180-1551 (Demonstration)");
              }}
              className="text-[#63503e] hover:text-[#2d7a46] transition-colors"
            >
              Contact & Support
            </a>
          </nav>

        </div>

        {/* Bottom Note */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#63503e]">
          <p>
            © 2026 CGWB Groundwater PS · Demonstration Portal for Indian Agriculture
          </p>
          <div className="flex items-center gap-1.5 text-[#236338] font-medium">
            <Sprout className="h-4 w-4 text-[#2d7a46]" />
            <span>Dedicated to sustainable farming and water security</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
