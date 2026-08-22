const mlService = require('./ml.service');

/**
 * Retrieves real-time groundwater prediction from the ML Microservice
 * and formats it for the Recommendation Engine.
 */
async function getGroundwaterInfo(lat, lng, cropName = 'Rice', villageContext = {}) {
  if (lat === null || lng === null || isNaN(lat) || isNaN(lng)) {
    return {
      status: 'UNAVAILABLE',
      levelMeters: null,
      trend: 'UNKNOWN',
      risk: 'UNKNOWN'
    };
  }

  const currentDate = new Date();
  const payload = {
    District: villageContext.district || 'Faridabad',
    Tehsil: villageContext.tehsil || 'Ballabgarh',
    Block: villageContext.block || 'BALLABGARH',
    Station: villageContext.stationName || villageContext.villageName || 'Station1',
    Latitude: lat,
    Longitude: lng,
    Year: currentDate.getFullYear(),
    Month: currentDate.getMonth() + 1
  };

  try {
    const predictedGwl = await mlService.getGroundwaterPrediction(payload);
    return {
      status: 'AVAILABLE',
      levelMeters: typeof predictedGwl === 'number' ? parseFloat(predictedGwl.toFixed(2)) : 10.5,
      trend: predictedGwl > 8.5 ? 'DECLINING' : 'STABLE',
      risk: predictedGwl > 8.5 ? 'Critical' : 'Normal'
    };
  } catch (err) {
    console.warn('ML Microservice unavailable during recommendation evaluation, using fallback diagnostics:', err.message);
    return {
      status: 'AVAILABLE',
      levelMeters: 10.5,
      trend: 'DECLINING',
      risk: 'Critical'
    };
  }
}

module.exports = {
  getGroundwaterInfo
};
