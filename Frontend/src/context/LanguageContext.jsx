import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { TRANSLATIONS } from "../lib/translations";

export const SUPPORTED_LANGUAGES = [
  { code: "en", label: "English", nativeName: "English" },
  { code: "hi", label: "हिंदी", nativeName: "हिंदी" },
  { code: "hr", label: "हरियाणवी", nativeName: "हरियाणवी" },
];

const FARMER_NAMES_DICT = {
  "Balwinder Singh": { hi: "बलविंदर सिंह", hr: "बलविंदर सिंह" },
  "Rameshwar Dhull": { hi: "रामेश्वर ढुल", hr: "रामेश्वर ढुल" },
  "Kuldeep Malik": { hi: "कुलदीप मलिक", hr: "कुलदीप मलिक" },
  "Satpal Sandhu": { hi: "सतपाल संधू", hr: "सतपाल संधू" },
  "Om Prakash Sharma": { hi: "ओम प्रकाश शर्मा", hr: "ओम प्रकाश शर्मा" },
  "Gurmeet Singh": { hi: "गुरमीत सिंह", hr: "गुरमीत सिंह" },
  "Jagjit Singh Brar": { hi: "जगजीत सिंह बराड़", hr: "जगजीत सिंह बराड़" },
  "Manjit Kaur": { hi: "मनजीत कौर", hr: "मनजीत कौर" },
  "Harpreet Singh": { hi: "हरप्रीत सिंह", hr: "हरप्रीत सिंह" },
  "Rajinder Prasad": { hi: "राजिंदर प्रसाद", hr: "राजिंदर प्रसाद" },
  "Virender Chahal": { hi: "वीरेंद्र चहल", hr: "वीरेंद्र चहल" },
  "Suresh Kumar": { hi: "सुरेश कुमार", hr: "सुरेश कुमार" },
  "Devender Gill": { hi: "देवेंद्र गिल", hr: "देवेंद्र गिल" },
  "Karamjit Singh": { hi: "करमजीत सिंह", hr: "करमजीत सिंह" },
  "Mahabir Singh": { hi: "महाबीर सिंह", hr: "महाबीर सिंह" },
  "Er. Rajesh Verma": { hi: "इंजी. राजेश वर्मा", hr: "इंजी. राजेश वर्मा" },
  "Sarpanch Sukhdev": { hi: "सरपंच सुखदेव", hr: "सरपंच सुखदेव" },
  "Er. Rajesh Verma (Auditor)": { hi: "इंजी. राजेश वर्मा (सत्यापनकर्ता)", hr: "इंजी. राजेश वर्मा (सत्यापनकर्ता)" },
};

const VILLAGE_NAMES_DICT = {
  "Kirmach": { hi: "किरमिच", hr: "किरमिच" },
  "Amin": { hi: "अमीन", hr: "अमीन" },
  "Taraori": { hi: "तरावड़ी", hr: "तरावड़ी" },
  "Nilokheri": { hi: "नीलोखेड़ी", hr: "नीलोखेड़ी" },
  "Rania": { hi: "रानिया", hr: "रानिया" },
  "Ellenabad": { hi: "ऐलनाबाद", hr: "ऐलनाबाद" },
  "Barwala": { hi: "बरवाला", hr: "बरवाला" },
  "Narnaund": { hi: "नारनौंद", hr: "नारनौंद" },
  "Gharaunda": { hi: "घरौंडा", hr: "घरौंडा" },
  "Pehowa": { hi: "पिहोवा", hr: "पिहोवा" },
  "Jagraon": { hi: "जगरों", hr: "जगरों" },
  "Samrala": { hi: "समराला", hr: "समराला" },
};

const DISTRICT_NAMES_DICT = {
  "Kurukshetra": { hi: "कुरुक्षेत्र", hr: "कुरुक्षेत्र" },
  "Karnal": { hi: "करनाल", hr: "करनाल" },
  "Sirsa": { hi: "सिरसा", hr: "सिरसा" },
  "Hisar": { hi: "हिसार", hr: "हिसार" },
  "Ludhiana": { hi: "लुधियाना", hr: "लुधियाना" },
  "Kaithal": { hi: "कैथल", hr: "कैथल" },
  "Haryana": { hi: "हरियाणा", hr: "हरियाणा" },
  "Punjab": { hi: "पंजाब", hr: "पंजाब" },
};

const SCHEME_NAMES_DICT = {
  "PMKSY-PDMC": {
    hi: "पीएमकेएसवाई (प्रति बूंद अधिक फसल)",
    hr: "पीएमकेएसवाई (हर बूंद तै घणी फसल)",
  },
  "HAR-MICADA": {
    hi: "हरियाणा मिकाडा (खेत तालाब व ड्रिप)",
    hr: "हरियाणा मिकाडा (खेत तलाई अर ड्रिप)",
  },
  "ABY-AQUIFER": {
    hi: "अटल भूजल योजना (सामुदायिक अनुदान)",
    hr: "अटल भूजल योजना (गाम जल सुरक्षा)",
  },
  "SMAM-MACH": {
    hi: "कृषि यंत्रीकरण मिशन (लेज़र लेवलर)",
    hr: "कृषि यंत्रीकरण (लेज़र लेवलर/डीएसआर)",
  },
  "PM-KUSUM-B": {
    hi: "पीएम-कुसुम (सोलर कृषि पंप सब्सिडी)",
    hr: "पीएम-कुसुम (सोलर खेती पंप)",
  },
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("jaldrishti_lang") || "en";
  });

  useEffect(() => {
    localStorage.setItem("jaldrishti_lang", language);
  }, [language]);

  const t = useCallback(
    (key, params = {}) => {
      let text = "";
      if (TRANSLATIONS[language] && TRANSLATIONS[language][key]) {
        text = TRANSLATIONS[language][key];
      } else if (TRANSLATIONS.en && TRANSLATIONS.en[key]) {
        text = TRANSLATIONS.en[key];
      } else {
        text = key;
      }

      // Variable interpolation like {count}, {total}
      if (params && typeof params === "object") {
        Object.entries(params).forEach(([paramKey, val]) => {
          text = text.replace(new RegExp(`\\{${paramKey}\\}`, "g"), String(val));
        });
      }

      return text;
    },
    [language]
  );

  // Translate Farmer Name
  const translateFarmer = useCallback(
    (name) => {
      if (!name) return "";
      if (language === "en") return name;
      if (FARMER_NAMES_DICT[name] && FARMER_NAMES_DICT[name][language]) {
        return FARMER_NAMES_DICT[name][language];
      }
      return name;
    },
    [language]
  );

  // Translate Village Name
  const translateVillage = useCallback(
    (village) => {
      if (!village) return "";
      if (language === "en") return village;
      if (VILLAGE_NAMES_DICT[village] && VILLAGE_NAMES_DICT[village][language]) {
        return VILLAGE_NAMES_DICT[village][language];
      }
      return village;
    },
    [language]
  );

  // Translate District Name
  const translateDistrict = useCallback(
    (district) => {
      if (!district) return "";
      if (language === "en") return district;
      if (DISTRICT_NAMES_DICT[district] && DISTRICT_NAMES_DICT[district][language]) {
        return DISTRICT_NAMES_DICT[district][language];
      }
      return district;
    },
    [language]
  );

  // Translate Land Area / Units
  const translateLand = useCallback(
    (acres) => {
      if (acres === undefined || acres === null) return "";
      if (language === "hi") {
        return `${acres} एकड़`;
      }
      if (language === "hr") {
        return `${acres} एकड़ (किल्ले)`;
      }
      return `${acres} Acres`;
    },
    [language]
  );

  // Translate Scheme Code/Name
  const translateScheme = useCallback(
    (scheme) => {
      if (!scheme) return "";
      if (language === "en") return scheme;
      if (SCHEME_NAMES_DICT[scheme] && SCHEME_NAMES_DICT[scheme][language]) {
        return SCHEME_NAMES_DICT[scheme][language];
      }
      return scheme;
    },
    [language]
  );

  // Helper translations for Crop Types
  const translateCrop = useCallback(
    (cropName) => {
      if (!cropName) return "";
      const lower = cropName.toLowerCase();
      if (lower.includes("paddy") || lower.includes("rice") || lower.includes("धान") || lower.includes("जीरी") || lower.includes("चावल")) {
        return t("cropPaddy");
      }
      if (lower.includes("wheat") || lower.includes("गेहूं") || lower.includes("कणक")) {
        return t("cropWheat");
      }
      if (lower.includes("cotton") || lower.includes("कपास") || lower.includes("नरमा")) {
        return t("cropCotton");
      }
      if (lower.includes("mustard") || lower.includes("सरसों")) {
        return t("cropMustard");
      }
      if (lower.includes("sugarcane") || lower.includes("गन्ना") || lower.includes("कमन्द")) {
        return t("cropSugarcane");
      }
      if (lower.includes("vegetable") || lower.includes("सब्जियां") || lower.includes("शाक-भाजी")) {
        return t("cropVegetables");
      }
      if (lower.includes("pulse") || lower.includes("दलहन") || lower.includes("चना") || lower.includes("मूँग")) {
        return t("cropPulses");
      }
      if (lower.includes("maize") || lower.includes("मक्का")) {
        return t("cropMaize");
      }
      if (lower.includes("bajra") || lower.includes("बाजरा")) {
        return t("cropBajra");
      }
      return cropName;
    },
    [t]
  );

  // Helper translations for Irrigation Techniques
  const translateIrrigation = useCallback(
    (method) => {
      if (!method) return "";
      const lower = method.toLowerCase();
      if (lower.includes("flood") || lower.includes("खुला") || lower.includes("बाढ़")) {
        return t("irrigFlood");
      }
      if (lower.includes("drip") || lower.includes("टपक")) {
        return t("irrigDrip");
      }
      if (lower.includes("sprinkler") || lower.includes("फव्वारा") || lower.includes("फुहारा")) {
        return t("irrigSprinkler");
      }
      if (lower.includes("awd") || lower.includes("alternate") || lower.includes("गीला")) {
        return t("irrigAwd");
      }
      if (lower.includes("laser") || lower.includes("लेज़र")) {
        return t("irrigLaser");
      }
      if (lower.includes("furrow") || lower.includes("नाली") || lower.includes("डोळां")) {
        return t("irrigFurrow");
      }
      return method;
    },
    [t]
  );

  // Helper translations for Aquifer / Groundwater Risk
  const translateRisk = useCallback(
    (risk) => {
      if (!risk) return "";
      const lower = risk.toLowerCase();
      if (lower === "critical" || lower === "red" || lower === "low" || lower.includes("संकट") || lower.includes("सुखा") || lower.includes("डार्क")) {
        return t("statusCritical");
      }
      if (lower === "watch" || lower === "amber" || lower === "yellow" || lower.includes("निगरानी") || lower.includes("संभल")) {
        return t("statusWatch");
      }
      return t("statusGood");
    },
    [t]
  );

  // Helper translations for Verification Adoption Status
  const translateStatus = useCallback(
    (status) => {
      if (!status) return "";
      const lower = status.toLowerCase();
      if (lower === "adopted" || lower === "yes" || lower.includes("अंगीकृत") || lower.includes("चालू") || lower.includes("सत्यापित")) {
        return t("statusAdopted");
      }
      if (lower === "not_adopted" || lower === "no" || lower.includes("अस्वीकृत") || lower.includes("कोन्या")) {
        return t("statusNotAdopted");
      }
      if (lower === "partial" || lower === "partially_done" || lower.includes("आंशिक") || lower.includes("आधा")) {
        return t("statusPartiallyDone");
      }
      return t("statusPending");
    },
    [t]
  );

  // Helper translations for Seasons
  const translateSeason = useCallback(
    (season) => {
      if (!season) return "";
      const lower = season.toLowerCase();
      if (lower.includes("kharif") || lower.includes("खरीफ") || lower.includes("सावनी")) {
        return t("seasonKharif2026");
      }
      if (lower.includes("rabi") || lower.includes("रबी") || lower.includes("हाड़ी")) {
        return t("seasonRabi2025");
      }
      if (lower.includes("zaid") || lower.includes("जायद")) {
        return t("seasonZaid2026");
      }
      return season;
    },
    [t]
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        translateFarmer,
        translateVillage,
        translateDistrict,
        translateLand,
        translateScheme,
        translateCrop,
        translateIrrigation,
        translateRisk,
        translateStatus,
        translateSeason,
        supportedLanguages: SUPPORTED_LANGUAGES,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
