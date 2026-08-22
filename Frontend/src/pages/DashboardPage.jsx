import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Download, ArrowRight } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card } from "../components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { HOTSPOT_STATIONS } from "../lib/mockData";

export function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedStation, setSelectedStation] = useState(HOTSPOT_STATIONS[0]);

  const filteredStations = HOTSPOT_STATIONS.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || s.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex-1 bg-white py-8 text-left text-xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#e5e0d8]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="water">National Telemetry Hub</Badge>
              <Badge variant="muted" className="text-[11px]">Prototype Explorer</Badge>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1c1917]">
              Groundwater Dashboard & Hydrograph Grid
            </h1>
            <p className="text-xs text-[#6e6255]">
              Real-time piezometric station records, aquifer drawdown ratings, and 90-day projections.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              className="h-8 px-3 border border-[#d5cebf] bg-white text-xs font-semibold text-[#1c1917] hover:bg-[#faf8f5] flex items-center gap-1.5 rounded-sm transition-colors"
              onClick={() => alert("Demonstration export triggered (CSV Mock).")}
            >
              <Download className="h-3.5 w-3.5 text-[#6e6255]" />
              <span>Export Telemetry</span>
            </button>
            <Link to="/" className="action-link">
              <span>Back to Overview</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="border border-[#e5e0d8] p-4 bg-[#faf8f5]">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            <div className="sm:col-span-6 relative">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#6e6255]" />
              <input
                placeholder="Search by district name, station ID, or river basin..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-[#d5cebf] bg-white py-1.5 pl-9 pr-2 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full border border-[#d5cebf] bg-white px-2 py-1.5 text-xs text-[#1c1917] focus:border-[#236338] focus:outline-none"
              >
                <option value="all">All Status Categories</option>
                <option value="stable">Stable Aquifers</option>
                <option value="watch">Watch / Moderate Stress</option>
                <option value="critical">Critical / Declining</option>
              </select>
            </div>
            <div className="sm:col-span-3 flex justify-end">
              <span className="text-xs text-[#6e6255]">
                Showing <strong className="text-[#1c1917]">{filteredStations.length}</strong> monitoring stations
              </span>
            </div>
          </div>
        </div>

        {/* Main Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Station Table */}
          <div className="lg:col-span-8 space-y-4">
            <div className="border border-[#e5e0d8] overflow-hidden bg-white">
              <div className="p-3 border-b border-[#e5e0d8] bg-[#faf8f5] flex items-center justify-between">
                <span className="text-xs font-bold text-[#1c1917]">Observation Well Stations</span>
                <span className="text-[11px] text-[#6e6255]">National Hydrograph Network</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#faf8f5] text-[11px] uppercase text-[#6e6255] font-semibold border-b border-[#e5e0d8]">
                    <tr>
                      <th className="py-2.5 px-4">Station ID</th>
                      <th className="py-2.5 px-4">Location / Aquifer</th>
                      <th className="py-2.5 px-4">Current Depth</th>
                      <th className="py-2.5 px-4">Trend Status</th>
                      <th className="py-2.5 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f0ece5] bg-white">
                    {filteredStations.map((station) => {
                      const isSelected = selectedStation.id === station.id;
                      return (
                        <tr
                          key={station.id}
                          className={`hover:bg-[#faf8f5] transition-colors cursor-pointer ${
                            isSelected ? "bg-[#f5f1ea]" : ""
                          }`}
                          onClick={() => setSelectedStation(station)}
                        >
                          <td className="py-2.5 px-4 font-mono font-medium text-[#1b5e91]">
                            {station.id}
                          </td>
                          <td className="py-2.5 px-4 font-semibold text-[#1c1917]">
                            {station.name}
                          </td>
                          <td className="py-2.5 px-4 font-mono text-[#1c1917]">
                            {station.level}
                          </td>
                          <td className="py-2.5 px-4">
                            <span
                              className={`font-bold ${
                                station.status === "Critical"
                                  ? "text-[#b3261e]"
                                  : station.status === "Watch"
                                  ? "text-[#b87009]"
                                  : "text-[#236338]"
                              }`}
                            >
                              ● {station.status}
                            </span>
                          </td>
                          <td className="py-2.5 px-4 text-right">
                            <button
                              type="button"
                              className="action-link-sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedStation(station);
                              }}
                            >
                              <span>Inspect</span>
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Detailed Inspector Panel */}
          <div className="lg:col-span-4 space-y-4">
            <div className="border border-[#e5e0d8] p-4 bg-[#faf8f5] space-y-3">
              <div className="flex items-center justify-between border-b border-[#e5e0d8] pb-2">
                <div>
                  <span className="text-[10px] text-[#6e6255] font-mono">STATION TELEMETRY</span>
                  <h3 className="text-sm font-bold text-[#1c1917]">{selectedStation.name}</h3>
                </div>
                <span
                  className={`text-[11px] font-bold ${
                    selectedStation.status === "Critical"
                      ? "text-[#b3261e]"
                      : selectedStation.status === "Watch"
                      ? "text-[#b87009]"
                      : "text-[#236338]"
                  }`}
                >
                  ● {selectedStation.status}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-[#f0ece5]">
                  <span className="text-[#6e6255]">Current Water Depth:</span>
                  <strong className="text-[#1c1917]">{selectedStation.level}</strong>
                </div>
                <div className="flex justify-between py-1 border-b border-[#f0ece5]">
                  <span className="text-[#6e6255]">Aquifer Unit:</span>
                  <strong className="text-[#1c1917]">{selectedStation.aquifer}</strong>
                </div>
                <div className="flex justify-between py-1 border-b border-[#f0ece5]">
                  <span className="text-[#6e6255]">Telemetry Sensor:</span>
                  <strong className="text-[#236338]">DWLR Auto-Log Active</strong>
                </div>
              </div>

              <div className="pt-2">
                <Link to="/village" className="action-link w-full justify-center">
                  <span>View Village Level Intervention</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
