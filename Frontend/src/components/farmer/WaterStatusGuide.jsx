import React from "react";
import { CheckCircle2, AlertTriangle, AlertCircle, HelpCircle } from "lucide-react";

export function WaterStatusGuide() {
  const statusLevels = [
    {
      id: "good",
      color: "green",
      title: "Good — Water level is stable",
      icon: CheckCircle2,
      simpleSentence: "The underground water level is normal for this time of year, and standard irrigation is fine.",
      borderClass: "border-[#98cfa7] bg-[#eaf5ee]",
      badgeClass: "bg-[#2d7a46] text-white",
      iconColor: "text-[#2d7a46]",
    },
    {
      id: "watch",
      color: "amber",
      title: "Watch — Use water carefully",
      icon: AlertTriangle,
      simpleSentence: "The water level is dropping faster than normal, so avoid over-watering and irrigate in early mornings.",
      borderClass: "border-[#f3cc8a] bg-[#fef6e9]",
      badgeClass: "bg-[#b87009] text-white",
      iconColor: "text-[#b87009]",
    },
    {
      id: "low",
      color: "red",
      title: "Low — Plan irrigation carefully",
      icon: AlertCircle,
      simpleSentence: "Groundwater is deep and scarce, so prioritize critical crops and use water-saving drip or sprinkler methods.",
      borderClass: "border-[#f3a5a0] bg-[#fdf0ef]",
      badgeClass: "bg-[#b3261e] text-white",
      iconColor: "text-[#b3261e]",
    },
  ];

  return (
    <section className="border-b border-[#e5dcce] bg-[#fcfaf6] py-12 sm:py-16 text-left">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="max-w-2xl text-left space-y-2 mb-10">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ede3d4] px-3.5 py-1 text-xs sm:text-sm font-bold text-[#63503e]">
            <HelpCircle className="h-4 w-4 text-[#2d7a46]" />
            Understanding the Indicators
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#2e1f10] tracking-tight">
            What does the water level mean?
          </h2>
          <p className="text-base sm:text-lg text-[#63503e]">
            We keep the results simple so you can quickly decide your irrigation schedule without confusing technical numbers.
          </p>
        </div>

        {/* 3 Large Visual Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {statusLevels.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border-2 p-6 sm:p-7 flex flex-col justify-between space-y-4 shadow-sm transition-transform hover:-translate-y-1 ${item.borderClass}`}
              >
                <div className="space-y-4">
                  {/* Top Icon and Badge */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm">
                      <Icon className={`h-7 w-7 ${item.iconColor}`} />
                    </div>
                    <span className={`px-3 py-1 rounded-lg text-xs sm:text-sm font-bold ${item.badgeClass}`}>
                      {item.id.toUpperCase()}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#2e1f10] leading-snug">
                    {item.title}
                  </h3>

                  {/* One Simple Sentence Explanation */}
                  <p className="text-base sm:text-lg text-[#2e1f10] leading-relaxed font-medium">
                    {item.simpleSentence}
                  </p>
                </div>

                {/* Bottom simple tip line */}
                <div className="pt-4 border-t border-black/10 text-xs sm:text-sm font-semibold text-[#63503e]">
                  {item.id === "good" && "✓ Normal seasonal crops recommended"}
                  {item.id === "watch" && "! Avoid daytime water evaporation"}
                  {item.id === "low" && "⚠️ Switch to low-water crops (millets/pulses)"}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
