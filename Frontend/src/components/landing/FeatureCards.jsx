import React from "react";
import { Activity, TrendingUp, CheckSquare, ArrowRight, Shield, Layers, Compass } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";

export function FeatureCards() {
  const features = [
    {
      id: "monitor",
      title: "Monitor",
      subtitle: "Track groundwater level patterns",
      icon: Activity,
      badge: "Observation Data",
      description:
        "Access standardized time-series depth-to-water records across India's principal aquifer systems. Compare current water tables against 10-year seasonal baselines to detect abnormal depletion or recharge anomalies early.",
      points: [
        "Digital Water Level Recorder (DWLR) integration",
        "Pre-monsoon and post-monsoon depth comparisons",
        "Basin-wide hydrographic contour tracking",
      ],
    },
    {
      id: "forecast",
      title: "Forecast",
      subtitle: "Understand projected change",
      icon: TrendingUp,
      badge: "Predictive Intelligence",
      description:
        "Evaluate multi-week and seasonal groundwater trajectories built upon calibrated hydro-meteorological models, crop extraction estimates, and monsoon rainfall simulations for upcoming quarters.",
      points: [
        "30 to 90-day predictive horizon",
        "Monsoon recharge sensitivity modeling",
        "Confidence intervals & uncertainty bounds",
      ],
    },
    {
      id: "act",
      title: "Act",
      subtitle: "Identify areas needing attention",
      icon: CheckSquare,
      badge: "Decisive Stewardship",
      description:
        "Pinpoint stressed watersheds, prioritize artificial recharge interventions, and guide localized water conservation allocations with transparent, categorized risk indicators.",
      points: [
        "Categorized status: Stable, Watch, and Declining",
        "Prioritization for watershed interventions",
        "Exportable data summaries for regional planning",
      ],
    },
  ];

  return (
    <section className="border-b border-[#d6e4dc] bg-[#fcfdfc] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl text-left mb-12">
          <div className="inline-flex items-center gap-2 mb-2">
            <Badge variant="water">Operational Capabilities</Badge>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#022b17]">
            From data to decisions
          </h2>
          <p className="mt-3 text-base text-[#4b6656] leading-relaxed">
            The platform bridges raw hydrogeological observations and practical planning by structuring complex hydrological dynamics into three actionable stages.
          </p>
        </div>

        {/* 3 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.id}
                className="flex flex-col justify-between border-[#d6e4dc] hover:border-[#a2d1b6] transition-all hover:shadow-sm bg-white"
              >
                <CardHeader className="text-left pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#e5f2eb] text-[#60a77e] border border-[#a2d1b6]/60">
                      <Icon className="h-6 w-6" />
                    </div>
                    <Badge variant="muted" className="text-[11px]">
                      {item.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold text-[#022b17]">
                    {item.title}
                  </CardTitle>
                  <p className="text-sm font-semibold text-[#60a77e]">
                    {item.subtitle}
                  </p>
                  <CardDescription className="pt-2 text-[#4b6656] text-sm leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="text-left pt-0 mt-auto">
                  <div className="pt-4 border-t border-[#e5f2eb] space-y-2">
                    {item.points.map((pt, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#4b6656]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#60a77e] mt-1.5 shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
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
