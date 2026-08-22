export const VILLAGES_GIS_DATA = [
  {
    id: "VIL-01",
    name: "Kirmach",
    district: "Kurukshetra",
    state: "Haryana",
    risk: "critical", // red
    depth: 38.4,
    depletionRate: "-1.8m/yr",
    aquiferType: "Alluvial Over-Exploited",
    totalFarmers: 142,
    auditedFarmers: 98,
    priorityScore: 89,
    topCrop: "Paddy / Wheat",
    recommendedMethod: "Drip Irrigation & Laser Leveling",
    x: 320,
    y: 110,
    polygon: "M 280 80 L 360 70 L 390 130 L 310 150 Z",
    wardZones: [
      { name: "Ward 1 (East Canal)", depth: "34m", status: "watch", borewells: 24 },
      { name: "Ward 2 (Central Village)", depth: "42m", status: "critical", borewells: 48 },
      { name: "Ward 3 (West Fields)", depth: "39m", status: "critical", borewells: 35 },
    ]
  },
  {
    id: "VIL-02",
    name: "Amin",
    district: "Kurukshetra",
    state: "Haryana",
    risk: "critical", // red
    depth: 36.2,
    depletionRate: "-1.6m/yr",
    aquiferType: "Semi-Confined Sandy Loam",
    totalFarmers: 128,
    auditedFarmers: 84,
    priorityScore: 84,
    topCrop: "Paddy / Mustard",
    recommendedMethod: "Micro-Sprinkler & AWD",
    x: 390,
    y: 120,
    polygon: "M 360 70 L 440 65 L 460 120 L 390 130 Z",
    wardZones: [
      { name: "Patti Jattan", depth: "37m", status: "critical", borewells: 32 },
      { name: "Patti Gujran", depth: "35m", status: "critical", borewells: 28 },
    ]
  },
  {
    id: "VIL-03",
    name: "Taraori",
    district: "Karnal",
    state: "Haryana",
    risk: "critical", // red
    depth: 39.8,
    depletionRate: "-2.1m/yr",
    aquiferType: "Deep Alluvial Basin",
    totalFarmers: 195,
    auditedFarmers: 140,
    priorityScore: 92,
    topCrop: "Basmati Paddy",
    recommendedMethod: "Sub-surface Drip & DSR",
    x: 340,
    y: 180,
    polygon: "M 310 150 L 390 130 L 410 200 L 330 220 Z",
    wardZones: [
      { name: "Sector 1 Mandi Road", depth: "41m", status: "critical", borewells: 55 },
      { name: "Sector 2 Chhajpur Border", depth: "38m", status: "critical", borewells: 42 },
    ]
  },
  {
    id: "VIL-04",
    name: "Nilokheri",
    district: "Karnal",
    state: "Haryana",
    risk: "watch", // yellow
    depth: 26.5,
    depletionRate: "-0.7m/yr",
    aquiferType: "Unconfined Clay-Silt",
    totalFarmers: 160,
    auditedFarmers: 112,
    priorityScore: 68,
    topCrop: "Wheat / Vegetables",
    recommendedMethod: "Drip Irrigation + Mulching",
    x: 420,
    y: 170,
    polygon: "M 390 130 L 460 120 L 480 190 L 410 200 Z",
    wardZones: [
      { name: "Dairy Complex Ward", depth: "25m", status: "watch", borewells: 30 },
      { name: "Railway Feeder Belt", depth: "28m", status: "watch", borewells: 38 },
    ]
  },
  {
    id: "VIL-05",
    name: "Rania",
    district: "Sirsa",
    state: "Haryana",
    risk: "critical", // red
    depth: 44.0,
    depletionRate: "-2.4m/yr",
    aquiferType: "Arid Deep Saline Fringe",
    totalFarmers: 210,
    auditedFarmers: 130,
    priorityScore: 95,
    topCrop: "Cotton / Wheat",
    recommendedMethod: "Drip Irrigation + Solar Pump",
    x: 160,
    y: 130,
    polygon: "M 110 90 L 190 85 L 210 160 L 130 170 Z",
    wardZones: [
      { name: "Ghaggar Belt", depth: "41m", status: "critical", borewells: 60 },
      { name: "Tibba Ward", depth: "47m", status: "critical", borewells: 75 },
    ]
  },
  {
    id: "VIL-06",
    name: "Ellenabad",
    district: "Sirsa",
    state: "Haryana",
    risk: "watch", // yellow
    depth: 29.2,
    depletionRate: "-0.9m/yr",
    aquiferType: "Semi-Arid Loam",
    totalFarmers: 175,
    auditedFarmers: 120,
    priorityScore: 72,
    topCrop: "Mustard / Gram",
    recommendedMethod: "Micro-Sprinklers",
    x: 140,
    y: 200,
    polygon: "M 130 170 L 210 160 L 220 240 L 140 250 Z",
    wardZones: [
      { name: "Canal Minor Ward", depth: "27m", status: "watch", borewells: 35 },
      { name: "Dhani Sandar", depth: "31m", status: "watch", borewells: 42 },
    ]
  },
  {
    id: "VIL-07",
    name: "Barwala",
    district: "Hisar",
    state: "Haryana",
    risk: "watch", // yellow
    depth: 27.8,
    depletionRate: "-0.8m/yr",
    aquiferType: "Alluvial Loam",
    totalFarmers: 180,
    auditedFarmers: 125,
    priorityScore: 65,
    topCrop: "Cotton / Bajra",
    recommendedMethod: "Sprinkler & Soil Moisture Sensors",
    x: 240,
    y: 190,
    polygon: "M 210 160 L 290 150 L 300 230 L 220 240 Z",
    wardZones: [
      { name: "Kisan Basti", depth: "26m", status: "watch", borewells: 40 },
      { name: "Panniwala Road", depth: "29m", status: "watch", borewells: 45 },
    ]
  },
  {
    id: "VIL-08",
    name: "Narnaund",
    district: "Hisar",
    state: "Haryana",
    risk: "good", // green
    depth: 14.5,
    depletionRate: "+0.3m/yr",
    aquiferType: "Active Canal Recharge Zone",
    totalFarmers: 130,
    auditedFarmers: 105,
    priorityScore: 42,
    topCrop: "Sugarcane / Wheat",
    recommendedMethod: "Surface Water Rotation",
    x: 270,
    y: 260,
    polygon: "M 220 240 L 300 230 L 320 310 L 240 320 Z",
    wardZones: [
      { name: "Sunder Branch Belt", depth: "13m", status: "good", borewells: 22 },
      { name: "Old Tank Area", depth: "16m", status: "good", borewells: 26 },
    ]
  },
  {
    id: "VIL-09",
    name: "Gharaunda",
    district: "Karnal",
    state: "Haryana",
    risk: "good", // green
    depth: 16.2,
    depletionRate: "+0.1m/yr",
    aquiferType: "Yamuna Floodplain Alluvium",
    totalFarmers: 155,
    auditedFarmers: 130,
    priorityScore: 46,
    topCrop: "Horticulture Vegetables",
    recommendedMethod: "Drip Automation (Indo-Israel Centre)",
    x: 360,
    y: 250,
    polygon: "M 330 220 L 410 200 L 430 280 L 350 300 Z",
    wardZones: [
      { name: "Vegetable Centre Zone", depth: "15m", status: "good", borewells: 28 },
      { name: "Yamuna Buffer", depth: "17m", status: "good", borewells: 32 },
    ]
  },
  {
    id: "VIL-10",
    name: "Pehowa",
    district: "Kurukshetra",
    state: "Haryana",
    risk: "watch", // yellow
    depth: 28.9,
    depletionRate: "-1.0m/yr",
    aquiferType: "Saraswati Paleochannel Alluvium",
    totalFarmers: 165,
    auditedFarmers: 110,
    priorityScore: 74,
    topCrop: "Paddy / Wheat",
    recommendedMethod: "Underground Pipeline & AWD",
    x: 260,
    y: 100,
    polygon: "M 220 70 L 280 80 L 310 150 L 240 140 Z",
    wardZones: [
      { name: "Sarovar Ward", depth: "27m", status: "watch", borewells: 30 },
      { name: "Gumthala Patti", depth: "30m", status: "watch", borewells: 45 },
    ]
  },
  {
    id: "VIL-11",
    name: "Jagraon",
    district: "Ludhiana",
    state: "Punjab",
    risk: "critical", // red
    depth: 35.8,
    depletionRate: "-1.9m/yr",
    aquiferType: "Sutlej Alluvial Deep Layer",
    totalFarmers: 220,
    auditedFarmers: 165,
    priorityScore: 91,
    topCrop: "PR-126 Paddy / Wheat",
    recommendedMethod: "Direct-Seeded Rice (DSR) & Laser Leveling",
    x: 480,
    y: 90,
    polygon: "M 440 65 L 520 60 L 540 130 L 460 120 Z",
    wardZones: [
      { name: "Sidhwan Bet", depth: "34m", status: "critical", borewells: 65 },
      { name: "Nanaksar Belt", depth: "37m", status: "critical", borewells: 80 },
    ]
  },
  {
    id: "VIL-12",
    name: "Samrala",
    district: "Ludhiana",
    state: "Punjab",
    risk: "watch", // yellow
    depth: 25.4,
    depletionRate: "-0.8m/yr",
    aquiferType: "Central Alluvial Plain",
    totalFarmers: 185,
    auditedFarmers: 140,
    priorityScore: 69,
    topCrop: "Wheat / Maize",
    recommendedMethod: "Micro-Sprinklers + Mulching",
    x: 520,
    y: 150,
    polygon: "M 460 120 L 540 130 L 560 200 L 480 190 Z",
    wardZones: [
      { name: "Machhiwara Belt", depth: "24m", status: "watch", borewells: 45 },
      { name: "Main GT Road", depth: "27m", status: "watch", borewells: 52 },
    ]
  }
];

export const GOVERNMENT_SCHEMES = [
  {
    id: "SCH-01",
    code: "PMKSY-PDMC",
    name: "PM Krishi Sinchayee Yojana (Per Drop More Crop)",
    supportedMethod: "Drip & Micro-Sprinkler Irrigation",
    subsidyPct: "Up to 85%",
    subsidyText: "85% for Small/Marginal Farmers (<5 acres), 70% for Others",
    eligibility: "Farmers with verified land title & functional borewell/pond",
    region: "All Critical & Watch Blocks (Haryana, Punjab, Rajasthan, etc.)",
    eligibleFarmersCount: 1480,
    budgetAllocated: "₹142.5 Cr",
    activeEnrolled: 820,
    equipmentList: ["Inline Drip Tubes (16mm)", "Screen / Disc Filters", "Venturi Fertilizer Injector", "Pressure Regulators"],
    description: "Centrally sponsored scheme promoting micro-irrigation systems to maximize water use efficiency and reduce electricity extraction load.",
    icon: "Droplets",
  },
  {
    id: "SCH-02",
    code: "HAR-MICADA",
    name: "Haryana MICADA Micro-Irrigation & Farm Pond Scheme",
    supportedMethod: "Solar Powered Micro-Drip with On-Farm Pond",
    subsidyPct: "85% + ₹10,000 Bonus",
    subsidyText: "85% on Micro-Irrigation + 70% for On-Farm Water Storage Pond construction",
    eligibility: "Available to all paddy, cotton & horticulture farmers in dark zones",
    region: "Over-exploited blocks of Kurukshetra, Karnal, Sirsa, Kaithal, Hisar",
    eligibleFarmersCount: 960,
    budgetAllocated: "₹95.0 Cr",
    activeEnrolled: 540,
    equipmentList: ["Drip Lateral Lines", "HDPE Geomembrane Sheet for Pond", "Solar DC Submersible Pump", "Automation Valves"],
    description: "Specialized state agency (MICADA) scheme combining rainwater harvesting farm ponds with high-efficiency drip/sprinkler networks.",
    icon: "Shield",
  },
  {
    id: "SCH-03",
    code: "ABY-AQUIFER",
    name: "Atal Bhujal Yojana (ABY) Community Water Management",
    supportedMethod: "Piezometer Monitored Drip & Artificial Recharge Shafts",
    subsidyPct: "100% Community Grant",
    subsidyText: "Direct performance incentive grants to Gram Panchayats based on water level recovery",
    eligibility: "Gram Panchayats preparing Village Water Security Plans (VWSP)",
    region: "Priority Water-Stressed Gram Panchayats in 7 States",
    eligibleFarmersCount: 2200,
    budgetAllocated: "₹6,000 Cr National",
    activeEnrolled: 1350,
    equipmentList: ["Digital Water Level Recorders (DWLR)", "Community Recharge Wells", "Soil Moisture Tensiometers"],
    description: "World Bank & GoI initiative empowering local communities to track aquifer depths and reward village-wide water conservation adoption.",
    icon: "Activity",
  },
  {
    id: "SCH-04",
    code: "SMAM-MACH",
    name: "Sub-Mission on Agricultural Mechanization (SMAM)",
    supportedMethod: "Laser Land Leveler & Direct Seeded Rice (DSR) Drills",
    subsidyPct: "50% - 60%",
    subsidyText: "50% subsidy on Laser Levelers (₹1.5 Lakh) & 40% on Happy Seeders/DSR Drills",
    eligibility: "Individual farmers and Custom Hiring Centers (CHCs)",
    region: "North Indian Alluvial Plain",
    eligibleFarmersCount: 680,
    budgetAllocated: "₹48.0 Cr",
    activeEnrolled: 390,
    equipmentList: ["Laser Transmitter & Receiver Unit", "Hydraulic Scraper Bucket", "Tractor-Mounted DSR Machine", "Straw Management Unit"],
    description: "Financial assistance for farm implements that ensure uniform field leveling (saving 20–25% irrigation water) and zero-till sowing.",
    icon: "Wrench",
  },
  {
    id: "SCH-05",
    code: "PM-KUSUM-B",
    name: "PM-KUSUM Component-B (Solar Agriculture Pumps)",
    supportedMethod: "Off-Grid Solar Powered Micro-Irrigation",
    subsidyPct: "Up to 75%",
    subsidyText: "Central 30% + State 45% Subsidy on 3HP to 10HP AC/DC Solar Pumps",
    eligibility: "Farmers with no grid power connection or replacing diesel engine pump",
    region: "All dark & non-electrified agricultural sectors",
    eligibleFarmersCount: 840,
    budgetAllocated: "₹72.0 Cr",
    activeEnrolled: 460,
    equipmentList: ["Solar PV Modules (MNRE Approved)", "Solar Inverter / VFD Controller", "Submersible Pump & Motor", "Mounting Structure"],
    description: "Replaces high-emission diesel pumps with solar electricity linked to micro-irrigation kits to prevent unrestricted flood drawing.",
    icon: "Sun",
  }
];

export const INITIAL_FARMERS_DATA = [
  {
    id: "FARM-1024",
    name: "Balwinder Singh",
    village: "Kirmach",
    district: "Kurukshetra",
    state: "Haryana",
    crop: "Rice (Paddy)",
    landArea: 4.5,
    season: "Kharif 2025",
    currentIrrigation: "Flood Irrigation",
    groundwaterRisk: "critical", // red
    recommendedIrrigation: "Drip Irrigation & Laser Leveling",
    scheme: "PMKSY-PDMC",
    subsidyAmount: "85% (₹38,250/acre)",
    sustainabilityScore: 88, // >75 = High Priority
    priority: "high",
    adoptionStatus: "yes", // 'yes' | 'no' | 'partial' | 'pending'
    verifiedBy: "Er. Rajesh Verma",
    auditDate: "16 Aug 2026",
    auditorNotes: "Drip laterals installed across all 4.5 acres. Filter unit cleaned. Farmer reports 42% reduction in pump run hours.",
    lat: 29.9821,
    lng: 76.8124,
    historicalLogs: [
      { season: "Rabi 2024-25", crop: "Wheat", method: "Flood", waterUsedM3: 4200, audit: "Not Enrolled" },
      { season: "Kharif 2024", crop: "Paddy", method: "Flood", waterUsedM3: 9800, audit: "Critical Stress" }
    ]
  },
  {
    id: "FARM-1025",
    name: "Rameshwar Dhull",
    village: "Kirmach",
    district: "Kurukshetra",
    state: "Haryana",
    crop: "Rice (Paddy)",
    landArea: 3.0,
    season: "Kharif 2025",
    currentIrrigation: "Tube-well Flood",
    groundwaterRisk: "critical", // red
    recommendedIrrigation: "Direct Seeded Rice (DSR) + Micro-Drip",
    scheme: "HAR-MICADA",
    subsidyAmount: "85% + Farm Pond Aid",
    sustainabilityScore: 92, // >75 = High Priority
    priority: "high",
    adoptionStatus: "partial", // yellow
    verifiedBy: "Er. Rajesh Verma",
    auditDate: "18 Aug 2026",
    auditorNotes: "Pond excavated and drip pipes delivered. Connecting pump valve pending from supplier. Partial water saving observed.",
    lat: 29.9845,
    lng: 76.8156,
    historicalLogs: [
      { season: "Rabi 2024-25", crop: "Wheat", method: "Furrow", waterUsedM3: 2800, audit: "Pending" }
    ]
  },
  {
    id: "FARM-1026",
    name: "Kuldeep Malik",
    village: "Taraori",
    district: "Karnal",
    state: "Haryana",
    crop: "Basmati Paddy",
    landArea: 6.0,
    season: "Kharif 2025",
    currentIrrigation: "Continuous Canal Flooding",
    groundwaterRisk: "critical", // red
    recommendedIrrigation: "Alternate Wetting & Drying (AWD) + Drip",
    scheme: "PMKSY-PDMC",
    subsidyAmount: "85% (₹38,250/acre)",
    sustainabilityScore: 94, // >75 = High Priority
    priority: "high",
    adoptionStatus: "no", // red
    verifiedBy: "Er. Rajesh Verma",
    auditDate: "19 Aug 2026",
    auditorNotes: "Farmer received equipment subsidy voucher but still running continuous diesel flood pump. Notice issued for compliance.",
    lat: 29.8032,
    lng: 76.9241,
    historicalLogs: [
      { season: "Kharif 2024", crop: "Paddy", method: "Flood", waterUsedM3: 13200, audit: "Warning Issued" }
    ]
  },
  {
    id: "FARM-1027",
    name: "Satpal Sandhu",
    village: "Amin",
    district: "Kurukshetra",
    state: "Haryana",
    crop: "Cotton",
    landArea: 5.2,
    season: "Kharif 2025",
    currentIrrigation: "Flood Irrigation",
    groundwaterRisk: "critical", // red
    recommendedIrrigation: "Drip Irrigation with Fertigation",
    scheme: "HAR-MICADA",
    subsidyAmount: "85% Subsidy",
    sustainabilityScore: 86, // >75 = High Priority
    priority: "high",
    adoptionStatus: "yes", // green
    verifiedBy: "Er. Rajesh Verma",
    auditDate: "15 Aug 2026",
    auditorNotes: "Drip lines active. Cotton boll formation uniform with zero weed germination between rows. 48% water conservation.",
    lat: 29.9612,
    lng: 76.8450,
    historicalLogs: []
  },
  {
    id: "FARM-1028",
    name: "Om Prakash Sharma",
    village: "Nilokheri",
    district: "Karnal",
    state: "Haryana",
    crop: "Vegetables (Tomato/Chilli)",
    landArea: 2.5,
    season: "Kharif 2025",
    currentIrrigation: "Furrow Irrigation",
    groundwaterRisk: "watch", // yellow
    recommendedIrrigation: "Micro-Drip Irrigation + Plastic Mulch",
    scheme: "PMKSY-PDMC",
    subsidyAmount: "85% Subsidy",
    sustainabilityScore: 68, // 50-75 = Medium Priority
    priority: "medium",
    adoptionStatus: "yes", // green
    verifiedBy: "Er. Rajesh Verma",
    auditDate: "14 Aug 2026",
    auditorNotes: "High yield vegetable beds fully automated with pressure regulator. High quality implementation.",
    lat: 29.8321,
    lng: 76.9142,
    historicalLogs: []
  },
  {
    id: "FARM-1029",
    name: "Gurpreet Kaur",
    village: "Jagraon",
    district: "Ludhiana",
    state: "Punjab",
    crop: "Rice (Paddy)",
    landArea: 8.0,
    season: "Kharif 2025",
    currentIrrigation: "Heavy Tube-well Flooding",
    groundwaterRisk: "critical", // red
    recommendedIrrigation: "Direct Seeded Rice (DSR) + Laser Leveling",
    scheme: "SMAM-MACH",
    subsidyAmount: "50% on Laser Leveler & DSR Drill",
    sustainabilityScore: 91, // >75 = High Priority
    priority: "high",
    adoptionStatus: "yes", // green
    verifiedBy: "Er. Gurdas Mann",
    auditDate: "20 Aug 2026",
    auditorNotes: "Field leveled precisely with laser scraper. DSR crop germinated evenly without puddling. Saved ~35% water.",
    lat: 30.7854,
    lng: 75.4812,
    historicalLogs: []
  },
  {
    id: "FARM-1030",
    name: "Maan Singh Kaswan",
    village: "Rania",
    district: "Sirsa",
    state: "Haryana",
    crop: "Cotton / Mustard",
    landArea: 7.5,
    season: "Kharif 2025",
    currentIrrigation: "Diesel Engine Flooding",
    groundwaterRisk: "critical", // red
    recommendedIrrigation: "Solar Micro-Drip + Farm Pond",
    scheme: "PM-KUSUM-B",
    subsidyAmount: "75% Solar Subsidy + 85% Drip",
    sustainabilityScore: 96, // >75 = High Priority
    priority: "high",
    adoptionStatus: "pending", // pending
    verifiedBy: "Awaiting Field Visit",
    auditDate: "Scheduled 25 Aug 2026",
    auditorNotes: "Solar panels mounted. Verification visit scheduled this week for irrigation connection inspection.",
    lat: 29.5241,
    lng: 74.8312,
    historicalLogs: []
  },
  {
    id: "FARM-1031",
    name: "Dharampal Saini",
    village: "Gharaunda",
    district: "Karnal",
    state: "Haryana",
    crop: "Cucumber / Capsicum",
    landArea: 1.8,
    season: "Kharif 2025",
    currentIrrigation: "Micro-Sprinkler",
    groundwaterRisk: "good", // green
    recommendedIrrigation: "Precision Drip Automation",
    scheme: "PMKSY-PDMC",
    subsidyAmount: "85% Subsidy",
    sustainabilityScore: 42, // <50 = Low Priority
    priority: "low",
    adoptionStatus: "yes", // green
    verifiedBy: "Er. Rajesh Verma",
    auditDate: "12 Aug 2026",
    auditorNotes: "Exemplary precision drip farm in protected polyhouse structure. Stable water table zone.",
    lat: 29.5412,
    lng: 76.9712,
    historicalLogs: []
  },
  {
    id: "FARM-1032",
    name: "Jagdish Chander",
    village: "Ellenabad",
    district: "Sirsa",
    state: "Haryana",
    crop: "Guar / Mustard",
    landArea: 4.0,
    season: "Kharif 2025",
    currentIrrigation: "Flood Irrigation",
    groundwaterRisk: "watch", // yellow
    recommendedIrrigation: "Sprinkler Irrigation Set",
    scheme: "PMKSY-PDMC",
    subsidyAmount: "70% Subsidy",
    sustainabilityScore: 71, // 50-75 = Medium Priority
    priority: "medium",
    adoptionStatus: "partial", // yellow
    verifiedBy: "Er. Rajesh Verma",
    auditDate: "17 Aug 2026",
    auditorNotes: "Sprinkler nozzles functioning on 2 acres; extension pipes awaited for the remaining 2 acres.",
    lat: 29.4512,
    lng: 74.6512,
    historicalLogs: []
  },
  {
    id: "FARM-1033",
    name: "Devender Punia",
    village: "Barwala",
    district: "Hisar",
    state: "Haryana",
    crop: "Bajra (Pearl Millet)",
    landArea: 3.5,
    season: "Kharif 2025",
    currentIrrigation: "Flood Irrigation",
    groundwaterRisk: "watch", // yellow
    recommendedIrrigation: "Rain-Gun / Portable Sprinkler",
    scheme: "SMAM-MACH",
    subsidyAmount: "50% Equipment Aid",
    sustainabilityScore: 64, // 50-75 = Medium Priority
    priority: "medium",
    adoptionStatus: "yes", // green
    verifiedBy: "Er. Rajesh Verma",
    auditDate: "11 Aug 2026",
    auditorNotes: "Portable sprinkler system operating effectively. Soil moisture well retained in sandy loam.",
    lat: 29.3712,
    lng: 75.9124,
    historicalLogs: []
  },
  {
    id: "FARM-1034",
    name: "Suresh Kumar Nain",
    village: "Narnaund",
    district: "Hisar",
    state: "Haryana",
    crop: "Sugarcane",
    landArea: 5.0,
    season: "Kharif 2025",
    currentIrrigation: "Canal Ridge Flooding",
    groundwaterRisk: "good", // green
    recommendedIrrigation: "Wide-Row Drip Irrigation",
    scheme: "HAR-MICADA",
    subsidyAmount: "85% Subsidy",
    sustainabilityScore: 48, // <50 = Low Priority
    priority: "low",
    adoptionStatus: "pending", // pending
    verifiedBy: "Awaiting Field Visit",
    auditDate: "Scheduled 26 Aug 2026",
    auditorNotes: "Application approved under canal conjunctive water program. Physical audit pending.",
    lat: 29.2145,
    lng: 76.1412,
    historicalLogs: []
  },
  {
    id: "FARM-1035",
    name: "Hardeep Singh Gill",
    village: "Samrala",
    district: "Ludhiana",
    state: "Punjab",
    crop: "Maize (Corn)",
    landArea: 6.5,
    season: "Kharif 2025",
    currentIrrigation: "Furrow Irrigation",
    groundwaterRisk: "watch", // yellow
    recommendedIrrigation: "Micro-Sprinklers + Mulching",
    scheme: "PMKSY-PDMC",
    subsidyAmount: "85% Subsidy",
    sustainabilityScore: 73, // 50-75 = Medium Priority
    priority: "medium",
    adoptionStatus: "no", // red
    verifiedBy: "Er. Gurdas Mann",
    auditDate: "13 Aug 2026",
    auditorNotes: "Drip set delivered last month but stored in barn. Farmer continued furrow flood due to fear of clogging.",
    lat: 30.8412,
    lng: 76.1924,
    historicalLogs: []
  },
  {
    id: "FARM-1036",
    name: "Jasbir Singh Cheema",
    village: "Pehowa",
    district: "Kurukshetra",
    state: "Haryana",
    crop: "Paddy (PR-114)",
    landArea: 4.2,
    season: "Kharif 2025",
    currentIrrigation: "Tube-well Flood",
    groundwaterRisk: "watch", // yellow
    recommendedIrrigation: "Underground Pipeline + AWD",
    scheme: "ABY-AQUIFER",
    subsidyAmount: "100% Community Grant Support",
    sustainabilityScore: 75, // 50-75 -> 75 boundary -> Medium/High
    priority: "medium",
    adoptionStatus: "yes", // green
    verifiedBy: "Er. Rajesh Verma",
    auditDate: "15 Aug 2026",
    auditorNotes: "Underground PVC pipeline installed from tube-well head directly to field corners. Zero seepage loss.",
    lat: 29.9754,
    lng: 76.5812,
    historicalLogs: []
  }
];

export const ADVISORY_RULES = [
  {
    id: "ADV-01",
    crop: "Rice / Paddy",
    risk: "critical",
    current: "Flood Irrigation",
    recommended: "Drip Irrigation or Direct-Seeded Rice (DSR) with Laser Leveling",
    waterSaving: "40% - 48%",
    reason: "Paddy flooded fields lose over 50% water to continuous percolation & evaporation in critical aquifer zones. DSR with drip saves up to 45% groundwater with identical yield.",
    scheme: "PMKSY-PDMC & SMAM Laser Leveling",
    subsidy: "Up to 85% Subsidy on Drip + 50% on Laser Leveler"
  },
  {
    id: "ADV-02",
    crop: "Cotton",
    risk: "critical",
    current: "Flood Irrigation",
    recommended: "Micro-Drip Irrigation with Fertigation & Mulching",
    waterSaving: "45% - 55%",
    reason: "Cotton requires controlled root moisture without waterlogging. Micro-drip prevents root rot, lowers pest vulnerability, and cuts extraction hours by half.",
    scheme: "Haryana MICADA & PM-KUSUM Solar",
    subsidy: "85% Drip Subsidy + ₹10,000 Farm Pond Support"
  },
  {
    id: "ADV-03",
    crop: "Wheat",
    risk: "watch",
    current: "Furrow / Flood",
    recommended: "Sprinkler Irrigation Set & Laser Leveling",
    waterSaving: "30% - 35%",
    reason: "Wheat canopy benefits from cool sprinkler droplets during grain filling stages while spreading water uniformly across light sandy loam soils.",
    scheme: "PMKSY-PDMC",
    subsidy: "70% to 85% Subsidy on Portable Sprinkler Sets"
  },
  {
    id: "ADV-04",
    crop: "Vegetables / Horticulture",
    risk: "watch",
    current: "Furrow Irrigation",
    recommended: "Automated Inline Drip System + Silver-Black Plastic Mulch",
    waterSaving: "50% - 60%",
    reason: "High frequency low-volume drip maintains optimum soil moisture tension, stopping weed growth and saving up to 60% water.",
    scheme: "PMKSY-PDMC & National Horticulture Mission",
    subsidy: "85% Micro-Irrigation Assistance"
  },
  {
    id: "ADV-05",
    crop: "Sugarcane",
    risk: "critical",
    current: "Continuous Ridge Flooding",
    recommended: "Sub-Surface Drip Irrigation (SDI) with Trash Mulching",
    waterSaving: "45% - 52%",
    reason: "Sugarcane has very high total water consumption. Subsurface drip delivers moisture directly to 30cm root depth without surface evaporation loss.",
    scheme: "HAR-MICADA & Sugar Mill Water Program",
    subsidy: "85% Subsidy with Mill Linkage"
  }
];

export const VILLAGE_PERFORMANCE_METRICS = {
  kirmach: {
    villageName: "Kirmach",
    district: "Kurukshetra",
    sustainabilityScore: 78,
    grade: "Grade A-",
    totalFarmers: 142,
    adoptingFarmers: 98,
    adoptionRate: "69.0%",
    successfulAudits: 84,
    complianceRate: "85.7%",
    waterSavedLakhLiters: 1840,
    activeSchemesCount: 4,
    checkDamStatus: "Operational (Recharge Active)",
  }
};

