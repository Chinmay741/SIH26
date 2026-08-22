import React from "react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { METRICS_DATA } from "../../lib/mockData";
import { Map, Radio, Calendar, Clock } from "lucide-react";

export function MetricStrip() {
  const icons = [Map, Radio, Calendar, Clock];

  return (
    <section className="border-b border-[#d6e4dc] bg-[#f4f9f6]/80 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Metric Strip Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 text-left">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#4b6656]">
              National Groundwater Telemetry Index
            </h2>
            <p className="text-sm text-[#022b17] font-semibold">
              Synchronized coverage and observational framework
            </p>
          </div>
          <Badge variant="muted" className="w-fit text-[11px]">
            Illustrative Demonstration Figures
          </Badge>
        </div>

        {/* 4 Concise Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {METRICS_DATA.map((metric, index) => {
            const Icon = icons[index];
            return (
              <Card key={metric.id} className="border-[#d6e4dc] hover:border-[#a2d1b6] transition-colors bg-white">
                <CardContent className="p-5 text-left flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-[#4b6656] uppercase tracking-wide">
                        {metric.title}
                      </span>
                      <div className="flex h-7 w-7 items-center justify-center rounded bg-[#e5f2eb] text-[#60a77e]">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>
                    
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-extrabold tracking-tight text-[#022b17]">
                        {metric.value}
                      </span>
                      <span className="text-sm font-bold text-[#60a77e]">
                        {metric.unit}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-[#4b6656] leading-relaxed">
                      {metric.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#e5f2eb] flex items-center justify-between">
                    <span className="text-[10px] font-medium text-[#7cbfa0]">
                      {metric.tag}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#60a77e]"></span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
}
