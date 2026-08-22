// services/sustainabilityScore.js

function calculateSustainabilityScore({
    adoptedRecommendedIrrigation = false,
    continuedAdoptionSeasons = 0,
    totalEligibleSeasons = 0,
    successfulAudits = 0,
    totalAudits = 0,
    schemeCompliant = false
}) {

    // 1. Adoption Score — 40 points
    const adoptionScore =
        adoptedRecommendedIrrigation ? 40 : 0;


    // 2. Continued Adoption Score — 25 points
    let continuedAdoptionScore = 0;

    if (totalEligibleSeasons > 0) {
        const adoptionRate =
            continuedAdoptionSeasons / totalEligibleSeasons;

        continuedAdoptionScore =
            Math.min(Math.max(adoptionRate, 0), 1) * 25;
    }


    // 3. Seasonal Audit Score — 20 points
    let auditScore = 0;

    if (totalAudits > 0) {
        const auditSuccessRate =
            successfulAudits / totalAudits;

        auditScore =
            Math.min(Math.max(auditSuccessRate, 0), 1) * 20;
    }


    // 4. Scheme Compliance Score — 15 points
    const complianceScore =
        schemeCompliant ? 15 : 0;


    // Final Sustainability Score
    const sustainabilityScore =
        adoptionScore +
        continuedAdoptionScore +
        auditScore +
        complianceScore;


    // Priority based on Sustainability Score
    let priority;

    if (sustainabilityScore > 75) {
        priority = "HIGH";
    } else if (sustainabilityScore > 50) {
        priority = "MEDIUM";
    } else {
        priority = "LOW";
    }


    return {
        adoptionScore: Number(adoptionScore.toFixed(2)),
        continuedAdoptionScore: Number(
            continuedAdoptionScore.toFixed(2)
        ),
        auditScore: Number(
            auditScore.toFixed(2)
        ),
        complianceScore: Number(
            complianceScore.toFixed(2)
        ),
        sustainabilityScore: Number(
            sustainabilityScore.toFixed(2)
        ),
        priority
    };
}

module.exports = {
    calculateSustainabilityScore
};