import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import { AuthRoleProvider } from "./context/AuthRoleContext";
import { GlobalNavbar } from "./components/layout/GlobalNavbar";
import { GlobalFooter } from "./components/layout/GlobalFooter";
import { AuthModal } from "./components/common/AuthModal";
import { LandingPage } from "./pages/LandingPage";
import { GovernmentDashboard } from "./pages/GovernmentDashboard";
import { AuditorDashboard } from "./pages/AuditorDashboard";
import { VillageLeaderDashboard } from "./pages/VillageLeaderDashboard";
import { RecommendationEnginePage } from "./pages/RecommendationEnginePage";
import { PredictionPage } from "./pages/PredictionPage";

function ScrollToTop() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <LanguageProvider>
      <AuthRoleProvider>
        <Router>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-[#fcfaf6] text-[#2e1f10]">
            <GlobalNavbar />
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/government" element={<GovernmentDashboard />} />
                <Route path="/auditor" element={<AuditorDashboard />} />
                <Route path="/village" element={<VillageLeaderDashboard />} />
                <Route path="/engine" element={<RecommendationEnginePage />} />
                <Route path="/recommendation" element={<RecommendationEnginePage />} />
                <Route path="/predict" element={<PredictionPage />} />
                {/* Fallback to Landing Page */}
                <Route path="*" element={<LandingPage />} />
              </Routes>
            </div>
            <GlobalFooter />
            <AuthModal />
          </div>
        </Router>
      </AuthRoleProvider>
    </LanguageProvider>
  );
}

export default App;
