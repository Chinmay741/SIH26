import React, { useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
} from "recharts";
import { DISTRICT_TRENDS } from "../../lib/mockData";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { TrendingDown, AlertTriangle, CheckCircle2, ArrowRight, Info } from "lucide-react";
import { Link } from "react-router-dom";

export function InsightPreview({ selectedDistrictKey = "jaipur", onDistrictChange }) {
  const [currentKey, setCurrentKey] = useState(selectedDistrictKey);

  const district = DISTRICT_TRENDS[currentKey] || DISTRICT_TRENDS.jaipur;

  const handleKeyChange = (key) => {
    setCurrentKey(key);
    if (onDistrictChange) onDistrictChange(key);
  };

  const getStatusBadge = (statusType, text) => {
    switch (statusType) {
      case "stable":
        return <Badge variant="stable" className="gap-1"><CheckCircle2 className="h-3 w-3" /> {text || "Stable"}</Badge>;
      case "watch":
        return <Badge variant="watch" className="gap-1"><AlertTriangle className="h-3 w-3" /> {text || "Watch"}</Badge>;
      case "declining":
        return <Badge variant="declining" className="gap-1"><TrendingDown className="h-3 w-3" /> {text || "Declining"}</Badge>;
      default:
        return <Badge variant="secondary">{text}</Badge>;
    }
  };

  // Custom Recharts Tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-md border border-[#d6e4dc] bg-white p-3 shadow-md text-left text-xs space-y-1">
          <p className="font-bold text-[#022b17] border-b border-[#e5f2eb] pb-1 mb-1">{label}</p>
          {payload.map((entry, index) => {
            if (entry.value === null || entry.value === undefined) return null;
            return (
              <div key={`item-${index}`} className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-1.5" style={{ color: entry.color }}>
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
                  {entry.name}:
                </span>
                <span className="font-mono font-bold text-[#022b17]">
                  {entry.value.toFixed(1)} m bgl
                </span>
              </div>
            );
          })}
          <p className="text-[10px] text-[#4b6656] pt-1">meters below ground level</p>
        </div>
      );
    }
    return null;
  };

  return (
    <section className="border-b border-[#d6e4dc] bg-[#f4f9f6]/60 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & Explanation */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="inline-flex items-center gap-2">
              <Badge variant="water">District Groundwater Intelligence</Badge>
              <Badge variant="muted" className="text-[11px]">Demonstration View</Badge>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#022b17] leading-snug">
              Understand district-level trajectories & seasonal shifts
            </h2>

            <p className="text-base text-[#4b6656] leading-relaxed">
              Aquifer behavior varies drastically between alluvial basins, hard-rock peninsular tracts, and arid zones. CGWB Groundwater PS aggregates telemetry observations alongside multi-factor predictive models to reveal whether localized water tables are recovering or slipping into deficit.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#e5f2eb] text-[#022b17] text-xs font-bold border border-[#a2d1b6]">
                  ✓
                </div>
                <div className="text-sm">
                  <strong className="text-[#022b17] block font-semibold">Seasonal Infiltration vs. Extraction</strong>
                  <span className="text-[#4b6656]">Track how monsoon rainfall offsets heavy agricultural and urban pumping schedules.</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-amber-100 text-amber-900 text-xs font-bold border border-amber-300">
                  !
                </div>
                <div className="text-sm">
                  <strong className="text-[#022b17] block font-semibold">Early Warning Trigger Points</strong>
                  <span className="text-[#4b6656]">Proactively identify districts shifting from "Stable" to "Watch" prior to severe dry seasons.</span>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link to="/insights">
                <Button variant="outline" className="gap-2 text-sm font-medium border-[#d6e4dc] text-[#022b17] hover:bg-[#f4f9f6]">
                  View Full Regional Breakdown
                  <ArrowRight className="h-4 w-4 text-[#4b6656]" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive Recharts Graph & Location Selector */}
          <div className="lg:col-span-7 w-full">
            <Card className="border-[#d6e4dc] shadow-sm bg-white p-6">
              
              {/* Top Controls: Location Selector + Status Chips */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e5f2eb]">
                <div className="space-y-1 text-left">
                  <label htmlFor="district-select" className="text-xs font-semibold uppercase tracking-wider text-[#4b6656] block">
                    Select Monitoring Location
                  </label>
                  
                  {/* Select dropdown */}
                  <div className="w-full sm:w-72">
                    <Select value={currentKey} onValueChange={handleKeyChange}>
                      <SelectTrigger id="district-select" aria-label="Select monitoring district" className="border-[#d6e4dc]">
                        <SelectValue placeholder="Select location" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="jaipur">Jaipur (Rajasthan)</SelectItem>
                        <SelectItem value="marathwada">Chhatrapati Sambhaji Nagar (Maharashtra)</SelectItem>
                        <SelectItem value="punjab_central">Ludhiana Central (Punjab)</SelectItem>
                        <SelectItem value="coimbatore">Coimbatore Plains (Tamil Nadu)</SelectItem>
                        <SelectItem value="ranchi">Ranchi Plateau (Jharkhand)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Status and sample badge */}
                <div className="flex sm:flex-col items-end justify-between sm:justify-center gap-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#4b6656] hidden sm:inline">Aquifer Status:</span>
                    {getStatusBadge(district.statusType, district.status)}
                  </div>
                  <Badge variant="muted" className="text-[10px] text-[#7cbfa0]">
                    Sample Data
                  </Badge>
                </div>
              </div>

              {/* District Sub-header information */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4 p-3 rounded-lg bg-[#f4f9f6] border border-[#e5f2eb] text-left">
                <div>
                  <span className="text-[11px] text-[#4b6656] block">Current Depth</span>
                  <span className="text-base font-bold text-[#022b17]">{district.currentDepth} m bgl</span>
                </div>
                <div>
                  <span className="text-[11px] text-[#4b6656] block">90d Projection</span>
                  <span className={`text-base font-bold ${district.projectedChange >= 0 ? "text-[#3a6d51]" : "text-rose-700"}`}>
                    {district.projectedChange >= 0 ? `+${district.projectedChange}m (Gain)` : `${district.projectedChange}m (Loss)`}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-[#4b6656] block">Recharge Index</span>
                  <span className="text-sm font-semibold text-[#022b17]">{district.rechargeRate}</span>
                </div>
                <div>
                  <span className="text-[11px] text-[#4b6656] block">Model Confidence</span>
                  <span className="text-sm font-semibold text-[#60a77e]">{district.confidence}</span>
                </div>
              </div>

              {/* Recharts Line Chart */}
              <div className="w-full h-72 pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={district.history}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5f2eb" vertical={false} />
                    <XAxis
                      dataKey="month"
                      tick={{ fill: "#4b6656", fontSize: 11 }}
                      axisLine={{ stroke: "#d6e4dc" }}
                      tickLine={false}
                    />
                    <YAxis
                      domain={['dataMin - 2', 'dataMax + 2']}
                      reversed={true}
                      tick={{ fill: "#4b6656", fontSize: 11 }}
                      axisLine={{ stroke: "#d6e4dc" }}
                      tickLine={false}
                      unit="m"
                    />
                    <RechartsTooltip content={<CustomTooltip />} />
                    <Legend
                      wrapperStyle={{ paddingTop: "12px", fontSize: "12px" }}
                      iconType="circle"
                    />
                    <Line
                      type="monotone"
                      dataKey="observed"
                      name="Observed Depth (Telemetry)"
                      stroke="#60a77e"
                      strokeWidth={2.5}
                      dot={{ r: 4, fill: "#60a77e" }}
                      activeDot={{ r: 6 }}
                      connectNulls={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="predicted"
                      name="Predicted Forecast (30-90d)"
                      stroke="#8c561b"
                      strokeWidth={2.5}
                      strokeDasharray="5 5"
                      dot={{ r: 4, fill: "#8c561b" }}
                      activeDot={{ r: 6 }}
                      connectNulls={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="rechargeBaseline"
                      name="5-Yr Baseline Normal"
                      stroke="#a2d1b6"
                      strokeWidth={1.5}
                      strokeDasharray="2 2"
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Explanation caption */}
              <div className="mt-4 pt-3 border-t border-[#e5f2eb] text-left text-xs text-[#4b6656] flex items-start gap-2">
                <Info className="h-4 w-4 text-[#7cbfa0] shrink-0 mt-0.5" />
                <p>
                  <strong className="text-[#022b17]">Hydrogeological Note:</strong> {district.summary} (Y-axis inverted: higher values represent deeper water table below ground level).
                </p>
              </div>

            </Card>
          </div>

        </div>

      </div>
    </section>
  );
}
