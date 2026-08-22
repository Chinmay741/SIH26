import React, { useState } from "react";
import { HeroSection } from "../components/landing/HeroSection";
import { MetricStrip } from "../components/landing/MetricStrip";
import { FeatureCards } from "../components/landing/FeatureCards";
import { InsightPreview } from "../components/landing/InsightPreview";
import { CallToAction } from "../components/landing/CallToAction";
import { MethodologyModal } from "../components/landing/MethodologyModal";

export function HomePage() {
  const [methodologyOpen, setMethodologyOpen] = useState(false);
  const [selectedDistrict, setSelectedDistrict] = useState("jaipur");

  const handleSelectHotspot = (station) => {
    // Map station to district key if matching
    if (station.id === "RJ-201") setSelectedDistrict("jaipur");
    else if (station.id === "MH-308") setSelectedDistrict("marathwada");
    else if (station.id === "NW-104") setSelectedDistrict("punjab_central");
    else if (station.id === "TN-505") setSelectedDistrict("coimbatore");
    else if (station.id === "JH-602") setSelectedDistrict("ranchi");
  };

  return (
    <main className="flex-1">
      {/* 1. Hero Section */}
      <HeroSection
        onOpenMethodology={() => setMethodologyOpen(true)}
        onSelectHotspot={handleSelectHotspot}
      />

      {/* 2. Trust/Summary Metric Strip */}
      <MetricStrip />

      {/* 3. “From data to decisions” Feature Section */}
      <FeatureCards />

      {/* 4. Insight Preview Section */}
      <InsightPreview
        selectedDistrictKey={selectedDistrict}
        onDistrictChange={setSelectedDistrict}
      />

      {/* 5. Call To Action Section */}
      <CallToAction onOpenMethodology={() => setMethodologyOpen(true)} />

      {/* Technical Methodology Dialog */}
      <MethodologyModal
        open={methodologyOpen}
        onOpenChange={setMethodologyOpen}
      />
    </main>
  );
}
