import React, { useRef, useState } from "react";
import { FarmerNavbar } from "../components/farmer/FarmerNavbar";
import { FarmerHero } from "../components/farmer/FarmerHero";
import { AreaLookupPanel } from "../components/farmer/AreaLookupPanel";
import { WaterStatusGuide } from "../components/farmer/WaterStatusGuide";
import { FarmingTipsSection } from "../components/farmer/FarmingTipsSection";
import { SeasonalAdvisory } from "../components/farmer/SeasonalAdvisory";
import { TrustSection } from "../components/farmer/TrustSection";
import { FarmerFooter } from "../components/farmer/FarmerFooter";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "../components/ui/dialog";
import { Sprout, Droplets, CheckCircle2, ShieldCheck, HelpCircle } from "lucide-react";

export function FarmerHomePage() {
  const lookupRef = useRef(null);
  const [helpDialogOpen, setHelpDialogOpen] = useState(false);
  const [tipsDialogOpen, setTipsDialogOpen] = useState(false);

  const scrollToLookup = () => {
    if (lookupRef.current) {
      lookupRef.current.scrollIntoView({ behavior: "smooth" });
      const selectElem = document.getElementById("state-select");
      if (selectElem) {
        setTimeout(() => selectElem.focus(), 400);
      }
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#fcfaf6] text-[#2e1f10]">
      {/* 1. Simple Top Header */}
      <FarmerNavbar onScrollToLookup={scrollToLookup} />

      <main className="flex-1">
        {/* 2. Hero Section */}
        <FarmerHero
          onScrollToLookup={scrollToLookup}
          onOpenHelpDialog={() => setHelpDialogOpen(true)}
        />

        {/* 3. "Check your area" Panel */}
        <AreaLookupPanel innerRef={lookupRef} />

        {/* 4. Friendly Groundwater Status Section */}
        <WaterStatusGuide />

        {/* 5. Farming Guidance Section */}
        <FarmingTipsSection />

        {/* 6. Seasonal Advisory Banner */}
        <SeasonalAdvisory onScrollToLookup={scrollToLookup} />

        {/* 7. Trust and Clarity Section */}
        <TrustSection />
      </main>

      {/* 8. Footer */}
      <FarmerFooter
        onOpenHelpDialog={() => setHelpDialogOpen(true)}
        onOpenTipsDialog={() => setTipsDialogOpen(true)}
      />

      {/* "How this helps farmers" Modal */}
      <Dialog open={helpDialogOpen} onOpenChange={setHelpDialogOpen}>
        <DialogContent className="max-w-xl bg-white border-[#d8c8af] p-6 sm:p-8 text-left">
          <DialogHeader className="pb-4 border-b border-[#ede3d4]">
            <div className="flex items-center gap-2 mb-1">
              <span className="rounded-full bg-[#eaf5ee] px-3 py-0.5 text-xs font-bold text-[#236338]">
                Farmer Guide
              </span>
            </div>
            <DialogTitle className="text-2xl font-extrabold text-[#2e1f10]">
              How CGWB Groundwater PS Helps Your Farm
            </DialogTitle>
            <DialogDescription className="text-base text-[#63503e]">
              A free service to help you plan watering, reduce pump costs, and protect your crop investment.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-3">
            
            <div className="flex items-start gap-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eaf5ee] text-[#2d7a46] font-bold">
                1
              </div>
              <div className="space-y-0.5">
                <h4 className="font-bold text-lg text-[#2e1f10]">Know before you sow</h4>
                <p className="text-sm text-[#63503e] leading-relaxed">
                  Before buying seeds, check if your block has sufficient water for heavy crops or if you should plant resilient pulses and millets.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e9f2f8] text-[#1b5e91] font-bold">
                2
              </div>
              <div className="space-y-0.5">
                <h4 className="font-bold text-lg text-[#2e1f10]">Save electricity & diesel</h4>
                <p className="text-sm text-[#63503e] leading-relaxed">
                  By watering during optimal hours and using simple soil mulching, you run pump motors for fewer hours each week.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ede3d4] text-[#63503e] font-bold">
                3
              </div>
              <div className="space-y-0.5">
                <h4 className="font-bold text-lg text-[#2e1f10]">Prevent borewell failure</h4>
                <p className="text-sm text-[#63503e] leading-relaxed">
                  Avoid excessive pumping when nearby wells are deep. Village-level water management prevents tubewells from going dry in summer.
                </p>
              </div>
            </div>

          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
