const villagesData = require('../data/villages.json');

async function getVillageById(villageIdentifier) {
  if (!villageIdentifier) return null;

  const idStr = String(villageIdentifier).trim().toLowerCase();

  // Search by lgdCode or villageName
  const match = villagesData.find(
    v => String(v.lgdCode).toLowerCase() === idStr ||
         v.villageName.toLowerCase() === idStr ||
         (v.id && String(v.id).toLowerCase() === idStr)
  );

  if (match) return match;

  // Fallback to first village if identifier is numeric string
  if (!isNaN(parseInt(villageIdentifier))) {
    const idx = (parseInt(villageIdentifier) % villagesData.length);
    return villagesData[idx] || villagesData[0];
  }

  return villagesData[0];
}

async function getAllVillages() {
  return villagesData;
}

module.exports = {
  getVillageById,
  getAllVillages
};
