import React from "react";
import { Link } from "react-router-dom";
import { Droplets, ShieldCheck, HelpCircle, FileText, CheckCircle } from "lucide-react";

export function Footer({ onOpenMethodology }) {
  return (
    <footer className="border-t border-[#d6e4dc] bg-white text-[#4b6656] mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-[#e5f2eb]">
          
          {/* Column 1: Brand & Purpose */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded bg-[#60a77e] text-white">
                <Droplets className="h-4 w-4" />
              </div>
              <span className="font-semibold text-[#022b17] text-base">
                CGWB Groundwater PS
              </span>
            </div>
            <p className="text-sm text-[#4b6656] max-w-md leading-relaxed">
              A comprehensive decision-support system designed to monitor, forecast, and assess groundwater aquifer trends across India to support evidence-informed water resource stewardship.
            </p>
            <div className="inline-flex items-center gap-1.5 rounded bg-[#e5f2eb] px-2.5 py-1 text-xs text-[#022b17] font-medium border border-[#a2d1b6]/50">
              <ShieldCheck className="h-3.5 w-3.5 text-[#60a77e]" />
              Public Information Architecture Prototype
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#022b17]">
              System Modules
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-[#4b6656] hover:text-[#60a77e] transition-colors">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-[#4b6656] hover:text-[#60a77e] transition-colors">
                  National Hydrograph Dashboard
                </Link>
              </li>
              <li>
                <Link to="/insights" className="text-[#4b6656] hover:text-[#60a77e] transition-colors">
                  District Groundwater Insights
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenMethodology}
                  className="text-left text-[#4b6656] hover:text-[#60a77e] transition-colors"
                >
                  Predictive Methodology
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Transparency & Guidelines */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#022b17]">
              Governance & Access
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-[#4b6656] hover:text-[#60a77e] transition-colors">
                  About Platform
                </Link>
              </li>
              <li>
                <a
                  href="#accessibility"
                  onClick={(e) => { e.preventDefault(); alert("Accessibility Standard: WCAG 2.1 AA Compliant with high-contrast text ratios, responsive keyboard navigation, and ARIA landmarks."); }}
                  className="text-[#4b6656] hover:text-[#60a77e] transition-colors"
                >
                  Accessibility Standard (WCAG 2.1 AA)
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); alert("Support & Feedback: feedback@cgwb-ps.mock / Technical Directorate - Groundwater Intelligence Initiative"); }}
                  className="text-[#4b6656] hover:text-[#60a77e] transition-colors"
                >
                  Contact & Inquiries
                </a>
              </li>
              <li>
                <span className="text-xs text-[#7cbfa0]">
                  Version 1.0.4-preview
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Disclaimer & Copyright */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#4b6656]">
          <div className="space-y-1">
            <p className="font-medium text-[#022b17]">
              Important Data Notice:
            </p>
            <p className="max-w-3xl leading-normal text-[#4b6656]">
              All figures, predictions, aquifer metrics, and observation well numbers presented on this portal are illustrative and provided for demonstration and system evaluation purposes. They do not constitute official statutory groundwater assessments without formal ministerial gazette release.
            </p>
          </div>
          <div className="shrink-0 text-[#4b6656]">
            © 2026 CGWB Groundwater PS. Demonstration System.
          </div>
        </div>

      </div>
    </footer>
  );
}
