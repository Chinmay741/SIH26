import React, { useState } from "react";
import { Calendar, ArrowRight, Sun, CloudRain, Sprout, CheckCircle2 } from "lucide-react";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";

export function SeasonalAdvisory({ onScrollToLookup }) {
  const [advisoryOpen, setAdvisoryOpen] = useState(false);

  return (
    <section className="border-y-2 border-[#d8c8af] bg-[#f3ede2] py-12 sm:py-16 text-center">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-6">
        
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d8c8af] bg-white px-4 py-1.5 text-xs sm:text-sm font-bold text-[#63503e] shadow-2xs">
          <Calendar className="h-4 w-4 text-[#2d7a46]" />
          Seasonal Crop & Water Planning
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2e1f10] tracking-tight">
          Planning for this season?
        </h2>

        <p className="text-lg sm:text-xl text-[#63503e] max-w-2xl mx-auto leading-relaxed">
          Check local groundwater conditions before deciding your crop and irrigation plan.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Button
            size="lg"
            onClick={onScrollToLookup}
            className="h-14 px-8 rounded-xl bg-[#2d7a46] hover:bg-[#236338] text-white font-bold text-lg sm:text-xl gap-2.5 shadow-md w-full sm:w-auto"
          >
            Check your area water
            <ArrowRight className="h-5 w-5" />
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={() => setAdvisoryOpen(true)}
            className="h-14 px-6 rounded-xl border-2 border-[#d8c8af] bg-white text-[#2e1f10] hover:bg-[#ede3d4] font-bold text-base sm:text-lg gap-2 w-full sm:w-auto"
          >
            View seasonal guidance
          </Button>
        </div>

        {/* Seasonal Guidance Modal */}
        <Dialog open={advisoryOpen} onOpenChange={setAdvisoryOpen}>
          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto bg-white border-[#d8c8af] p-6 sm:p-8 text-left">
            <DialogHeader className="pb-4 border-b border-[#ede3d4]">
              <div className="flex items-center gap-2 mb-1">
                <span className="rounded-full bg-[#eaf5ee] px-3 py-0.5 text-xs font-bold text-[#236338]">
                  Seasonal Calendar
                </span>
              </div>
              <DialogTitle className="text-2xl font-extrabold text-[#2e1f10]">
                Seasonal Groundwater & Crop Advice
              </DialogTitle>
              <DialogDescription className="text-base text-[#63503e]">
                How to align sowing and watering decisions with India's three major agricultural seasons.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-5 py-3">
              
              {/* Kharif */}
              <div className="rounded-xl border border-[#98cfa7] bg-[#eaf5ee] p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#236338] font-extrabold text-lg">
                  <CloudRain className="h-5 w-5" />
                  <h3>Monsoon Season (Kharif: June – Oct)</h3>
                </div>
                <p className="text-sm text-[#2e1f10] leading-relaxed">
                  Focus on catching every raindrop. Clean your farm bunds and desilt check dams so rain recharges your borewell water for the upcoming dry months.
                </p>
              </div>

              {/* Rabi */}
              <div className="rounded-xl border border-[#f3cc8a] bg-[#fef6e9] p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#b87009] font-extrabold text-lg">
                  <Sun className="h-5 w-5" />
                  <h3>Winter Season (Rabi: Nov – March)</h3>
                </div>
                <p className="text-sm text-[#2e1f10] leading-relaxed">
                  Check your block's post-monsoon water level. If it is "Watch" or "Low", choose low-water wheat varieties, chickpea, mustard, or pulses that need only 2 to 3 waterings.
                </p>
              </div>

              {/* Zaid / Summer */}
              <div className="rounded-xl border border-[#d8c8af] bg-[#fdfbf7] p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#63503e] font-extrabold text-lg">
                  <Sprout className="h-5 w-5 text-[#2d7a46]" />
                  <h3>Summer Season (Zaid: April – May)</h3>
                </div>
                <p className="text-sm text-[#2e1f10] leading-relaxed">
                  Water tables reach their lowest point. Strictly avoid flood irrigation. Only grow summer vegetables or fodder if you have high-efficiency drip systems installed.
                </p>
              </div>

            </div>
          </DialogContent>
        </Dialog>

      </div>
    </section>
  );
}
