import React, { useState } from "react";
import { Clock, Droplets, Sprout, ArrowRight, BookOpen, Layers, Shield, Compass, CheckCircle } from "lucide-react";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { FARMING_TIPS } from "../../lib/farmerData";

export function FarmingTipsSection() {
  const [tipsModalOpen, setTipsModalOpen] = useState(false);

  const iconMap = {
    Clock: Clock,
    Droplet: Droplets,
    Sprout: Sprout,
    Layers: Layers,
    Shield: Shield,
    Compass: Compass,
  };

  const mainThreeTips = FARMING_TIPS.slice(0, 3);

  return (
    <section className="border-b border-[#e5dcce] bg-[#fdfbf7] py-12 sm:py-16 text-left">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf5ee] px-3.5 py-1 text-xs sm:text-sm font-bold text-[#236338]">
              <Sprout className="h-4 w-4 text-[#2d7a46]" />
              Practical Water Stewardship
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#2e1f10] tracking-tight">
              Simple tips for using water wisely
            </h2>
            <p className="text-base sm:text-lg text-[#63503e]">
              Small changes in watering timing and field methods can protect your groundwater table and increase crop yield.
            </p>
          </div>

          <Button
            variant="outline"
            onClick={() => setTipsModalOpen(true)}
            className="h-12 px-5 rounded-xl border-2 border-[#d8c8af] bg-white text-[#2e1f10] hover:bg-[#f3ede2] font-bold text-base gap-2 shrink-0 self-start sm:self-auto"
          >
            <BookOpen className="h-4 w-4 text-[#2d7a46]" />
            See more farming tips
          </Button>
        </div>

        {/* 3 Main Illustrated Tips */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mainThreeTips.map((tip) => {
            const Icon = iconMap[tip.icon] || Droplets;
            return (
              <div
                key={tip.id}
                className="rounded-2xl border-2 border-[#d8c8af] bg-white p-6 sm:p-7 flex flex-col justify-between space-y-4 shadow-sm hover:border-[#2d7a46] transition-colors"
              >
                <div className="space-y-4">
                  
                  {/* Icon Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eaf5ee] text-[#2d7a46] border border-[#98cfa7]/50 shadow-xs">
                      <Icon className="h-7 w-7" />
                    </div>
                    <span className="rounded-md bg-[#f3ede2] px-2.5 py-1 text-xs font-bold text-[#63503e]">
                      {tip.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#2e1f10] leading-snug">
                    {tip.title}
                  </h3>

                  {/* Plain Language Explanation */}
                  <p className="text-base text-[#63503e] leading-relaxed">
                    {tip.simpleText}
                  </p>

                </div>

                <div className="pt-4 border-t border-[#f3ede2] flex items-center gap-1.5 text-xs font-semibold text-[#2d7a46]">
                  <CheckCircle className="h-4 w-4" />
                  <span>Recommended for all field crops</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Full Tips Dialog */}
        <Dialog open={tipsModalOpen} onOpenChange={setTipsModalOpen}>
          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto bg-white border-[#d8c8af] p-6 sm:p-8">
            <DialogHeader className="pb-4 border-b border-[#ede3d4] text-left">
              <div className="flex items-center gap-2 mb-1">
                <span className="rounded-full bg-[#eaf5ee] px-3 py-0.5 text-xs font-bold text-[#236338]">
                  Complete Farmer Guide
                </span>
              </div>
              <DialogTitle className="text-2xl font-extrabold text-[#2e1f10]">
                Water-Saving Tips for Farming Communities
              </DialogTitle>
              <DialogDescription className="text-base text-[#63503e]">
                Practical, low-cost steps every farmer can take to save water, cut electricity bills, and protect local wells.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-3 text-left">
              {FARMING_TIPS.map((tip, idx) => {
                const Icon = iconMap[tip.icon] || Droplets;
                return (
                  <div
                    key={tip.id}
                    className="rounded-xl border border-[#ede3d4] bg-[#fdfbf7] p-4 flex items-start gap-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaf5ee] text-[#2d7a46]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#63503e] uppercase">
                          Tip #{idx + 1}
                        </span>
                        <span className="text-xs text-[#a38c6b]">· {tip.tag}</span>
                      </div>
                      <h4 className="text-lg font-bold text-[#2e1f10]">
                        {tip.title}
                      </h4>
                      <p className="text-sm text-[#63503e] leading-relaxed">
                        {tip.simpleText}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </DialogContent>
        </Dialog>

      </div>
    </section>
  );
}
