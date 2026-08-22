import React, { createContext, useContext, useState, useEffect } from "react";

const AuthRoleContext = createContext();

export const DEMO_PROFILES = {
  village_leader: {
    role: "village_leader",
    name: "Sukhdev Singh (Sarpanch)",
    id: "VP-HAR-KR-104",
    location: "Kirmach Village, Kurukshetra",
    district: "Kurukshetra",
    state: "Haryana",
    avatar: "🌾",
  },
  auditor: {
    role: "auditor",
    name: "Er. Rajesh Verma",
    id: "AUD-AGRI-702",
    location: "Karnal & Kurukshetra Field Zone",
    district: "Karnal",
    state: "Haryana",
    avatar: "📋",
  },
  government: {
    role: "government",
    name: "Dr. Ananya Sharma (IAS)",
    id: "GOV-WR-HQ-01",
    location: "State Water Resources & Agriculture Directorate",
    district: "Chandigarh",
    state: "Haryana & Punjab Region",
    avatar: "🏛️",
  },
};

export function AuthRoleProvider({ children }) {
  const [currentRole, setCurrentRole] = useState(() => {
    return localStorage.getItem("jaldrishti_role") || "public";
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [targetAuthRole, setTargetAuthRole] = useState("village_leader");

  useEffect(() => {
    localStorage.setItem("jaldrishti_role", currentRole);
  }, [currentRole]);

  const loginAsRole = (role) => {
    setCurrentRole(role);
    setAuthModalOpen(false);
  };

  const logout = () => {
    setCurrentRole("public");
  };

  const openLoginModal = (defaultRole = "village_leader") => {
    setTargetAuthRole(defaultRole);
    setAuthModalOpen(true);
  };

  const closeLoginModal = () => {
    setAuthModalOpen(false);
  };

  const currentUser = DEMO_PROFILES[currentRole] || null;

  return (
    <AuthRoleContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        loginAsRole,
        logout,
        currentUser,
        authModalOpen,
        openLoginModal,
        closeLoginModal,
        targetAuthRole,
        setTargetAuthRole,
      }}
    >
      {children}
    </AuthRoleContext.Provider>
  );
}

export function useAuthRole() {
  const context = useContext(AuthRoleContext);
  if (!context) {
    throw new Error("useAuthRole must be used within an AuthRoleProvider");
  }
  return context;
}

