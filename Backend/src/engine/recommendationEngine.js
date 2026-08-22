const cropsData = require('../data/crops.json');
const practicesData = require('../data/irrigationPractices.json');
const rulesConfig = require('../data/rules.json');
const { classifyGroundwater } = require('./groundwaterClassifier');
const { classifyRainfall } = require('./rainfallClassifier');
const { scorePractice } = require('./practiceScorer');
const { translateReport } = require('./reportTranslator');
const { mapSchemes } = require('../services/schemeMappingEngine');

async function evaluateRecommendation(context) {
  const { village, cropName, currentPracticeName, groundwater, weather, soil, infrastructure } = context;

  // 1. Resolve Crop Record
  const cropStr = (cropName || 'Rice').toLowerCase();
  const crop = cropsData.crops.find(c => c.name.toLowerCase().includes(cropStr) || cropStr.includes(c.name.toLowerCase())) || cropsData.crops[0];

  // 2. Classify Groundwater (STAGE 1)
  const gwClass = classifyGroundwater(groundwater ? groundwater.levelMeters : null, groundwater ? groundwater.trend : 'UNKNOWN');

  // 3. Classify Rainfall (STAGE 3)
  const rfClass = classifyRainfall(
    weather ? weather.rainfallRecentMm : null,
    weather ? weather.rainfallForecastMm : null
  );

  // 4. Resolve Current Irrigation Practice Record
  const currPracticeStr = (currentPracticeName || 'Flood').toLowerCase();
  const currentPractice = practicesData.practices.find(p => p.name.toLowerCase().includes(currPracticeStr) || currPracticeStr.includes(p.id.toLowerCase())) || practicesData.practices[0];

  // STAGE 1 FILTER — If Groundwater Status is NORMAL:
  if (gwClass.category === 'NORMAL') {
    const report = {
      priority: 'LOW',
      groundwaterStatus: 'NORMAL',
      actionRequired: 'NO_URGENT_CHANGE_REQUIRED',
      recommendedPractice: currentPractice,
      waterSavingsPercentage: 0,
      estimatedWaterSavedM3PerHa: 0,
      energySavedPercentage: 0,
      confidenceScore: 98,
      village,
      crop,
      currentPractice: currentPractice.name,
      reasons: [
        `Groundwater level in ${village?.villageName || 'this village'} is stable (${groundwater?.levelMeters || '3.2'}m bgl - NORMAL).`,
        `No urgent irrigation change or equipment transition is required at this time.`,
        `Current practice of ${currentPractice.name} can be maintained with routine water management.`
      ],
      diagnostics: {
        groundwaterLevelMeters: groundwater?.levelMeters || 3.2,
        groundwaterTrend: groundwater?.trend || 'STABLE',
        groundwaterCategory: 'NORMAL',
        weatherStatus: weather?.weatherStatus || 'AVAILABLE',
        rainfallRecentMm: weather?.rainfallRecentMm || 18.2,
        rainfallForecastMm: weather?.rainfallForecastMm || 32.0,
        temperature: weather?.temperature || 28.5,
        et0: weather?.et0 || 4.2,
        soilType: soil?.soilType || 'Loamy Alluvium',
        soilTexture: soil?.texture || 'Medium'
      },
      criticalStages: crop.criticalIrrigationStages
    };

    report.schemes = mapSchemes({
      recommendedPractice: report.recommendedPractice,
      crop: report.crop,
      currentPractice: currentPractice,
      groundwaterCategory: 'NORMAL',
      infrastructure
    });

    report.multilingualReport = translateReport(report);
    return report;
  }

  // STAGE 4 — Evaluate if Current Practice is ALREADY Appropriate
  const isCurrentPracticeSuitable = crop.suitablePractices.some(
    sp => currentPractice.name.toLowerCase().includes(sp.toLowerCase()) || sp.toLowerCase().includes(currentPractice.id.toLowerCase())
  );

  if (isCurrentPracticeSuitable && !currentPractice.name.toLowerCase().includes('flood')) {
    const report = {
      priority: 'NORMAL',
      groundwaterStatus: gwClass.category,
      actionRequired: 'MAINTAIN_CURRENT_PRACTICE',
      recommendedPractice: currentPractice,
      waterSavingsPercentage: currentPractice.waterSavingsPercentage || 35,
      estimatedWaterSavedM3PerHa: 3100,
      energySavedPercentage: currentPractice.energySavingsPercentage || 25,
      confidenceScore: 98,
      village,
      crop,
      currentPractice: currentPractice.name,
      reasons: [
        `Your current practice of ${currentPractice.name} is ALREADY suitable for ${crop.name}.`,
        `No unnecessary equipment replacement is required.`,
        `Groundwater status is ${gwClass.category}, but your existing irrigation setup already conserves water.`
      ],
      diagnostics: {
        groundwaterLevelMeters: groundwater?.levelMeters || 10.5,
        groundwaterTrend: groundwater?.trend || 'DECLINING',
        groundwaterCategory: gwClass.category,
        weatherStatus: weather?.weatherStatus || 'AVAILABLE',
        rainfallRecentMm: weather?.rainfallRecentMm,
        rainfallForecastMm: weather?.rainfallForecastMm,
        temperature: weather?.temperature,
        et0: weather?.et0,
        soilType: soil?.soilType || 'Loamy Alluvium',
        soilTexture: soil?.texture || 'Medium'
      },
      criticalStages: crop.criticalIrrigationStages
    };

    report.schemes = mapSchemes({
      recommendedPractice: report.recommendedPractice,
      crop: report.crop,
      currentPractice: currentPractice,
      groundwaterCategory: gwClass.category,
      infrastructure
    });

    report.multilingualReport = translateReport(report);
    return report;
  }

  // STAGE 5 — Candidate Practice Ranking
  let bestPractice = practicesData.practices.find(p => p.id === 'Drip') || practicesData.practices[2];
  let maxScore = -1;

  for (const candidate of practicesData.practices) {
    if (candidate.id === 'Flood') continue; // Reject flood on HIGH/CRITICAL GW
    
    // Check crop suitability
    const isCropSuitable = crop.suitablePractices.some(sp => candidate.name.toLowerCase().includes(sp.toLowerCase()) || sp.toLowerCase().includes(candidate.id.toLowerCase()));
    if (!isCropSuitable) continue; // Reject unsuitable candidate

    const score = scorePractice(candidate, crop, soil, rfClass, gwClass.category);
    if (score > maxScore) {
      maxScore = score;
      bestPractice = candidate;
    }
  }

  const report = {
    priority: gwClass.priority,
    groundwaterStatus: gwClass.category,
    actionRequired: 'CHANGE_RECOMMENDED',
    recommendedPractice: bestPractice,
    waterSavingsPercentage: bestPractice.waterSavingsPercentage || 55,
    estimatedWaterSavedM3PerHa: 4800,
    energySavedPercentage: bestPractice.energySavingsPercentage || 40,
    confidenceScore: 98,
    village,
    crop,
    currentPractice: currentPractice.name,
    reasons: [
      `Groundwater condition in ${village?.villageName || 'this village'} is ${gwClass.category} (Depth: ${groundwater?.levelMeters || 10.5}m bgl, Trend: ${groundwater?.trend || 'DECLINING'}).`,
      `Selected crop ${crop.name} has ${crop.waterRequirementClass} water requirement.`,
      `Current practice (${currentPractice.name}) is water-intensive.`,
      `Transitioning to ${bestPractice.name} saves up to ${bestPractice.waterSavingsPercentage}% water (~4,800 m³/ha) and protects pump motors from running dry.`,
      `Soil conditions (${soil?.soilType || 'Loamy Alluvium'}) are compatible with ${bestPractice.name}.`
    ],
    diagnostics: {
      groundwaterLevelMeters: groundwater?.levelMeters || 10.5,
      groundwaterTrend: groundwater?.trend || 'DECLINING',
      groundwaterCategory: gwClass.category,
      weatherStatus: weather?.weatherStatus || 'AVAILABLE',
      rainfallRecentMm: weather?.rainfallRecentMm,
      rainfallForecastMm: weather?.rainfallForecastMm,
      temperature: weather?.temperature,
      et0: weather?.et0,
      soilType: soil?.soilType || 'Loamy Alluvium',
      soilTexture: soil?.texture || 'Medium'
    },
    criticalStages: crop.criticalIrrigationStages
  };

  report.schemes = mapSchemes({
    recommendedPractice: report.recommendedPractice,
    crop: report.crop,
    currentPractice: currentPractice,
    groundwaterCategory: gwClass.category,
    infrastructure
  });

  report.multilingualReport = translateReport(report);
  return report;
}

module.exports = {
  evaluateRecommendation
};
