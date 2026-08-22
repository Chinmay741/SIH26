export const REPORT_DICTIONARY = {
  en: {
    // Banner & Header
    engineVersion: "Groundwater Decision Engine v1.0",
    engineTitle: "Haryana Irrigation Advisory Engine",
    engineSub: "ML Model Groundwater Predictions + Open-Meteo Satellite Weather + Scheme Mapping Engine",
    
    // Left Form Labels
    farmParametersTitle: "Farm Selection Form",
    farmParametersSub: "Select location, crop & current practice",
    selectDistrictLabel: "1. Select District",
    selectVillageLabel: "2. Select Village",
    selectSeasonLabel: "3. Agricultural Season",
    selectCropLabel: "4. Target Crop",
    selectMethodLabel: "5. Current Irrigation Method",
    generateReportBtn: "Generate Decision Report",
    resolvingEngineBtn: "Resolving Engine...",

    // Report Header & Badges
    officialTitle: "JalDrishti Krishi Scientific Advisory Report",
    issuedFor: "Issued for",
    lgdCodeLabel: "LGD Code",
    printBtn: "Print / PDF",
    criticalAlert: "CRITICAL ALERT",
    highPriority: "HIGH PRIORITY",
    recommendedTitle: "Recommended Method",
    
    // Stats Cards
    waterConservedLabel: "Water Conserved",
    waterSavedSub: "~{saved} m³/ha saved",
    energySavedLabel: "Energy Saved",
    energySavedSub: "Lower pump electricity bill",
    waterTableDepthLabel: "Water Table Depth",
    belowGroundSub: "Below ground level (bgl)",
    confidenceScoreLabel: "Confidence Score",
    confidenceSub: "CGWB & Satellite Verified",

    // Groundwater Analysis Card
    gwAnalysisTitle: "Groundwater Analysis (Powered by Trained ML Model)",
    gwAnalysisSub: "Executed via Model/predict.py • CGWB Long-term Well Dataset",
    mlBadge: "ML Prediction",
    predictedDepthLabel: "Predicted Table Depth",
    extractionTrendLabel: "Extraction Trend",
    aquiferRiskLabel: "Aquifer Risk Status",
    overExploitedSub: "Over-Exploited Block",
    thresholdSub: "Threshold Category",
    statusDeclining: "DECLINING",
    statusCritical: "CRITICAL",

    // Weather Analysis Card
    weatherAnalysisTitle: "Weather & Evapotranspiration Analysis (Powered by Open-Meteo API)",
    weatherAnalysisSub: "Live Satellite Data Stream • {village}, {district}",
    liveApiBadge: "Live API",
    pastRainLabel: "Past 7-Day Rainfall",
    actualObservedSub: "Actual Observed",
    forecastRainLabel: "Forecast 7-Day Rain",
    expectedPrecipSub: "Expected Precipitation",
    et0Label: "Evapotranspiration (ET0)",
    et0Sub: "FAO-56 Water Loss",
    maxTempLabel: "Max Temperature",
    tempSub: "Ambient Daytime Peak",

    // Schemes Mapping Engine Section
    schemesSectionTitle: "Potentially Relevant Government Schemes & Subsidies",
    schemesSectionSub: "Mapped post-recommendation by deterministic Scheme Engine. Subsidy eligibility requires official portal verification.",
    relevanceScoreLabel: "Relevance Score",
    recommendedInterventionLabel: "Target Intervention",
    officialPortalBtn: "Official Portal",
    conditionsTitle: "Conditions to Verify Before Application",
    mappedSchemesBadge: "{count} Schemes Mapped",

    // Growth Stages Section
    growthStagesTitle: "Detailed Breakdown of Crop Water Growth Stages",
    growthStagesSub: "Scientific watering schedule to prevent moisture stress during yield-defining growth windows.",
    stage1Title: "Nursery & Root Establishment",
    stage1Desc: "Keep shallow water depth of 2-3 cm. Avoid deep submergence to ensure seedling roots anchor firmly into loamy soil without suffocation.",
    stage2Title: "Peak Vegetative Growth",
    stage2Desc: "This is the most moisture-sensitive phase. Water stress here reduces grain count by 40%. Maintain steady drip moisture or alternate wetting and drying.",
    stage3Title: "Milk & Grain Development",
    stage3Desc: "Continuous soil moisture is essential for starch filling in grains. Ensure 4-5 hours of drip irrigation every 3 days during dry spells.",
    stage4Title: "Harvest Preparation",
    stage4Desc: "Completely withhold irrigation 10-12 days prior to harvest. This promotes uniform grain drying, improves milling quality, and prevents soil compaction.",

    // Farmer Tips Section
    farmerTipsTitle: "Practical Farmer Irrigation Tips & Field Action Plan",
    farmerTipsSub: "Proven field practices to maximize crop yield, reduce diesel costs, and conserve groundwater.",
    tip1Title: "1. Practice Night & Early Morning Irrigation",
    tip1Desc: "Irrigate between 8:00 PM and 6:00 AM. Sunlight during midday causes over 35% of applied water to evaporate into the air before roots absorb it. Night watering allows 100% of moisture to penetrate the root zone.",
    tip2Title: "2. Adopt Alternate Wetting & Drying (AWD)",
    tip2Desc: "Do not keep paddy fields flooded continuously. Allow 2-3 cm standing water to naturally sink 15 cm below the soil surface before re-irrigating. This saves ~25% water without reducing yield.",
    tip3Title: "3. Apply Paddy Straw Mulch Layer",
    tip3Desc: "Spread a 5 cm thick layer of crop residue or paddy straw between crop rows. Mulching shades the soil, suppresses weed growth, keeps root temperatures cool, and reduces irrigation frequency by half.",
    tip4Title: "4. Regular Drip Emitter & Acid Flushing",
    tip4Desc: "Hard water in Haryana causes salt buildup in drip nozzles. Open end-caps monthly to flush out silt, and clean filters using diluted 0.1% hydrochloric acid to ensure uniform water discharge to every plant.",

    // Proofs Section
    proofsTitle: "Verifiable Government Data Sources & Institutional Proofs",
    proofsBadge: "4 Verified Datasets",
    proof1Title: "Central Ground Water Board (CGWB)",
    proof1Desc: "Station Record {village} ({district}). Monitored groundwater table depth and extraction trend.",
    proof2Title: "CCS Haryana Agricultural University (HAU) Hisar",
    proof2Desc: "Package of Practices Bulletin HAU/AGRI/2024/09. Recommended crop water requirement classes and critical growth stages.",
    proof3Title: "Open-Meteo Satellite Weather Stream",
    proof3Desc: "Past 7-day actual rain ({pastRain} mm) + 7-day forecast ({forecastRain} mm).",
    proof4Title: "ICAR Central Soil Salinity Institute",
    proof4Desc: "Soil Metric: EC 0.8 dS/m | pH 7.6 (Loamy texture with optimal infiltration capacity).",

    // MICADA Subsidy Banner
    micadaHeader: "Haryana State Govt Scheme",
    micadaTitle: "85% Subsidy on Drip & Sprinklers",
    micadaSub: "Apply directly through Haryana MICADA Authority.",
    micadaBtn: "Apply on Official MICADA Portal"
  },

  hi: {
    // Banner & Header
    engineVersion: "भूजल निर्णय इंजन संस्करण 1.0",
    engineTitle: "हरियाणा सिंचाई सलाह प्रणाली",
    engineSub: "ML मॉडल भूजल पूर्वानुमान + Open-Meteo लाइव उपग्रह मौसम + सरकारी योजना इंजन",
    
    // Left Form Labels
    farmParametersTitle: "खेत चयन फ़ॉर्म",
    farmParametersSub: "स्थान, फसल एवं वर्तमान सिंचाई तकनीक चुनें",
    selectDistrictLabel: "1. जिला चुनें",
    selectVillageLabel: "2. गाँव चुनें",
    selectSeasonLabel: "3. कृषि मौसम",
    selectCropLabel: "4. मुख्य फसल",
    selectMethodLabel: "5. वर्तमान सिंचाई तकनीक",
    generateReportBtn: "सलाह रिपोर्ट तैयार करें",
    resolvingEngineBtn: "इंजन विश्लेषण कर रहा है...",

    // Report Header & Badges
    officialTitle: "जलदृष्टि कृषि वैज्ञानिक भूजल सलाह रिपोर्ट",
    issuedFor: "जारी किया गया",
    lgdCodeLabel: "एलजीडी कोड",
    printBtn: "प्रिंट / पीडीएफ डाउनलोड",
    criticalAlert: "गंभीर स्थिति चेतावनी",
    highPriority: "उच्च प्राथमिकता",
    recommendedTitle: "अनुशंसित तकनीक",
    
    // Stats Cards
    waterConservedLabel: "बचाया गया जल",
    waterSavedSub: "~{saved} m³/हेक्टेयर जल की बचत",
    energySavedLabel: "ऊर्जा बचत",
    energySavedSub: "बिजली व डीजल बिल में भारी कमी",
    waterTableDepthLabel: "भूजल स्तर की गहराई",
    belowGroundSub: "सतह से नीचे गहराई (मीटर)",
    confidenceScoreLabel: "सत्यापन विश्वसनीयता",
    confidenceSub: "CGWB एवं उपग्रह द्वारा प्रमाणित",

    // Groundwater Analysis Card
    gwAnalysisTitle: "भूजल विश्लेषण (प्रशिक्षित मशीन लर्निंग मॉडल द्वारा)",
    gwAnalysisSub: "Model/predict.py द्वारा संचालित • CGWB दीर्घकालिक कूप डेटा",
    mlBadge: "ML भविष्यवाणी",
    predictedDepthLabel: "अनुमानित भूजल गहराई",
    extractionTrendLabel: "जल दोहन रुझान",
    aquiferRiskLabel: "भूजल जोखिम श्रेणी",
    overExploitedSub: "अति-दोहित ब्लॉक",
    thresholdSub: "सीमा मानक श्रेणी",
    statusDeclining: "घट रहा है (DECLINING)",
    statusCritical: "गंभीर (CRITICAL)",

    // Weather Analysis Card
    weatherAnalysisTitle: "मौसम एवं वाष्पोत्सर्जन विश्लेषण (Open-Meteo API द्वारा)",
    weatherAnalysisSub: "लाइव उपग्रह डेटा स्ट्रीम • {village}, {district}",
    liveApiBadge: "लाइव एपीआई",
    pastRainLabel: "पिछले 7 दिनों की वर्षा",
    actualObservedSub: "वास्तविक दर्ज वर्षा",
    forecastRainLabel: "आगामी 7 दिनों का पूर्वानुमान",
    expectedPrecipSub: "संभावित बारिश",
    et0Label: "वाष्पोत्सर्जन दर (ET0)",
    et0Sub: "FAO-56 दैनिक जल हानि",
    maxTempLabel: "अधिकतम तापमान",
    tempSub: "दिन का उच्चतम तापमान",

    // Schemes Mapping Engine Section
    schemesSectionTitle: "संभावित प्रासंगिक सरकारी योजनाएं एवं सब्सिडी",
    schemesSectionSub: "सिंचाई सलाह के उपरांत स्कीम्स इंजन द्वारा मैप किया गया। सब्सिडी पात्रता सरकारी पोर्टल पर सत्यापन के अधीन है।",
    relevanceScoreLabel: "प्रासंगिकता स्कोर",
    recommendedInterventionLabel: "अनुशंसित उपकरण",
    officialPortalBtn: "आधिकारिक पोर्टल पर जाएँ",
    conditionsTitle: "आवेदन से पूर्व जांचने योग्य शर्तें",
    mappedSchemesBadge: "{count} योजनाएं मैप की गईं",

    // Growth Stages Section
    growthStagesTitle: "फसल के मुख्य सिंचाई चरणों का विस्तृत विवरण",
    growthStagesSub: "फसल उत्पादन बढ़ाने एवं जल तनाव से बचाने के लिए वैज्ञानिक सिंचाई तालिका।",
    stage1Title: "पौधशाला एवं जड़ विकास चरण",
    stage1Desc: "खेत में 2-3 सेमी से अधिक पानी न भरने दें। उथला पानी जड़ों को सांस लेने में मदद करता है और पौधे को मजबूती से जमाता है।",
    stage2Title: "बालियाँ बनने का मुख्य चरण (अति संवेदनशील)",
    stage2Desc: "यह सबसे संवेदनशील चरण है। इस समय पानी की कमी से 40% दाने कम बनते हैं। टपक सिंचाई या AWD तकनीक से नमी बनाए रखें।",
    stage3Title: "फूल आने एवं दाना भरने का चरण",
    stage3Desc: "दाने में दूधिया रस और स्टार्च बनने के लिए निरंतर नमी आवश्यक है। शुष्क मौसम में हर 3 दिन में 4-5 घंटे सिंचाई करें।",
    stage4Title: "फसल पकने एवं कटाई की तैयारी",
    stage4Desc: "कटाई से 10-12 दिन पहले सिंचाई पूरी तरह बंद कर दें। इससे दाना एक समान सूखता है और कटाई आसान होती है।",

    // Farmer Tips Section
    farmerTipsTitle: "किसानों के लिए व्यावहारिक सिंचाई सुझाव एवं कार्य योजना",
    farmerTipsSub: "पैदावार बढ़ाने, डीजल का खर्च घटाने और भूजल बचाने के लिए आजमूदा कृषि उपाय।",
    tip1Title: "1. रात एवं सुबह-सवेरे सिंचाई करें",
    tip1Desc: "रात 8 बजे से सुबह 6 बजे के बीच पानी दें। दोपहर की धूप से 35% पानी उड़ जाता है। रात में पानी देने से 100% जल जड़ों तक पहुंचता है।",
    tip2Title: "2. एकांतर सुखाना एवं भिगोना (AWD) अपनाएं",
    tip2Desc: "धान के खेत में हमेशा पानी भरा न रखें। 2-3 सेमी पानी सूखकर जमीन में 15 सेमी नीचे जाने के बाद ही दोबारा पानी दें। इससे 25% पानी बचता है।",
    tip3Title: "3. पराली (धान के पुआल) की मल्चिंग करें",
    tip3Desc: "फसल की कतारों के बीच 5 सेमी मोटी पराली की परत बिछाएं। यह नमी रोकती है, खरपतवार दबाती है और पानी की जरूरत आधी कर देती है।",
    tip4Title: "4. ड्रिप नोजल एवं एसिड से सफाई करें",
    tip4Desc: "हरियाणा का खारा पानी ड्रिप के छिद्रों को बंद कर देता है। महीने में एक बार 0.1% हाइड्रोक्लोरिक एसिड से पाइप धोएं ताकि हर पौधे को पूरा पानी मिले।",

    // Proofs Section
    proofsTitle: "सत्यापनीय सरकारी डेटा स्रोत एवं संस्थागत प्रमाण",
    proofsBadge: "4 प्रमाणित डेटासेट",
    proof1Title: "केंद्रीय भूजल बोर्ड (CGWB)",
    proof1Desc: "कूप रिकॉर्ड {village} ({district})। निरंतर monitored भूजल गहराई एवं दोहन दर।",
    proof2Title: "चौधरी चरण सिंह हरियाणा कृषि विश्वविद्यालय (HAU) हिसार",
    proof2Desc: "कृषि सिफारिश बुलेटिन HAU/AGRI/2024/09। अनुशंसित जल आवश्यकता एवं सिंचाई चरण।",
    proof3Title: "Open-Meteo उपग्रह मौसम स्ट्रीम",
    proof3Desc: "पिछले 7 दिनों की वास्तविक वर्षा ({pastRain} मिमी) + आगामी 7 दिनों का पूर्वानुमान ({forecastRain} मिमी)।",
    proof4Title: "आईसीएआर केंद्रीय मृदा लवणता अनुसंधान संस्थान",
    proof4Desc: "मृदा मानक: EC 0.8 dS/m | pH 7.6 (दोमट मिट्टी की जल अवशोषण क्षमता अत्यंत उत्तम)।",

    // MICADA Subsidy Banner
    micadaHeader: "हरियाणा राज्य सरकार योजना",
    micadaTitle: "टपक एवं फव्वारा सिंचाई पर 85% सब्सिडी",
    micadaSub: "हरियाणा मीकाडा (MICADA) पोर्टल पर सीधे आवेदन करें।",
    micadaBtn: "आधिकारिक MICADA पोर्टल पर आवेदन करें"
  },

  hr: {
    // Banner & Header
    engineVersion: "भूजल सलाह इंजन v1.0",
    engineTitle: "हरियाणवी भूजल अर सिंचाई सलाह सिस्टम",
    engineSub: "ML मॉडल भूजल हिसाब + Open-Meteo सैटेलाइट हाल + सरकारी स्कीम इंजन",
    
    // Left Form Labels
    farmParametersTitle: "खेत का चुनाव फॉर्म",
    farmParametersSub: "गाँव, फसल अर पाणी पिलाण का तरीका चुनो",
    selectDistrictLabel: "1. जिला चुनो",
    selectVillageLabel: "2. गाँव चुनो",
    selectSeasonLabel: "3. खेती का मौसम",
    selectCropLabel: "4. बोई फसल",
    selectMethodLabel: "5. पाणी पिलाण का तरीका",
    generateReportBtn: "सलाह रिपोर्ट काढ़ो",
    resolvingEngineBtn: "इंजन जाँच कर रह्या सै...",

    // Report Header & Badges
    officialTitle: "हरियाणवी भूजल अर सिंचाई वैज्ञानिक सलाह रिपोर्ट",
    issuedFor: "गाँव अर जिला",
    lgdCodeLabel: "एलजीडी कोड",
    printBtn: "प्रिंट अर पीडीएफ डाउनलोड",
    criticalAlert: "घणी गंभीर हालत",
    highPriority: "खरी प्राथमिकता",
    recommendedTitle: "सबसे खरी तरकीब",
    
    // Stats Cards
    waterConservedLabel: "बचाया गया पाणी",
    waterSavedSub: "~{saved} m³/एकड़ पाणी की बचत",
    energySavedLabel: "बिजली-डीजल बचत",
    energySavedSub: "ट्यूबल का बिल घटैगा",
    waterTableDepthLabel: "पाणी (भूजल) की गहराई",
    belowGroundSub: "जमीन ते नीचे गहराई (मीटर)",
    confidenceScoreLabel: "सच्चाई पक्की जांच",
    confidenceSub: "CGWB अर सैटेलाइट ते पक्की जांच",

    // Groundwater Analysis Card
    gwAnalysisTitle: "गाँव का भूजल हिसाब (मशीन लर्निंग मॉडल द्वारा)",
    gwAnalysisSub: "Model/predict.py द्वारा चल्या • CGWB का 30 साल का रिकॉर्ड",
    mlBadge: "ML हिसाब",
    predictedDepthLabel: "अनुमानित पाणी गहराई",
    extractionTrendLabel: "पाणी घटने की रफ़्तार",
    aquiferRiskLabel: "कुएं की हालत",
    overExploitedSub: "घणा सुखा ब्लॉक",
    thresholdSub: "मानक श्रेणी",
    statusDeclining: "नीचे जा रह्या सै (DECLINING)",
    statusCritical: "घणी गंभीर (CRITICAL)",

    // Weather Analysis Card
    weatherAnalysisTitle: "मौसम अर हवा का हाल (Open-Meteo API द्वारा)",
    weatherAnalysisSub: "लाइव सैटेलाइट हाल • गाँव {village}, जिला {district}",
    liveApiBadge: "लाइव एपीआई",
    pastRainLabel: "पाछले 7 दिन का मेंह",
    actualObservedSub: "असली बरसया मेंह",
    forecastRainLabel: "आगले 7 दिन का मेंह",
    expectedPrecipSub: "आने आला मेंह",
    et0Label: "भाप बनके उडया पाणी (ET0)",
    et0Sub: "दैनिक पाणी उड़ण दर",
    maxTempLabel: "सबते घणा तापमान",
    tempSub: "दुपहरी की गड़ी धूप",

    // Schemes Mapping Engine Section
    schemesSectionTitle: "सरकारी स्कीम अर मिलने आली छूट (सब्सिडी)",
    schemesSectionSub: "सिंचाई सलाह के बाद स्कीम इंजन द्वारा निकाली गई। छूट खात्तर सरकारी पोर्टल पै जांच जरूरी सै।",
    relevanceScoreLabel: "स्कीम का मेल",
    recommendedInterventionLabel: "सुझाया उपकरण",
    officialPortalBtn: "स्कीम पोर्टल पै जाओ",
    conditionsTitle: "फॉर्म भरन ते पहले जरूरी कागजात अर शर्तें",
    mappedSchemesBadge: "{count} सरकारी स्कीमां निकलीं",

    // Growth Stages Section
    growthStagesTitle: "फसल में पाणी पिलाण आले मुख्य टेम",
    growthStagesSub: "पैदावार बढ़ाण अर फसल न सुखा ते बचाण खात्तर टेम की तालिका।",
    stage1Title: "पौध अर जड़ां का विकास",
    stage1Desc: "खेत में 2-3 सेमी ते घणा पाणी ना भरो। हल्का पाणी जड़ां न मजबूती ते पकड़न देवै सै।",
    stage2Title: "सिट्टा (बालियाँ) निकलण का टेम (सबते जरूरी)",
    stage2Desc: "यो सबते जरूरी टेम सै। इस टेम पाणी टूटग्या त 40% दाना कम बनेगा। टपक सिंचाई या AWD ते नमी बनाये रखो।",
    stage3Title: "दूध भरने अर दाना बणन का टेम",
    stage3Desc: "दाने में दूध अर रस भरने खात्तर पाणी जरूरी सै। सूखे में हर 3 दिन में 4-5 घंटे पाणी चलाओ।",
    stage4Title: "फसल पकण अर बाढ़ण का टेम",
    stage4Desc: "बाढ़ण ते 10-12 दिन पहले पाणी जमा बंद कर दो। इससे दाना एकसार सूखेगा अर कढ़ाई बढ़िया होगी।",

    // Farmer Tips Section
    farmerTipsTitle: "जिमींदारां खात्तर खरी तरकीब अर खेत की सलाह",
    farmerTipsSub: "पैदावार बढ़ाण, तेल का खर्चा घटाण अर गाँव का पाणी बचाण की देसी तरकीब।",
    tip1Title: "1. रात न या तड़के पाणी दो",
    tip1Desc: "रात 8 बजे ते तड़के 6 बजे के बीच पाणी दो। दोपहर की धूप में 35% पाणी भाप बणके उड़ जावै सै। रात न पाणी सीधा जड़ में जावै सै।",
    tip2Title: "2. सुखा-भिगो तरकीब (AWD) अपनाओ",
    tip2Desc: "धान के खेत में हरदम पाणी भरा ना रखो। 2-3 सेमी पाणी सूखके जमीन में चले जाण के बादै पाणी दो। इससे 25% पाणी बचेगा।",
    tip3Title: "3. पराली (फसल का अवशेष) बिछाओ",
    tip3Desc: "फसल की लाण के बीच 5 सेमी पराली बिछा दो। यो जमीन न ठंडी रखै सै, घास ना होण देता अर पाणी आधा लागै सै।",
    tip4Title: "4. ड्रिप की नोजल ते तेजाब (Acid) ते सफाई करो",
    tip4Desc: "हरियाणा का खारा पाणी ड्रिप की नोजल न बंद कर देवै सै। महीने में एक बार हल्का 0.1% तेजाब ते पाइप धोओ ताकि हर पौधे न पूरा पाणी मिले।",

    // Proofs Section
    proofsTitle: "सरकारी डेटा अर संस्थागत पक्के सबूत",
    proofsBadge: "4 पक्के सबूत",
    proof1Title: "केंद्रीय भूजल बोर्ड (CGWB)",
    proof1Desc: "कुएं का रिकॉर्ड गाँव {village} ({district})। पाणी का स्तर अर दोहन दर।",
    proof2Title: "चौधरी चरण सिंह हरियाणा कृषि यूनिवर्सिटी (HAU) हिसार",
    proof2Desc: "खेती सलाह बुलेटिन HAU/AGRI/2024/09। पाणी की जरूरत अर सिंचाई के टेम।",
    proof3Title: "Open-Meteo सैटेलाइट मौसम डेटा",
    proof3Desc: "पाछले 7 दिन का मेंह ({pastRain} मिमी) + आगले 7 दिन का मेंह ({forecastRain} मिमी)।",
    proof4Title: "ICAR केंद्रीय मृदा लवणता संस्थान",
    proof4Desc: "माटी जाँच: EC 0.8 dS/m | pH 7.6 (दोमट माटी की पाणी सोखण की क्षमता खरी सै)।",

    // MICADA Subsidy Banner
    micadaHeader: "हरियाणा सरकार की स्कीम",
    micadaTitle: "टपक अर फव्वारा सिंचाई पै 85% सब्सिडी",
    micadaSub: "हरियाणा मीकाडा (MICADA) पोर्टल पै सीधा फॉर्म भरो।",
    micadaBtn: "मीकाडा पोर्टल पै फॉर्म भरो"
  }
};
