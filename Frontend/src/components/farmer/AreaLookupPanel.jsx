import React, { useState } from "react";
import { Search, MapPin, CheckCircle2, AlertTriangle, AlertCircle, Droplets, ArrowDown, Sparkles, RefreshCw } from "lucide-react";
import { Button } from "../ui/button";
import { FARMER_LOCATIONS } from "../../lib/farmerData";

export function AreaLookupPanel({ innerRef }) {
  const [selectedState, setSelectedState] = useState("rajasthan");
  const [selectedDistrict, setSelectedDistrict] = useState("jaipur");
  const [selectedBlock, setSelectedBlock] = useState("sanganer");
  const [activeResult, setActiveResult] = useState(
    FARMER_LOCATIONS.rajasthan.districts.jaipur.blocks.sanganer
  );
  const [searchedLocationName, setSearchedLocationName] = useState({
    stateName: "Rajasthan",
    districtName: "Jaipur",
    blockName: "Sanganer Block",
  });

  // Handle State Change
  const handleStateChange = (e) => {
    const newStateKey = e.target.value;
    setSelectedState(newStateKey);
    const firstDistrictKey = Object.keys(FARMER_LOCATIONS[newStateKey].districts)[0];
    setSelectedDistrict(firstDistrictKey);
    const firstBlockKey = Object.keys(
      FARMER_LOCATIONS[newStateKey].districts[firstDistrictKey].blocks
    )[0];
    setSelectedBlock(firstBlockKey);
  };

  // Handle District Change
  const handleDistrictChange = (e) => {
    const newDistrictKey = e.target.value;
    setSelectedDistrict(newDistrictKey);
    const firstBlockKey = Object.keys(
      FARMER_LOCATIONS[selectedState].districts[newDistrictKey].blocks
    )[0];
    setSelectedBlock(firstBlockKey);
  };

  // Handle Block Change
  const handleBlockChange = (e) => {
    setSelectedBlock(e.target.value);
  };

  // Submit search
  const handleShowStatus = (e) => {
    e.preventDefault();
    const result =
      FARMER_LOCATIONS[selectedState]?.districts[selectedDistrict]?.blocks[selectedBlock];
    if (result) {
      setActiveResult(result);
      setSearchedLocationName({
        stateName: FARMER_LOCATIONS[selectedState].name,
        districtName: FARMER_LOCATIONS[selectedState].districts[selectedDistrict].name,
        blockName: result.name,
      });
    }
  };

  const currentDistricts = FARMER_LOCATIONS[selectedState]?.districts || {};
  const currentBlocks = currentDistricts[selectedDistrict]?.blocks || {};

  return (
    <section
      id="lookup-section"
      ref={innerRef}
      className="scroll-mt-24 border-b border-[#e5dcce] bg-[#fdfbf7] py-12 sm:py-16 text-left"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        
        {/* Main Panel Container */}
        <div className="rounded-3xl border-3 border-[#d8c8af] bg-white p-6 sm:p-10 shadow-sm space-y-8">
          
          {/* Header */}
          <div className="text-center sm:text-left space-y-2 border-b border-[#ede3d4] pb-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#e9f2f8] px-3.5 py-1 text-xs sm:text-sm font-bold text-[#154c79]">
              <MapPin className="h-4 w-4 text-[#1b5e91]" />
              Quick Area Check
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#2e1f10] tracking-tight">
              Find groundwater information near your farm
            </h2>
            <p className="text-base sm:text-lg text-[#63503e]">
              Select your state, district, and block below to see the latest groundwater status and seasonal irrigation advice.
            </p>
          </div>

          {/* Step-by-Step Form */}
          <form onSubmit={handleShowStatus} className="space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              
              {/* Step 1: Select State */}
              <div className="space-y-2">
                <label
                  htmlFor="state-select"
                  className="block text-base sm:text-lg font-bold text-[#2e1f10]"
                >
                  1. State
                </label>
                <div className="relative">
                  <select
                    id="state-select"
                    value={selectedState}
                    onChange={handleStateChange}
                    className="w-full h-14 rounded-xl border-2 border-[#d8c8af] bg-[#fdfbf7] px-4 py-2 text-base sm:text-lg font-semibold text-[#2e1f10] focus:border-[#2d7a46] focus:bg-white focus:outline-none transition-colors appearance-none cursor-pointer"
                  >
                    {Object.entries(FARMER_LOCATIONS).map(([key, item]) => (
                      <option key={key} value={key}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#63503e]">
                    ▼
                  </div>
                </div>
              </div>

              {/* Step 2: Select District */}
              <div className="space-y-2">
                <label
                  htmlFor="district-select"
                  className="block text-base sm:text-lg font-bold text-[#2e1f10]"
                >
                  2. District
                </label>
                <div className="relative">
                  <select
                    id="district-select"
                    value={selectedDistrict}
                    onChange={handleDistrictChange}
                    className="w-full h-14 rounded-xl border-2 border-[#d8c8af] bg-[#fdfbf7] px-4 py-2 text-base sm:text-lg font-semibold text-[#2e1f10] focus:border-[#2d7a46] focus:bg-white focus:outline-none transition-colors appearance-none cursor-pointer"
                  >
                    {Object.entries(currentDistricts).map(([key, item]) => (
                      <option key={key} value={key}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#63503e]">
                    ▼
                  </div>
                </div>
              </div>

              {/* Step 3: Select Block */}
              <div className="space-y-2">
                <label
                  htmlFor="block-select"
                  className="block text-base sm:text-lg font-bold text-[#2e1f10]"
                >
                  3. Block / Taluka
                </label>
                <div className="relative">
                  <select
                    id="block-select"
                    value={selectedBlock}
                    onChange={handleBlockChange}
                    className="w-full h-14 rounded-xl border-2 border-[#d8c8af] bg-[#fdfbf7] px-4 py-2 text-base sm:text-lg font-semibold text-[#2e1f10] focus:border-[#2d7a46] focus:bg-white focus:outline-none transition-colors appearance-none cursor-pointer"
                  >
                    {Object.entries(currentBlocks).map(([key, item]) => (
                      <option key={key} value={key}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#63503e]">
                    ▼
                  </div>
                </div>
              </div>

            </div>

            {/* Large Blue Action Button & Supportive Text */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
              <Button
                type="submit"
                size="lg"
                className="h-14 px-8 rounded-xl bg-[#1b5e91] hover:bg-[#154c79] text-white font-bold text-lg sm:text-xl gap-2 shadow-md flex items-center justify-center"
              >
                <Droplets className="h-6 w-6 text-white" />
                Show water status
              </Button>

              <span className="text-sm font-medium text-[#63503e] text-center sm:text-right">
                ✓ Free public service · No registration needed
              </span>
            </div>

          </form>

          {/* Interactive Result Card */}
          {activeResult && (
            <div
              className={`rounded-2xl border-2 p-6 sm:p-8 space-y-5 transition-all duration-300 ${
                activeResult.color === "green"
                  ? "border-[#98cfa7] bg-[#eaf5ee]"
                  : activeResult.color === "amber"
                  ? "border-[#f3cc8a] bg-[#fef6e9]"
                  : "border-[#f3a5a0] bg-[#fdf0ef]"
              }`}
            >
              
              {/* Location Name & Status Badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-black/10">
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#63503e]">
                    <MapPin className="h-4 w-4" />
                    <span>
                      {searchedLocationName.blockName}, {searchedLocationName.districtName},{" "}
                      {searchedLocationName.stateName}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#2e1f10] mt-1">
                    Water Status: {activeResult.status}
                  </h3>
                </div>

                {/* Big Status Badge */}
                <div
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-base sm:text-lg font-bold w-fit ${
                    activeResult.color === "green"
                      ? "bg-[#2d7a46] text-white"
                      : activeResult.color === "amber"
                      ? "bg-[#b87009] text-white"
                      : "bg-[#b3261e] text-white"
                  }`}
                >
                  {activeResult.color === "green" && <CheckCircle2 className="h-6 w-6" />}
                  {activeResult.color === "amber" && <AlertTriangle className="h-6 w-6" />}
                  {activeResult.color === "red" && <AlertCircle className="h-6 w-6" />}
                  <span>{activeResult.statusLabel}</span>
                </div>
              </div>

              {/* Depth & Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-white p-4 border border-black/10 text-left">
                  <span className="text-xs uppercase font-bold text-[#63503e] block mb-1">
                    Estimated Groundwater Depth
                  </span>
                  <p className="text-2xl font-extrabold text-[#2e1f10]">
                    {activeResult.depth}
                  </p>
                  <p className="text-sm text-[#63503e] mt-1">
                    {activeResult.depthSummary}
                  </p>
                </div>

                <div className="rounded-xl bg-white p-4 border border-black/10 text-left">
                  <span className="text-xs uppercase font-bold text-[#63503e] block mb-1">
                    Seasonal Infiltration Condition
                  </span>
                  <p className="text-base font-bold text-[#2e1f10]">
                    {activeResult.recharge}
                  </p>
                  <p className="text-xs text-[#63503e] mt-1">
                    Based on block rainfall & check-dam network.
                  </p>
                </div>
              </div>

              {/* Practical Guidance for the Farmer */}
              <div className="rounded-xl bg-white p-5 border border-black/10 text-left space-y-2">
                <span className="text-sm font-bold text-[#2e1f10] flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-[#2d7a46]" />
                  What you should do this season:
                </span>
                <p className="text-base sm:text-lg text-[#2e1f10] leading-relaxed font-medium">
                  {activeResult.advice}
                </p>
              </div>

              {/* Demo note footer */}
              <div className="flex items-center justify-between text-xs text-[#63503e] pt-1">
                <span>Demonstration data for interface testing.</span>
                <span className="font-semibold">CGWB Advisory Pilot</span>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}
