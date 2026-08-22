# 🌾 Haryana Groundwater-Aware Irrigation Advisory Engine

> **A transparent, rule-based, deterministic decision engine for precision agricultural water management across Haryana.**

---

## 📌 Executive Summary

The **Haryana Groundwater-Aware Irrigation Advisory Engine** provides scientific, location-specific irrigation advice to farmers without requiring them to enter complex environmental variables. 

### Key Design Principles:
1. **Minimal Farmer Input**: The farmer selects only three parameters:
   - **Village** (mapped to CGWB station & LGD code)
   - **Target Crop** (13 major Haryana crops)
   - **Current Irrigation Practice** (e.g. Flood, Furrow, Drip, Sprinkler)
2. **Deterministic & Explainable**: Operates on a **hard-coded rule engine** ([`Backend/src/engine/recommendationEngine.js`](file:///Users/jainamdavda/Downloads/SIH26-backend%202/Backend/src/engine/recommendationEngine.js)). The recommendation logic is 100% explainable and reproducible.
3. **No Unnecessary Equipment Replacement**: If the farmer's current practice is **ALREADY appropriate**, the engine recommends **`MAINTAIN_CURRENT_PRACTICE`** and does NOT force an unnecessary equipment change.
4. **Live & Historical Environmental Integration**:
   - **Groundwater ML Model**: Consumes predictions from `predict.py` trained on 30 years of Central Ground Water Board (CGWB) well logs.
   - **Open-Meteo Satellite API**: Fetches live 7-day past rain, 7-day forecast rain, FAO-56 evapotranspiration ($ET_0$), and daytime max temperature.
   - **Soil Mapping**: Semi-static regional soil profiling (Loamy Alluvium, Sandy Loam, Clay Loam).

---

## 🏗️ Architecture & Component Flow

```
[ Farmer Input ]
1. Village (LGD Code)
2. Target Crop
3. Current Practice
       │
       ▼
┌────────────────────────────────────────────────────────────────────────┐
│                      AUTOMATIC DATA SERVICES                           │
├──────────────────────────┬─────────────────────────────────────────────┤
│ 1. villageService        │ Maps LGD Code to CGWB Lat/Lng coordinates   │
│ 2. groundwaterService    │ Executes ML model predict.py (Depth & Trend)│
│ 3. weatherService        │ Queries Open-Meteo REST API (Rain & ET0)   │
│ 4. soilService           │ Maps regional soil texture & infiltration   │
└──────────────────────────┴─────────────────────────────────────────────┘
       │
       ▼
┌────────────────────────────────────────────────────────────────────────┐
│                   5-STAGE DETERMINISTIC RULE ENGINE                    │
├────────────────────────────────────────────────────────────────────────┤
│ Stage 1: Groundwater Depth Filter (NORMAL <5m / HIGH 5-10m / CRITICAL) │
│ Stage 2: Crop Water Requirement Filter (13 Haryana Crops)              │
│ Stage 3: Environmental Integration (Rainfall & Evapotranspiration)     │
│ Stage 4: Current Practice Baseline Evaluation                          │
│ Stage 5: Rule-Based Practice Ranking & Scoring                         │
└────────────────────────────────────────────────────────────────────────┘
       │
       ▼
[ Multilingual Output Report ]
- Action Required (MAINTAIN / CHANGE_RECOMMENDED)
- Water (55%) & Energy (40%) Savings Metrics
- 4 Crop Water Growth Stages Schedule
- Practical Field Action Plan (Night Watering, AWD, Mulching, Acid Flush)
- Institutional Proofs (CGWB, CCS HAU Hisar, Open-Meteo, ICAR-CSSRI)
```

---

## 📁 Repository Structure

```
SIH26-backend/
├── Backend/
│   ├── Dataset/
│   │   └── sm_haryana_2020.csv             # CGWB 5,210 monitoring well records
│   ├── Model/
│   │   └── predict.py                      # Trained Groundwater ML Model
│   ├── src/
│   │   ├── data/                           # Configurable Static Datasets
│   │   │   ├── crops.json                  # 13 Major Haryana crops & growth stages
│   │   │   ├── irrigationPractices.json    # 6 Master irrigation methods
│   │   │   ├── rules.json                  # Groundwater thresholds & rule weights
│   │   │   ├── soil.json                   # 3 Regional Haryana soil zones
│   │   │   └── villages.json               # 81 CGWB stations with LGD codes & coordinates
│   │   ├── services/
│   │   │   ├── villageService.js           # LGD Village lookup
│   │   │   ├── groundwaterService.js       # ML Model bridge execution
│   │   │   ├── weatherService.js           # Open-Meteo API client with offline fallback
│   │   │   └── soilService.js              # Soil texture mapper
│   │   ├── engine/
│   │   │   ├── recommendationEngine.js     # 5-Stage Core Rule Engine
│   │   │   ├── groundwaterClassifier.js    # Depth threshold classifier
│   │   │   ├── rainfallClassifier.js       # Rainfall index calculator
│   │   │   ├── practiceScorer.js           # Deterministic practice scoring
│   │   │   └── reportTranslator.js         # Multilingual report translator
│   │   ├── controllers/
│   │   │   └── recommendation.controller.js
│   │   └── server.js                       # Express Backend Server
│   └── tests/
│       └── recommendation.test.js          # Automated Unit Test Suite
│
└── Frontend/
    ├── src/
    │   ├── components/
    │   │   └── farmer/
    │   │       └── AreaLookupPanel.jsx     # Advisory Form & Report Component
    │   ├── pages/
    │   │   └── RecommendationEnginePage.jsx# Dedicated Engine Advisory Page
    │   ├── lib/
    │   │   ├── api.js                      # Backend API client & fallback engine
    │   │   └── reportDictionary.js         # 100% Full Translation Dictionary (EN, HI, HR)
    │   └── App.jsx
    └── vite.config.js
```

---

## ⚙️ The 5-Stage Decision Pipeline Explained

### Stage 1 — Groundwater Filter
Evaluates water table depth against configurable thresholds in `rules.json`:
- **`NORMAL` (Depth < 5.0m)**: Returns `NO_URGENT_CHANGE_REQUIRED`. Explains that groundwater is stable and no equipment change is necessary.
- **`HIGH` (Depth 5.0m - 10.0m)**: Activates water conservation priority.
- **`CRITICAL` (Depth > 10.0m or Declining Trend)**: Activates urgent water conservation priority (`IMMEDIATE_CHANGE_REQUIRED`).

### Stage 2 — Crop Filter
Matches selected crop against `crops.json`:
- **Water Requirement Class**: `Very High`, `High`, `Medium`, `Low-Medium`.
- **Critical Growth Stages**: Identifies 4 yield-defining growth stages (e.g. Panicle Initiation for Rice, CRI for Wheat).

### Stage 3 — Environment Filter
Combines past 7-day rainfall, 7-day forecast rainfall, and $ET_0$ evapotranspiration from Open-Meteo API with regional soil infiltration rates.

### Stage 4 — Current Practice Baseline Check
Determines if the farmer's current practice is **ALREADY appropriate**:
- If **YES**: Outputs **`MAINTAIN_CURRENT_PRACTICE`** to prevent unnecessary capital expenditure.
- If **NO** (e.g., Flood Irrigation on Paddy in a Critical GW zone): Triggers Stage 5.

### Stage 5 — Deterministic Ranking
Scores alternative candidate practices deterministically:

$$\text{Score} = W_{\text{gw}} + W_{\text{trend}} + W_{\text{crop}} + W_{\text{soil}} + W_{\text{rain}}$$

Candidates incompatible with soil texture or crop biology are strictly rejected.

---

## 📊 Haryana Crop & Irrigation Matrix

| Season | Major Crop | Irrigation Priority | Suitable Methods |
| :--- | :--- | :--- | :--- |
| **Kharif** | Paddy / Rice (धान/जीरी) | 🔴 Very High | Flood/Surface $\rightarrow$ **Underground Pipeline & AWD** |
| **Kharif** | Cotton (कपास) | 🟠 High | Flood/Furrow $\rightarrow$ **Drip Irrigation** |
| **Kharif** | Bajra / Pearl Millet (बाजरा) | 🟢 Low–Medium | **Rainfed / Sprinkler** |
| **Kharif** | Maize (मक्का) | 🟠 Medium | **Furrow / Sprinkler / Drip** |
| **Kharif** | Guar / Cluster Bean (गवार) | 🟢 Low–Medium | **Rainfed / Sprinkler** |
| **Kharif** | Sugarcane (गन्ना) | 🔴 Very High | Surface/Furrow $\rightarrow$ **Drip Irrigation** |
| **Rabi** | Wheat (गेहूं) | 🔴 High | Flood/Border $\rightarrow$ **Controlled Irrigation / Sprinkler** |
| **Rabi** | Mustard (सरसों) | 🟢 Low–Medium | Surface $\rightarrow$ **Sprinkler Irrigation** |
| **Rabi** | Barley (जौ) | 🟢 Medium | **Surface / Sprinkler** |
| **Rabi** | Gram / Chickpea (चना) | 🟢 Low–Medium | **Rainfed / Sprinkler** |
| **Rabi** | Potato (आलू) | 🟠 Medium–High | Surface $\rightarrow$ **Drip / Sprinkler** |
| **Zaid** | Moong / Green Gram (मूंग) | 🟢 Low–Medium | **Sprinkler / Drip** |
| **Zaid** | Summer Vegetables (सब्जियां) | 🟠 Medium | **Drip Irrigation** |

---

## 🚀 Running The Engine & Test Suite

### 1. Execute Automated Backend Test Suite
The automated test suite verifies all required decision scenarios:
```bash
cd Backend
node tests/recommendation.test.js
```
*Expected Output:*
```text
=== RUNNING AUTOMATED RECOMMENDATION ENGINE TEST SUITE ===
Running TEST 1: Critical Groundwater + Flood -> Drip...
✅ TEST 1 PASSED: Drip Irrigation prioritized for Critical GW Rice.
Running TEST 2: High GW + Suitable Current Practice (Drip) -> Maintain...
✅ TEST 2 PASSED: Maintain current practice recommended (No unnecessary change).
Running TEST 3: Normal Groundwater -> No Urgent Intervention...
✅ TEST 3 PASSED: Normal groundwater condition requires no urgent change.
Running TEST 4: Weather API Unavailable...
✅ TEST 4 PASSED: Weather API handled gracefully without fake rainfall.
Running TEST 5: Stable CGWB Village Lookup by LGD Code...
✅ TEST 5 PASSED: LGD Code 070001 (Abdullapur, Panchkula) resolved correctly.
=== ALL 5 AUTOMATED TESTS PASSED SUCCESSFULLY! ===
```

### 2. Run Frontend Production Build
```bash
cd Frontend
npm run build
```

---

## 🌐 Multilingual Support

The engine supports 100% complete translation across all UI elements, cards, and explanations:
- **English (`en`)**: Official agronomic report.
- **Hindi (`hi`)**: *"जलदृष्टि कृषि वैज्ञानिक भूजल सलाह रिपोर्ट"*.
- **Haryanvi (`hr`)**: *"हरियाणवी भूजल अर सिंचाई वैज्ञानिक सलाह रिपोर्ट"*.

---

## 🔗 Institutional Data Credits
- **Central Ground Water Board (CGWB)**: Long-term monitoring well logs.
- **CCS Haryana Agricultural University (HAU) Hisar**: Crop water requirements & package of practices.
- **Open-Meteo API**: Public satellite precipitation & ET0 stream.
- **ICAR-CSSRI Karnal**: Soil salinity & infiltration metrics.
- **Haryana MICADA Authority**: 85% Micro-Irrigation Subsidy portal integration.
