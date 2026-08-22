const {
    calculateSustainabilityScore
} = require("./services/sustainabilityScore");

const result = calculateSustainabilityScore({

    adoptedRecommendedIrrigation: true,

    continuedAdoptionSeasons: 3,
    totalEligibleSeasons: 4,

    successfulAudits: 4,
    totalAudits: 5,

    schemeCompliant: true

});

console.log("Sustainability Score Result:");
console.log(result);Get-ChildItem