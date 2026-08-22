import React from "react";
import { CheckCircle2, MapPin, Smartphone, Info, ShieldCheck } from "lucide-react";

export function TrustSection() {
  const points = [
    {
      icon: CheckCircle2,
      title: "Easy-to-understand water status",
      desc: "Clear green, amber, and red indicators instead of complicated charts or technical terms.",
    },
    {
      icon: MapPin,
      title: "Local area information",
      desc: "Get information specific to your own block and district so you can act on real local conditions.",
    },
    {
      icon: Smartphone,
      title: "Designed for phone use",
      desc: "Large text, simple buttons, and fast loading so you can check easily on any mobile phone in the field.",
    },
  ];

  return (
    <section className="border-b border-[#e5dcce] bg-[#fcfaf6] py-12 sm:py-16 text-left">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        
        {/* Header */}
        <div className="max-w-2xl text-left space-y-2 mb-10">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ede3d4] px-3.5 py-1 text-xs sm:text-sm font-bold text-[#63503e]">
            <ShieldCheck className="h-4 w-4 text-[#2d7a46]" />
            Farmer First Design
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#2e1f10] tracking-tight">
            Information made simple
          </h2>
          <p className="text-base sm:text-lg text-[#63503e]">
            Built specifically to help farmers make quick, confident decisions about watering and crops.
          </p>
        </div>

        {/* 3 Trust Points */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {points.map((pt, idx) => {
            const Icon = pt.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl border-2 border-[#d8c8af] bg-white p-6 space-y-3 shadow-sm text-left"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf5ee] text-[#2d7a46]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#2e1f10]">
                  {pt.title}
                </h3>
                <p className="text-sm sm:text-base text-[#63503e] leading-relaxed">
                  {pt.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Visible Demonstration Notice */}
        <div className="mt-8 rounded-xl border border-[#d8c8af] bg-[#f3ede2] p-4 flex items-start sm:items-center gap-3 text-xs sm:text-sm text-[#63503e]">
          <Info className="h-5 w-5 text-[#63503e] shrink-0 mt-0.5 sm:mt-0" />
          <p>
            <strong>Demo interface:</strong> Information shown here is illustrative for demonstration and user feedback. Please refer to official local agricultural extension offices for formal advisories.
          </p>
        </div>

      </div>
    </section>
  );
}
