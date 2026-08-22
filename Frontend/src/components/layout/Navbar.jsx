import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Droplets, Menu, ArrowUpRight, BarChart3, Info, BookOpen, Layers } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../ui/sheet";

export function Navbar() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/", icon: Layers },
    { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
    { name: "Groundwater Insights", href: "/insights", icon: Droplets },
    { name: "About", href: "/about", icon: Info },
  ];

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#d6e4dc] bg-white/95 backdrop-blur-none transition-colors">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand & Wordmark */}
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-md text-[#022b17] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a77e] focus-visible:ring-offset-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded bg-[#60a77e] text-white font-bold shadow-sm">
              <Droplets className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-semibold tracking-tight text-[#022b17] text-base sm:text-lg">
                  CGWB Groundwater PS
                </span>
                <Badge variant="water" className="hidden sm:inline-flex text-[10px] py-0 px-1.5 font-medium">
                  Pilot Platform
                </Badge>
              </div>
              <span className="text-[11px] text-[#4b6656] hidden md:block">
                Central Ground Water Prediction System
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a77e] ${
                  active
                    ? "bg-[#e5f2eb] text-[#022b17] font-semibold"
                    : "text-[#4b6656] hover:bg-[#f4f9f6] hover:text-[#022b17]"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA and Mobile menu trigger */}
        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="hidden sm:block">
            <Button size="sm" className="gap-1.5 font-medium bg-[#60a77e] hover:bg-[#498a65] text-white">
              Explore Dashboard
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </Link>

          {/* Mobile Sheet Navigation */}
          <div className="md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" aria-label="Open Navigation Menu">
                  <Menu className="h-5 w-5 text-[#022b17]" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[350px] p-6 flex flex-col justify-between bg-white border-l border-[#d6e4dc]">
                <div>
                  <SheetHeader className="mb-6 pb-4 border-b border-[#d6e4dc]">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded bg-[#60a77e] text-white font-bold">
                        <Droplets className="h-4 w-4" />
                      </div>
                      <SheetTitle className="text-base font-bold text-[#022b17]">
                        CGWB Groundwater PS
                      </SheetTitle>
                    </div>
                    <p className="text-xs text-[#4b6656] mt-1 text-left">
                      National groundwater predictive analytics & observation framework.
                    </p>
                  </SheetHeader>

                  <div className="flex flex-col space-y-1">
                    {navLinks.map((item) => {
                      const Icon = item.icon;
                      const active = isActive(item.href);
                      return (
                        <Link
                          key={item.name}
                          to={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                            active
                              ? "bg-[#e5f2eb] text-[#022b17] font-semibold"
                              : "text-[#4b6656] hover:bg-[#f4f9f6] hover:text-[#022b17]"
                          }`}
                        >
                          <Icon className={`h-4 w-4 ${active ? "text-[#60a77e]" : "text-[#4b6656]"}`} />
                          {item.name}
                        </Link>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-6 border-t border-[#d6e4dc]">
                  <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full justify-center gap-2 font-medium bg-[#60a77e] hover:bg-[#498a65] text-white">
                      Explore Dashboard
                      <ArrowUpRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <p className="text-[11px] text-[#4b6656] text-center mt-3">
                    Demonstration environment · Illustrative data
                  </p>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

      </div>
    </header>
  );
}
