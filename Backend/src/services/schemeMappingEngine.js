const fs = require('fs');
const path = require('path');

// Load dynamic scheme configuration & mapping rules
const schemesConfigPath = path.join(__dirname, '../data/schemes.json');
const rulesConfigPath = path.join(__dirname, '../config/schemeMappingRules.json');

let schemesData = null;
let rulesData = null;

function loadConfigurations() {
  if (!schemesData) {
    const rawSchemes = fs.readFileSync(schemesConfigPath, 'utf8');
    schemesData = JSON.parse(rawSchemes);
  }
  if (!rulesData) {
    const rawRules = fs.readFileSync(rulesConfigPath, 'utf8');
    rulesData = JSON.parse(rawRules);
  }
}

/**
 * Format string to Title Case
 */
function toTitleCase(str) {
  if (!str) return 'Micro-Irrigation';
  return str.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

/**
 * Generate Multilingual text object for mapped schemes
 */
function getMultilingualSchemeText(schemeId, formattedIntervention, cropNameClean) {
  const texts = {
    PMKSY_PDMC: {
      en: {
        why_relevant: `Provides 55%-85% subsidy for adopting ${formattedIntervention} under Central PMKSY Per Drop More Crop.`,
        conditions_to_check: ["Verify land ownership / lease documents", "Check portal opening status on PMKSY portal"]
      },
      hi: {
        why_relevant: `केंद्रीय पीएमकेएसवाई (प्रति बूंद अधिक फसल) योजना के तहत ${formattedIntervention} अपनाने पर 55%-85% तक सब्सिडी प्रदान करता है।`,
        conditions_to_check: ["भूमि स्वामित्व या लीज दस्तावेज सत्यापित करें", "पीएमकेएसवाई पोर्टल पर आवेदन तिथि की जांच करें"]
      },
      hr: {
        why_relevant: `केंद्र सरकार की पीएमकेएसवाई योजना तहत ${formattedIntervention} लेवण पै 55%-85% सब्सिडी मिलागी।`,
        conditions_to_check: ["जमीन के कागज अर रजिस्ट्री की जांच करो", "पीएमकेएसवाई पोर्टल पै फॉर्म भरन की तारीख जांचो"]
      }
    },
    HARYANA_MICRO_IRRIGATION: {
      en: {
        why_relevant: `Provides up to 85% state government subsidy through Haryana MICADA for ${formattedIntervention}.`,
        conditions_to_check: ["Apply on official MICADA Haryana Portal", "Requires Parivar Pehchan Patra (PPP) ID"]
      },
      hi: {
        why_relevant: `हरियाणा मीकाडा (MICADA) के माध्यम से ${formattedIntervention} पर 85% तक राज्य स्तरीय सब्सिडी प्रदान करता है।`,
        conditions_to_check: ["आधिकारिक मीकाडा हरियाणा पोर्टल पर आवेदन करें", "परिवार पहचान पत्र (PPP ID) अनिवार्य है"]
      },
      hr: {
        why_relevant: `हरियाणा मीकाडा (MICADA) द्वारा ${formattedIntervention} की मशीन पै 85% सरकारी छूट मिलागी।`,
        conditions_to_check: ["मीकाडा हरियाणा पोर्टल पै फॉर्म भरो", "परिवार पहचान पत्र (फैमिली आईडी) होना जरूरी सै"]
      }
    },
    MIDH: {
      en: {
        why_relevant: `Supports high-value horticulture crops (${cropNameClean}) with specialized micro-irrigation assistance.`,
        conditions_to_check: ["Check Horticulture Department guidelines", "Verify crop area registration"]
      },
      hi: {
        why_relevant: `उद्यानिकी फसलों (${cropNameClean}) के लिए एकीकृत उद्यानिकी विकास मिशन (MIDH) के तहत विशेष सब्सिडी सहायता प्रदान करता है।`,
        conditions_to_check: ["उद्यानिकी विभाग के दिशा-निर्देशों की जांच करें", "फसल रकबा पंजीकरण सत्यापित करें"]
      },
      hr: {
        why_relevant: `बागवानी अर सब्जियों (${cropNameClean}) की खेती खात्तर राष्ट्रीय बागवानी मिशन (MIDH) तहत खास छूट मिलागी।`,
        conditions_to_check: ["बागवानी विभाग की शर्तें देखो", "खेत के रकबे का रजिस्ट्रेशन कराओ"]
      }
    },
    PM_KUSUM_B: {
      en: {
        why_relevant: `Offers standalone solar pump subsidies for off-grid agricultural pumping.`,
        conditions_to_check: ["Check existing electric connection status", "Check micro-irrigation requirement in stress zones"]
      },
      hi: {
        why_relevant: `ऑफ-ग्रिड कृषि पंपों के लिए स्टैंडअलोन सोलर पंप सब्सिडी प्रदान करता है।`,
        conditions_to_check: ["विद्युत कनेक्शन स्थिति की जांच करें", "जल तनाव क्षेत्र में सूक्ष्म सिंचाई शर्त देखें"]
      },
      hr: {
        why_relevant: `खेत में बिना बिजली के चलने आले सोलर पंप खात्तर पीएम-कुसुम B सब्सिडी देवै सै।`,
        conditions_to_check: ["पुराने बिजली कनेक्शन की जांच करो", "सूखे क्षेत्र में टपक सिंचाई लाणा जरूरी सै"]
      }
    },
    PM_KUSUM_C: {
      en: {
        why_relevant: `Supports solarisation of existing grid-connected tubewell pumps.`,
        conditions_to_check: ["Requires active DISCOM electric agricultural tubewell connection"]
      },
      hi: {
        why_relevant: `ग्रिड-कनेक्टेड कृषि ट्यूबवेल पंपों के सौरीकरण (सोलर) के लिए सहायता देता है।`,
        conditions_to_check: ["बिजली वितरण निगम का सक्रिय कृषि ट्यूबवेल कनेक्शन होना आवश्यक है"]
      },
      hr: {
        why_relevant: `बिजली आले ट्यूबवेल के मोटर-पंप न सोलर पै चलाण खात्तर सहायता मिलागी।`,
        conditions_to_check: ["बिजली बोर्ड का चालू ट्यूबवेल कनेक्शन होना जरूरी सै"]
      }
    },
    PMKSY_HKKP: {
      en: {
        why_relevant: `Focuses on improving irrigation infrastructure and access to water for agricultural land.`,
        conditions_to_check: ["Check command area development project status"]
      },
      hi: {
        why_relevant: `हर खेत को पानी (HKKP) के तहत जल वितरण एवं बुनियादी सिंचाई ढांचे के विकास पर जोर देता है।`,
        conditions_to_check: ["कमांड एरिया विकास परियोजना स्थिति की जांच करें"]
      },
      hr: {
        why_relevant: `हर खेत न पाणी (HKKP) योजना तहत खाल अर पाणी के साधन बणाण की छूट मिलागी।`,
        conditions_to_check: ["गाँव के कमांड एरिया विकास प्रोजेक्ट की स्थिति जांचो"]
      }
    }
  };

  return texts[schemeId] || {
    en: { why_relevant: `Government scheme support for ${formattedIntervention}.`, conditions_to_check: ["Check portal eligibility"] },
    hi: { why_relevant: `${formattedIntervention} के लिए सरकारी योजना सहायता।`, conditions_to_check: ["पात्रता की जांच करें"] },
    hr: { why_relevant: `${formattedIntervention} खात्तर सरकारी स्कीम सहायता।`, conditions_to_check: ["शर्ते जांचो"] }
  };
}

/**
 * Map government schemes for a generated irrigation recommendation
 */
function mapSchemes({ recommendedPractice, crop, currentPractice, groundwaterCategory = 'HIGH', infrastructure = {} }) {
  loadConfigurations();

  const schemes = schemesData.schemes || [];
  const { weights, thresholds, critical_groundwater_policy, horticulture_crop_types } = rulesData;

  const recName = (typeof recommendedPractice === 'string' ? recommendedPractice : recommendedPractice?.name || '').toLowerCase();
  const cropName = (typeof crop === 'string' ? crop : crop?.name || '').toLowerCase();
  const currentName = (typeof currentPractice === 'string' ? currentPractice : currentPractice?.name || '').toLowerCase();
  const gwCategory = (groundwaterCategory || 'HIGH').toUpperCase();

  const results = [];
  const debugLogs = [];

  const isCriticalGW = gwCategory === 'CRITICAL';
  const isFloodCurrent = currentName.includes('flood') || currentName.includes('furrow') || currentName.includes('traditional');
  const isMicroRec = recName.includes('drip') || recName.includes('sprinkler') || recName.includes('pipeline') || recName.includes('awd');
  const isHorticulture = horticulture_crop_types.some(h => cropName.includes(h.toLowerCase()));

  for (const scheme of schemes) {
    // STRICT RULE: MIDH strictly requires horticulture crops (vegetables, fruits, spices, etc.)
    if (scheme.scheme_id === 'MIDH' && !isHorticulture) {
      debugLogs.push({
        scheme_id: scheme.scheme_id,
        rejected_score: 0,
        reason: `MIDH scheme is strictly reserved for horticulture crops (${cropName} is not a horticulture crop)`
      });
      continue;
    }

    let interventionScore = 0;
    let cropScore = 0;
    let gwScore = 0;
    let currentPracticeScore = 0;
    let infraScore = 5; // Default baseline

    let ruleTriggers = [];
    let whyRelevant = '';

    // 1. Intervention Match (Max 35)
    const interventions = scheme.interventions || [];
    const recommendedPractices = scheme.recommended_practices || [];

    if (recName.includes('drip') && (interventions.includes('drip_irrigation') || recommendedPractices.includes('drip_irrigation'))) {
      interventionScore = 35;
      ruleTriggers.push('INTERVENTION_MATCH_EXACT_DRIP');
    } else if (recName.includes('sprinkler') && (interventions.includes('sprinkler_irrigation') || recommendedPractices.includes('sprinkler_irrigation'))) {
      interventionScore = 35;
      ruleTriggers.push('INTERVENTION_MATCH_EXACT_SPRINKLER');
    } else if ((recName.includes('pipeline') || recName.includes('awd')) && (interventions.includes('underground_pipeline') || recommendedPractices.includes('underground_pipeline') || interventions.includes('other_approved_micro_irrigation'))) {
      interventionScore = 30;
      ruleTriggers.push('INTERVENTION_MATCH_PIPELINE');
    } else if (interventions.some(i => i.includes('micro') || i.includes('irrigation'))) {
      interventionScore = 20;
      ruleTriggers.push('INTERVENTION_MATCH_GENERIC_MICRO');
    } else if (scheme.scheme_id.includes('KUSUM') && (infrastructure.needsSolarPump || infrastructure.existingPump || !infrastructure.gridConnection)) {
      interventionScore = 25;
      ruleTriggers.push('INTERVENTION_MATCH_PUMP_SOLAR');
    }

    // 2. Crop Match (Max 20)
    const schemeCrops = scheme.crop_relevance || [];
    const cropCategories = scheme.crop_categories || [];

    if (schemeCrops.some(c => cropName.includes(c.toLowerCase()))) {
      cropScore = 20;
      ruleTriggers.push('CROP_MATCH_EXACT');
    } else if (isHorticulture && (cropCategories.includes('vegetables') || cropCategories.includes('fruits') || scheme.scheme_id === 'MIDH')) {
      cropScore = 20;
      ruleTriggers.push('CROP_MATCH_HORTICULTURE');
    } else {
      cropScore = 10; // General crop eligibility
      ruleTriggers.push('CROP_MATCH_GENERIC');
    }

    // 3. Groundwater Context Match (Max 20)
    const schemeGwPriority = scheme.groundwater_priority || [];
    if (schemeGwPriority.includes(gwCategory)) {
      gwScore = 20;
      ruleTriggers.push(`GW_CONTEXT_MATCH_${gwCategory}`);
    } else if (schemeGwPriority.includes('MEDIUM') && gwCategory === 'HIGH') {
      gwScore = 15;
    } else {
      gwScore = 5;
    }

    // 4. Current Practice Match (Max 15)
    const preferredCurrent = scheme.preferred_current_practices || [];
    if (isFloodCurrent && preferredCurrent.some(p => p.includes('flood') || p.includes('traditional') || p.includes('furrow'))) {
      currentPracticeScore = 15;
      ruleTriggers.push('CURRENT_PRACTICE_NEEDS_UPGRADE');
    } else if (!isFloodCurrent) {
      currentPracticeScore = 5;
      ruleTriggers.push('CURRENT_PRACTICE_ALREADY_EFFICIENT');
    }

    // 5. Infrastructure Match (Max 10)
    if (scheme.scheme_id === 'PM_KUSUM_B' && infrastructure.gridConnection === false) {
      infraScore = 10;
      ruleTriggers.push('INFRA_MATCH_OFF_GRID_SOLAR');
    } else if (scheme.scheme_id === 'PM_KUSUM_C' && infrastructure.gridConnection === true) {
      infraScore = 10;
      ruleTriggers.push('INFRA_MATCH_GRID_CONNECTED_SOLAR');
    } else if (scheme.scheme_id.includes('MICRO') || scheme.scheme_id.includes('PDMC')) {
      infraScore = 8;
    }

    // Raw Score Calculation
    let rawScore = interventionScore + cropScore + gwScore + currentPracticeScore + infraScore;
    let relevanceScore = Math.min(100, Math.max(0, rawScore));

    // CRITICAL GROUNDWATER RULE FOR SOLAR PUMPS (PM-KUSUM-B)
    if (scheme.scheme_id === 'PM_KUSUM_B' && isCriticalGW && isFloodCurrent) {
      if (critical_groundwater_policy.suppress_solar_pump_on_critical_gw) {
        relevanceScore = Math.min(relevanceScore, 30); // Suppress below threshold (40)
        ruleTriggers.push('CRITICAL_GW_SOLAR_PUMP_DEPRIORITIZED');
        whyRelevant = critical_groundwater_policy.warning_message;
      }
    }

    const recClean = recName.split('(')[0].trim();
    const cropClean = cropName.split('(')[0].trim();
    const formattedIntervention = toTitleCase(recClean);
    const multilingual = getMultilingualSchemeText(scheme.scheme_id, formattedIntervention, cropClean);

    // Build human explanation in English default
    if (!whyRelevant) {
      whyRelevant = multilingual.en.why_relevant;
    }

    // Determine Priority level
    let priority = 'LOW';
    if (relevanceScore >= thresholds.priority_high) {
      priority = 'HIGH';
    } else if (relevanceScore >= thresholds.priority_medium) {
      priority = 'MEDIUM';
    }

    // Filter by Minimum Relevance Threshold
    if (relevanceScore >= thresholds.minimum_relevance_score) {
      results.push({
        scheme_id: scheme.scheme_id,
        scheme_name: scheme.name,
        relevance_score: relevanceScore,
        priority,
        why_relevant: whyRelevant,
        recommended_intervention: formattedIntervention,
        eligibility_status: 'potentially_eligible',
        conditions_to_check: multilingual.en.conditions_to_check,
        multilingual,
        official_source: {
          organization: scheme.official_source?.organization || 'Government of Haryana',
          url: scheme.official_source?.url || 'https://micada.haryana.gov.in/',
          last_verified: schemesData.metadata?.last_verified || '2026-08-22'
        },
        debug_trace: {
          input: { crop: cropName, currentPractice: currentName, groundwaterCategory: gwCategory },
          rule_triggered: ruleTriggers.join(' | '),
          reason: whyRelevant
        }
      });
    } else {
      debugLogs.push({
        scheme_id: scheme.scheme_id,
        rejected_score: relevanceScore,
        reason: `Relevance score (${relevanceScore}) below minimum threshold (${thresholds.minimum_relevance_score})`
      });
    }
  }

  // Sort schemes by relevance score descending, then mapping_priority ascending
  results.sort((a, b) => b.relevance_score - a.relevance_score);

  return results;
}

module.exports = {
  mapSchemes
};
