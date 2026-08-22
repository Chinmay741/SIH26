# 🌾 Haryana Groundwater-Aware Irrigation Advisory Engine

> **A transparent, rule-based, deterministic decision engine for precision agricultural water management and government scheme mapping across Haryana.**

---

## 📌 Executive Summary

The **Haryana Groundwater-Aware Irrigation Advisory Engine** provides scientific, location-specific irrigation advice to farmers without requiring them to enter complex environmental variables.

### Key Design Principles:
1. **Minimal Farmer Input**: The farmer selects only three parameters:
   - **Village** (mapped to CGWB station & LGD code)
   - **Target Crop** (13 major Haryana crops)
   - **Current Irrigation Practice** (e.g. Flood, Furrow, Drip, Sprinkler)
2. **Deterministic & Explainable**: Operates on a **hard-coded rule engine** ([`Backend/src/engine/recommendationEngine.js`](file:///Users/jainamdavda/Downloads/SIH26-backend%202/Backend/src/engine/recommendationEngine.js)). The recommendation logic is 100% explainable and reproducible.
3. **Secondary Scheme Mapping Layer**: Government scheme mapping runs **AFTER** the primary irrigation recommendation is generated. The system is NOT a generic subsidy finder.
4. **Critical Groundwater Safety Policy**: On **CRITICAL** groundwater stress zones, solar pumps (PM-KUSUM-B) are **NOT** automatically recommended for flood-irrigated fields to prevent uncontrolled groundwater depletion. Micro-irrigation schemes (PMKSY-PDMC & Haryana MICADA) are strictly prioritized.
5. **No Unnecessary Equipment Replacement**: If the farmer's current practice is **ALREADY appropriate**, the engine recommends **`MAINTAIN_CURRENT_PRACTICE`**.
6. **Live & Historical Environmental Integration**:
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
│              PRIMARY IRRIGATION RECOMMENDATION ENGINE                  │
├────────────────────────────────────────────────────────────────────────┤
│ Stage 1: Groundwater Depth Filter (NORMAL <5m / HIGH 5-10m / CRITICAL) │
│ Stage 2: Crop Water Requirement Filter (13 Haryana Crops)              │
│ Stage 3: Environmental Integration (Rainfall & Evapotranspiration)     │
│ Stage 4: Current Practice Baseline Evaluation                          │
│ Stage 5: Rule-Based Practice Ranking & Scoring                         │
└────────────────────────────────────────────────────────────────────────┘
       │
       ▼
┌────────────────────────────────────────────────────────────────────────┐
│                   SECONDARY SCHEME MAPPING ENGINE                      │
├────────────────────────────────────────────────────────────────────────┤
│ Config: /Backend/src/data/schemes.json                                 │
│ Rules: /Backend/src/config/schemeMappingRules.json                     │
│ Score Formula:                                                         │
│   Score = (Intervention * 35) + (Crop * 20) + (GW * 20) +              │
│           (CurrentPractice * 15) + (Infra * 10)                        │
│ Critical GW Policy: Deprioritize Solar Pumps on Flood/Critical GW      │
└────────────────────────────────────────────────────────────────────────┘
       │
       ▼
[ Multilingual Output Report ]
- Action Required (MAINTAIN / CHANGE_RECOMMENDED)
- Water (55%) & Energy (40%) Savings Metrics
- Potentially Relevant Schemes (PMKSY-PDMC, MICADA, MIDH, PM-KUSUM)
- 4 Crop Water Growth Stages Schedule
- Practical Field Action Plan (Night Watering, AWD, Mulching, Acid Flush)
- Institutional Proofs (CGWB, CCS HAU Hisar, Open-Meteo, ICAR-CSSRI)
```

---

## 🏛️ Scheme Mapping Engine Logic & Scoring

The Scheme Mapping Engine ([`Backend/src/services/schemeMappingEngine.js`](file:///Users/jainamdavda/Downloads/SIH26-backend%202/Backend/src/services/schemeMappingEngine.js)) dynamically reads government scheme configurations from [`Backend/src/data/schemes.json`](file:///Users/jainamdavda/Downloads/SIH26-backend%202/Backend/src/data/schemes.json).

### Scoring Formula:

$$\text{Relevance Score} = (\text{Intervention Match} \times 35) + (\text{Crop Match} \times 20) + (\text{Groundwater Match} \times 20) + (\text{Current Practice Match} \times 15) + (\text{Infra Match} \times 10)$$

Normalized to a 0–100 scale:
- **`HIGH` Priority**: Relevance Score $\ge 75\%$
- **`MEDIUM` Priority**: Relevance Score $55\% - 74\%$
- **`LOW` Priority / Suppressed**: Relevance Score $< 55\%$ (Below $40\%$ threshold excluded).

### Mapped Schemes:
1. **PMKSY - Per Drop More Crop (PMKSY_PDMC)**: Central micro-irrigation subsidy (Drip & Sprinkler).
2. **Haryana Micro Irrigation Programme (HARYANA_MICRO_IRRIGATION / MICADA)**: State 85% subsidy portal.
3. **Mission for Integrated Development of Horticulture (MIDH)**: Dedicated horticulture assistance (Vegetables, Fruits, Spices).
4. **PM-KUSUM Component B (PM_KUSUM_B)**: Standalone solar agricultural pumps (Off-grid).
5. **PM-KUSUM Component C (PM_KUSUM_C)**: Grid-connected tubewell solarization.
6. **PMKSY - Har Khet Ko Pani (PMKSY_HKKP)**: Water access & distribution infrastructure.

---

## 📁 Repository Structure

```
SIH26-backend/
├── Backend/
│   ├── Dataset/
│   │   └── sm_haryana_2020.csv             # CGWB 5,210 monitoring well records
│   ├── Model/
│   │   └── predict.py                      # Trained Groundwater ML Model (UNTOUCHED)
│   ├── src/
│   │   ├── config/
│   │   │   └── schemeMappingRules.json     # Configurable scheme weights & thresholds
│   │   ├── data/                           # Configurable Static Datasets
│   │   │   ├── crops.json                  # 13 Major Haryana crops & growth stages
│   │   │   ├── irrigationPractices.json    # 6 Master irrigation methods
│   │   │   ├── rules.json                  # Groundwater thresholds & rule weights
│   │   │   ├── schemes.json                # Government schemes configuration
│   │   │   ├── soil.json                   # 3 Regional Haryana soil zones
│   │   │   └── villages.json               # 81 CGWB stations with LGD codes
│   │   ├── services/
│   │   │   ├── villageService.js           # LGD Village lookup
│   │   │   ├── groundwaterService.js       # ML Model bridge execution
│   │   │   ├── weatherService.js           # Open-Meteo API client
│   │   │   ├── soilService.js              # Soil texture mapper
│   │   │   └── schemeMappingEngine.js      # Secondary Scheme Mapping Engine
│   │   ├── engine/
│   │   │   ├── recommendationEngine.js     # 5-Stage Primary Rule Engine
│   │   │   ├── groundwaterClassifier.js    # Depth threshold classifier
│   │   │   ├── rainfallClassifier.js       # Rainfall index calculator
│   │   │   ├── practiceScorer.js           # Deterministic practice scoring
│   │   │   └── reportTranslator.js         # Multilingual report translator
│   │   └── server.js                       # Express Backend Server
│   └── tests/
│       ├── recommendation.test.js          # Primary Recommendation Test Suite
│       └── schemeMappingEngine.test.js     # Scheme Mapping Engine Test Suite (10 Scenarios)
│
└── Frontend/
    ├── src/
    │   ├── components/farmer/AreaLookupPanel.jsx
    │   ├── pages/RecommendationEnginePage.jsx
    │   └── lib/
    │       ├── api.js                      # Backend API client & fallback engine
    │       └── reportDictionary.js         # 100% Full Translation Dictionary (EN, HI, HR)
    └── vite.config.js
```

---

## 🚀 Running The Engine & Test Suites

### 1. Execute Scheme Mapping Engine Test Suite (10 Scenarios)
```bash
cd Backend
node tests/schemeMappingEngine.test.js
```
*Expected Output:*
```text
=== RUNNING SCHEME MAPPING ENGINE AUTOMATED TEST SUITE (10+ SCENARIOS) ===

Running TEST 1: CRITICAL Groundwater + Sugarcane + Flood...
✅ TEST 1 PASSED: Micro-irrigation schemes prioritized; PM_KUSUM_B deprioritized on CRITICAL GW.

Running TEST 2: HIGH Groundwater + Vegetables + Flood...
✅ TEST 2 PASSED: MIDH, PMKSY_PDMC & HARYANA_MICRO_IRRIGATION correctly mapped for vegetables.

Running TEST 3: NORMAL Groundwater + Wheat + Efficient Existing Method...
✅ TEST 3 PASSED: Normal groundwater condition maintains current practice cleanly.

Running TEST 4: HIGH Groundwater + Fruit Crop (Horticulture) + Flood...
✅ TEST 4 PASSED: MIDH receives high relevance score for fruit crops.

Running TEST 5: Off-Grid Solar Pump Check (PM_KUSUM_B)...
✅ TEST 5 PASSED: PM_KUSUM_B correctly prioritized for off-grid agricultural pump needs.

Running TEST 6: Grid-Connected Solarization Check (PM_KUSUM_C)...
✅ TEST 6 PASSED: PM_KUSUM_C correctly mapped for grid-connected agricultural pumps.

Running TEST 7: Sprinkler Irrigation + Mustard + Flood...
✅ TEST 7 PASSED: Sprinkler irrigation intervention correctly mapped for Mustard.

Running TEST 8: Drip Irrigation + Cotton + Flood...
✅ TEST 8 PASSED: PMKSY_PDMC Drip intervention scored high for Cotton.

Running TEST 9: Non-Horticulture Crop (Paddy) + MIDH Rejection...
✅ TEST 9 PASSED: MIDH strictly rejected for non-horticulture crops.

Running TEST 10: Verification & Metadata Integrity Check...
✅ TEST 10 PASSED: All mapped schemes retain official source, URL, and conditions_to_check array.

=== ALL 10 SCHEME MAPPING ENGINE AUTOMATED TESTS PASSED SUCCESSFULLY! ===
```

### 2. Execute Primary Recommendation Test Suite
```bash
cd Backend
node tests/recommendation.test.js
```

### 3. Run Frontend Production Build
```bash
cd Frontend
npm run build
```

---

## 🌐 Multilingual Support

The engine supports 100% complete translation across all UI elements, cards, scheme matches, and explanations:
- **English (`en`)**: Official agronomic report & scheme relevance metrics.
- **Hindi (`hi`)**: *"संभावित प्रासंगिक सरकारी योजनाएं एवं सब्सिडी"*.
- **Haryanvi (`hr`)**: *"सरकारी स्कीम अर मिलने आली छूट (सब्सिडी)"*.
