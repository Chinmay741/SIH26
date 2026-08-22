import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Download } from "lucide-react";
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
    <div className="flex-1 bg-[#fcfdfc] py-8 text-left">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#d6e4dc]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="water">National Telemetry Hub</Badge>
              <Badge variant="muted" className="text-[11px]">Prototype Explorer</Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#022b17]">
              Groundwater Dashboard & Hydrograph Grid
            </h1>
            <p className="text-sm text-[#4b6656]">
              Real-time piezometric station records, aquifer drawdown ratings, and 90-day projections.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Button variant="outline" size="sm" className="gap-1.5 border-[#d6e4dc] text-[#022b17]" onClick={() => alert("Demonstration export triggered (CSV Mock).")}>
              <Download className="h-4 w-4 text-[#4b6656]" />
              Export Telemetry
            </Button>
            <Link to="/">
              <Button size="sm" variant="secondary">
                Back to Overview
              </Button>
            </Link>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <Card className="border-[#d6e4dc] p-4 bg-white">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            <div className="sm:col-span-6 relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#7cbfa0]" />
              <Input
                placeholder="Search by district name, station ID, or river basin..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 border-[#d6e4dc]"
              />
            </div>
            <div className="sm:col-span-3">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="border-[#d6e4dc]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status Categories</SelectItem>
                  <SelectItem value="stable">Stable Aquifers</SelectItem>
                  <SelectItem value="watch">Watch / Moderate Stress</SelectItem>
                  <SelectItem value="critical">Critical / Declining</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="sm:col-span-3 flex justify-end">
              <span className="text-xs text-[#4b6656]">
                Showing <strong className="text-[#022b17]">{filteredStations.length}</strong> monitoring stations
              </span>
            </div>
          </div>
        </Card>

        {/* Main Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Station Table */}
          <div className="lg:col-span-8 space-y-4">
            <Card className="border-[#d6e4dc] overflow-hidden bg-white">
              <div className="p-4 border-b border-[#e5f2eb] bg-white flex items-center justify-between">
                <span className="text-sm font-bold text-[#022b17]">Observation Well Stations</span>
                <span className="text-xs text-[#4b6656]">National Hydrograph Network</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#f4f9f6] text-xs uppercase text-[#4b6656] font-semibold border-b border-[#d6e4dc]">
                    <tr>
                      <th className="py-3 px-4">Station ID</th>
                      <th className="py-3 px-4">Location / Aquifer</th>
                      <th className="py-3 px-4">Current Depth</th>
                      <th className="py-3 px-4">Trend Status</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5f2eb] bg-white">
                    {filteredStations.map((station) => {
                      const isSelected = selectedStation.id === station.id;
                      return (
                        <tr
                          key={station.id}
                          className={`hover:bg-[#f4f9f6] transition-colors cursor-pointer ${
                            isSelected ? "bg-[#e5f2eb]/70" : ""
                          }`}
                          onClick={() => setSelectedStation(station)}
                        >
                          <td className="py-3 px-4 font-mono font-medium text-[#022b17]">
                            {station.id}
                          </td>
                          <td className="py-3 px-4 font-semibold text-[#022b17]">
                            {station.name}
                          </td>
                          <td className="py-3 px-4 font-mono text-[#022b17]">
                            {station.level}
                          </td>
                          <td className="py-3 px-4">
                            <Badge
                              variant={
                                station.status === "Critical"
                                  ? "declining"
                                  : station.status === "Watch"
                                  ? "watch"
                                  : "stable"
                              }
                              className="text-[10px]"
                            >
                              {station.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-xs text-[#60a77e] hover:text-[#498a65]"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedStation(station);
                              }}
                            >
                              Inspect
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          {/* Detailed Inspector Panel */}
          <div className="lg:col-span-4 space-y-4">
            <Card className="border-[#d6e4dc] p-5 bg-white space-y-4">
              <div className="flex items-center justify-between border-b border-[#e5f2eb] pb-3">
                <div>
                  <span className="text-xs text-[#4b6656] font-mono">STATION TELEMETRY</span>
                  <h3 className="text-base font-bold text-[#022b17]">{selectedStation.name}</h3>
                </div>
                <Badge
                  variant={
                    selectedStation.status === "Critical"
                      ? "declining"
                      : selectedStation.status === "Watch"
                      ? "watch"
                      : "stable"
                  }
                >
                  {selectedStation.status}
                </Badge>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-1 border-b border-[#f4f9f6]">
                  <span className="text-[#4b6656]">Hydrograph ID:</span>
                  <span className="font-mono font-semibold text-[#022b17]">{selectedStation.id}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#f4f9f6]">
                  <span className="text-[#4b6656]">Water Depth (bgl):</span>
                  <span className="font-bold text-[#022b17]">{selectedStation.level}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#f4f9f6]">
                  <span className="text-[#4b6656]">Seasonal Trend:</span>
                  <span className="font-medium text-[#022b17]">{selectedStation.trend}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#f4f9f6]">
                  <span className="text-[#4b6656]">Geo Coordinates:</span>
                  <span className="font-mono text-xs text-[#4b6656]">{selectedStation.lat.toFixed(2)}°N, {selectedStation.lng.toFixed(2)}°E</span>
                </div>
              </div>

              <div className="rounded bg-[#e5f2eb] border border-[#a2d1b6]/60 p-3 text-xs text-[#022b17] space-y-1">
                <span className="font-semibold block text-[#022b17]">Hydrological Recommendation:</span>
                <p className="text-[#4b6656]">
                  {selectedStation.status === "Critical"
                    ? "Recommend artificial recharge prioritization, sprinkler adoption in non-paddy crops, and immediate check dam maintenance."
                    : selectedStation.status === "Watch"
                    ? "Monitor pre-monsoon drawdown closely. Implement community water budgeting in adjacent gram panchayats."
                    : "Aquifer in sustainable seasonal equilibrium. Maintain baseline recharge conservation protocols."}
                </p>
              </div>

              <Link to="/insights" className="block pt-2">
                <Button className="w-full text-xs font-medium border-[#d6e4dc] text-[#022b17]" variant="outline">
                  View Full Watershed Profile
                </Button>
              </Link>
            </Card>
          </div>

        </div>

      </div>
    </div>
  );
}
