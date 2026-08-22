import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { FarmerHomePage } from "./pages/FarmerHomePage";

function ScrollToTop() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<FarmerHomePage />} />
        {/* All fallback routes also cleanly render the farmer experience */}
        <Route path="*" element={<FarmerHomePage />} />
      </Routes>
    </Router>
  );
}

export default App;
