import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Badge } from "../ui/badge";
import { Activity, BrainCircuit, ShieldAlert, Layers } from "lucide-react";

export function MethodologyModal({ open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto bg-white border-[#d6e4dc]">
        <DialogHeader className="pb-3 border-b border-[#e5f2eb]">
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="water">Technical Methodology Brief</Badge>
            <span className="text-xs text-[#4b6656] font-mono">v1.2-Standard</span>
          </div>
          <DialogTitle className="text-xl font-bold text-[#022b17]">
            Groundwater Observation & Prediction Architecture
          </DialogTitle>
          <DialogDescription className="text-[#4b6656] text-sm">
            How observation telemetry, meteorological precipitation data, and aquifer balance algorithms combine to project water table trajectories.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-2 text-sm text-[#022b17]">
          
          {/* Section 1: Data Ingestion */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-semibold text-[#022b17]">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-[#e5f2eb] text-[#60a77e] border border-[#a2d1b6]/60">
                <Activity className="h-3.5 w-3.5" />
              </div>
              <h4>1. Telemetry Ingestion & Hydrograph Networks</h4>
            </div>
            <p className="text-[#4b6656] leading-relaxed pl-8">
              Data is consolidated across nationwide observation stations combining automated piezometers (DWLR telemetry) with manual seasonal monitoring wells. Raw measurements are normalized for atmospheric pressure and localized elevation datum.
            </p>
          </div>

          {/* Section 2: Predictive Modeling Horizon */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-semibold text-[#022b17]">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-[#e5f2eb] text-[#60a77e] border border-[#a2d1b6]/60">
                <BrainCircuit className="h-3.5 w-3.5" />
              </div>
              <h4>2. Multi-Horizon Forecasting (30 to 90 Days)</h4>
            </div>
            <p className="text-[#4b6656] leading-relaxed pl-8">
              The forecasting engine employs hydro-climatic time-series regression combined with dynamic aquifer drawdown coefficients. It factors in historical extraction patterns, crop water requirements (kharif/rabi calendars), and Indian Meteorological Department (IMD) monsoon forecasts.
            </p>
          </div>

          {/* Section 3: Status Classification */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-semibold text-[#022b17]">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-[#e5f2eb] text-[#60a77e] border border-[#a2d1b6]/60">
                <Layers className="h-3.5 w-3.5" />
              </div>
              <h4>3. Civic Action Thresholds</h4>
            </div>
            <div className="pl-8 grid grid-cols-1 sm:grid-cols-3 gap-2 mt-2">
              <div className="rounded border border-[#a2d1b6] bg-[#e5f2eb] p-2.5">
                <span className="text-xs font-bold text-[#022b17] block mb-1">Stable</span>
                <span className="text-xs text-[#4b6656]">Water levels within 5-year seasonal normal; positive or neutral recharge balance.</span>
              </div>
              <div className="rounded border border-amber-300 bg-amber-50 p-2.5">
                <span className="text-xs font-bold text-amber-900 block mb-1">Watch</span>
                <span className="text-xs text-amber-800">Drawdown exceeds 1.0m below expected curve; monitoring frequency escalated.</span>
              </div>
              <div className="rounded border border-rose-300 bg-rose-50 p-2.5">
                <span className="text-xs font-bold text-rose-900 block mb-1">Declining / Critical</span>
                <span className="text-xs text-rose-800">Sustained multi-cycle deficit with extraction exceeding recharge threshold.</span>
              </div>
            </div>
          </div>

          {/* Demonstration Notice */}
          <div className="rounded-lg border border-[#d6e4dc] bg-[#f4f9f6] p-4 text-xs text-[#4b6656] space-y-1">
            <div className="flex items-center gap-1.5 font-semibold text-[#022b17]">
              <ShieldAlert className="h-4 w-4 text-[#8c561b]" />
              Demonstration & Evaluation System
            </div>
            <p>
              This methodology documentation is part of the CGWB Groundwater PS interface demonstration. Real-world implementation will align with published CGWB National Groundwater Resources Assessment protocols.
            </p>
          </div>

        </div>
      </DialogContent>
    </Dialog>
  );
}
