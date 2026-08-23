const villageService = require('./villageService');
const groundwaterService = require('./groundwaterService');
const weatherService = require('./weatherService');
const soilService = require('./soilService');
const schemeService = require('./scheme.service');
const { evaluateRecommendation } = require('../engine/recommendationEngine');

async function generateRecommendation(payload) {
  const { villageId, village, crop, cropName, currentPractice, currentPracticeName, farmId, seasonName, landArea, landUnit } = payload;

  const targetVillageId = villageId || village;
  const targetCropName = cropName || crop;
  const targetPracticeName = currentPracticeName || currentPractice;

  if (!targetVillageId) {
    throw new Error('village (or villageId) is required');
  }

  // 1. Resolve Village Master Record by LGD Code or ID
  const villageRecord = await villageService.getVillageById(targetVillageId);
  if (!villageRecord) {
    throw new Error(`Village with identifier '${targetVillageId}' not found`);
  }

  // 2. Resolve Soil Mapping (Semi-static)
  const soil = await soilService.getSoilInfo(villageRecord);

  // 3. Resolve Groundwater Output (ML Model execution)
  const groundwater = await groundwaterService.getGroundwaterInfo(
    villageRecord.latitude,
    villageRecord.longitude,
    targetCropName,
    villageRecord
  );

  // 4. Fetch Weather / Rainfall (Open-Meteo API)
  const weather = await weatherService.getWeatherInfo(
    villageRecord.latitude,
    villageRecord.longitude
  );

  // 5. Run Deterministic Rule Engine
  const recommendationReport = await evaluateRecommendation({
    village: villageRecord,
    cropName: targetCropName,
    currentPracticeName: targetPracticeName,
    groundwater,
    weather,
    soil,
    farmId: farmId || 'FM-2026-084',
    seasonName: seasonName || 'Kharif',
    landArea: landArea || '2.5',
    landUnit: landUnit || 'Acres'
  });

  // 6. Fetch Government Subsidy Schemes from Database
  try {
    const dbSchemes = await schemeService.getSchemes();
    recommendationReport.applicableSchemes = dbSchemes.map(s => ({
      id: s.scheme_id,
      name: s.name,
      description: s.description,
      governmentLevel: s.government_level,
      benefitDescription: s.benefit_description,
      eligibility: s.eligibility,
      applicationInformation: s.application_information,
      externalLink: s.external_link
    }));
  } catch (err) {
    console.warn("Could not fetch schemes from database:", err.message);
  }

  return recommendationReport;
}

module.exports = {
  generateRecommendation
};
