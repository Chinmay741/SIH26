const assert = require('assert');
const { mapSchemes } = require('../src/services/schemeMappingEngine');
const { evaluateRecommendation } = require('../src/engine/recommendationEngine');

async function runTests() {
  console.log('=== RUNNING SCHEME MAPPING ENGINE AUTOMATED TEST SUITE (10+ SCENARIOS) ===\n');

  // TEST 1: CRITICAL Groundwater + Sugarcane + Flood Irrigation
  console.log('Running TEST 1: CRITICAL Groundwater + Sugarcane + Flood...');
  const test1Schemes = mapSchemes({
    recommendedPractice: 'Drip Irrigation (टपक सिंचाई)',
    crop: 'Sugarcane (गन्ना)',
    currentPractice: 'Flood Irrigation',
    groundwaterCategory: 'CRITICAL',
    infrastructure: { existingPump: true, gridConnection: false }
  });

  assert(test1Schemes.length > 0, 'Test 1 Failed: Schemes list is empty');
  const topSchemeId = test1Schemes[0].scheme_id;
  assert(topSchemeId === 'PMKSY_PDMC' || topSchemeId === 'HARYANA_MICRO_IRRIGATION', `Test 1 Failed: Top scheme should be micro-irrigation, got ${topSchemeId}`);
  
  const kusumBScheme = test1Schemes.find(s => s.scheme_id === 'PM_KUSUM_B');
  if (kusumBScheme) {
    assert(kusumBScheme.relevance_score <= 40, `Test 1 Failed: PM_KUSUM_B should be deprioritized in CRITICAL GW + flood, got score ${kusumBScheme.relevance_score}`);
  }
  console.log('✅ TEST 1 PASSED: Micro-irrigation schemes prioritized; PM_KUSUM_B deprioritized on CRITICAL GW.');

  // TEST 2: HIGH Groundwater + Vegetables (Horticulture) + Flood
  console.log('\nRunning TEST 2: HIGH Groundwater + Vegetables + Flood...');
  const test2Schemes = mapSchemes({
    recommendedPractice: 'Drip Irrigation',
    crop: 'Vegetables (सब्जियां)',
    currentPractice: 'Flood Irrigation',
    groundwaterCategory: 'HIGH'
  });

  const schemeIds2 = test2Schemes.map(s => s.scheme_id);
  assert(schemeIds2.includes('PMKSY_PDMC'), 'Test 2 Failed: Missing PMKSY_PDMC');
  assert(schemeIds2.includes('HARYANA_MICRO_IRRIGATION'), 'Test 2 Failed: Missing HARYANA_MICRO_IRRIGATION');
  assert(schemeIds2.includes('MIDH'), 'Test 2 Failed: Missing MIDH for Vegetables');
  console.log('✅ TEST 2 PASSED: MIDH, PMKSY_PDMC & HARYANA_MICRO_IRRIGATION correctly mapped for vegetables.');

  // TEST 3: NORMAL Groundwater + Wheat + Efficient Existing Practice
  console.log('\nRunning TEST 3: NORMAL Groundwater + Wheat + Efficient Existing Method...');
  const test3Report = await evaluateRecommendation({
    village: { villageName: 'Karnal', districtName: 'Karnal' },
    cropName: 'Wheat',
    currentPracticeName: 'Sprinkler Irrigation',
    groundwater: { levelMeters: 3.2, trend: 'STABLE' }
  });

  assert.strictEqual(test3Report.actionRequired, 'NO_URGENT_CHANGE_REQUIRED', 'Test 3 Failed: Normal GW should require no urgent change');
  assert(test3Report.schemes !== undefined, 'Test 3 Failed: Report missing mapped schemes array');
  console.log('✅ TEST 3 PASSED: Normal groundwater condition maintains current practice cleanly.');

  // TEST 4: HIGH Groundwater + Fruit Crop + Flood
  console.log('\nRunning TEST 4: HIGH Groundwater + Fruit Crop (Horticulture) + Flood...');
  const test4Schemes = mapSchemes({
    recommendedPractice: 'Drip Irrigation',
    crop: 'Fruit Crops (फल)',
    currentPractice: 'Flood Irrigation',
    groundwaterCategory: 'HIGH'
  });

  const midhScheme = test4Schemes.find(s => s.scheme_id === 'MIDH');
  assert(midhScheme !== undefined, 'Test 4 Failed: MIDH should be relevant for Fruit Crops');
  assert(midhScheme.relevance_score >= 70, `Test 4 Failed: MIDH score should be >= 70 for Fruits, got ${midhScheme.relevance_score}`);
  console.log('✅ TEST 4 PASSED: MIDH receives high relevance score for fruit crops.');

  // TEST 5: Off-grid solar pump eligibility check (no grid connection)
  console.log('\nRunning TEST 5: Off-Grid Solar Pump Check (PM_KUSUM_B)...');
  const test5Schemes = mapSchemes({
    recommendedPractice: 'Sprinkler Irrigation',
    crop: 'Bajra',
    currentPractice: 'Rainfed',
    groundwaterCategory: 'NORMAL',
    infrastructure: { existingPump: false, gridConnection: false, needsSolarPump: true }
  });

  const kusumBTest5 = test5Schemes.find(s => s.scheme_id === 'PM_KUSUM_B');
  assert(kusumBTest5 !== undefined, 'Test 5 Failed: PM_KUSUM_B missing for off-grid pump request');
  assert(kusumBTest5.relevance_score >= 50, `Test 5 Failed: PM_KUSUM_B relevance score low (${kusumBTest5.relevance_score})`);
  console.log('✅ TEST 5 PASSED: PM_KUSUM_B correctly prioritized for off-grid agricultural pump needs.');

  // TEST 6: Grid-connected pump solarization check (grid connection = true)
  console.log('\nRunning TEST 6: Grid-Connected Solarization Check (PM_KUSUM_C)...');
  const test6Schemes = mapSchemes({
    recommendedPractice: 'Drip Irrigation',
    crop: 'Cotton',
    currentPractice: 'Flood Irrigation',
    groundwaterCategory: 'MEDIUM',
    infrastructure: { gridConnection: true }
  });

  const kusumCTest6 = test6Schemes.find(s => s.scheme_id === 'PM_KUSUM_C');
  assert(kusumCTest6 !== undefined, 'Test 6 Failed: PM_KUSUM_C missing for grid-connected pump');
  console.log('✅ TEST 6 PASSED: PM_KUSUM_C correctly mapped for grid-connected agricultural pumps.');

  // TEST 7: Sprinkler Irrigation + Mustard + Flood
  console.log('\nRunning TEST 7: Sprinkler Irrigation + Mustard + Flood...');
  const test7Schemes = mapSchemes({
    recommendedPractice: 'Sprinkler Irrigation (फव्वारा सिंचाई)',
    crop: 'Mustard (सरसों)',
    currentPractice: 'Flood Irrigation',
    groundwaterCategory: 'HIGH'
  });

  const micadaScheme7 = test7Schemes.find(s => s.scheme_id === 'HARYANA_MICRO_IRRIGATION');
  assert(micadaScheme7 !== undefined, 'Test 7 Failed: HARYANA_MICRO_IRRIGATION missing for Sprinkler Mustard');
  assert.strictEqual(micadaScheme7.recommended_intervention, 'Sprinkler Irrigation', 'Test 7 Failed: Recommended intervention mismatch');
  console.log('✅ TEST 7 PASSED: Sprinkler irrigation intervention correctly mapped for Mustard.');

  // TEST 8: Drip Irrigation + Cotton + Flood
  console.log('\nRunning TEST 8: Drip Irrigation + Cotton + Flood...');
  const test8Schemes = mapSchemes({
    recommendedPractice: 'Drip Irrigation (टपक सिंचाई)',
    crop: 'Cotton (कपास)',
    currentPractice: 'Flood Irrigation',
    groundwaterCategory: 'HIGH'
  });

  const pdmcScheme8 = test8Schemes.find(s => s.scheme_id === 'PMKSY_PDMC');
  assert(pdmcScheme8 !== undefined, 'Test 8 Failed: PMKSY_PDMC missing for Drip Cotton');
  assert(pdmcScheme8.relevance_score >= 80, `Test 8 Failed: Relevance score expected >= 80, got ${pdmcScheme8.relevance_score}`);
  console.log('✅ TEST 8 PASSED: PMKSY_PDMC Drip intervention scored high for Cotton.');

  // TEST 9: Non-horticulture crop (Paddy) + MIDH rejection
  console.log('\nRunning TEST 9: Non-Horticulture Crop (Paddy) + MIDH Rejection...');
  const test9Schemes = mapSchemes({
    recommendedPractice: 'Underground Pipeline & AWD',
    crop: 'Paddy / Rice (धान)',
    currentPractice: 'Flood Irrigation',
    groundwaterCategory: 'CRITICAL'
  });

  const midhScheme9 = test9Schemes.find(s => s.scheme_id === 'MIDH');
  assert(midhScheme9 === undefined, 'Test 9 Failed: MIDH should NOT be mapped for non-horticulture Paddy crop');
  console.log('✅ TEST 9 PASSED: MIDH strictly rejected for non-horticulture crops.');

  // TEST 10: Official Source & Verification Integrity Check
  console.log('\nRunning TEST 10: Verification & Metadata Integrity Check...');
  const test10Schemes = mapSchemes({
    recommendedPractice: 'Drip Irrigation',
    crop: 'Sugarcane',
    currentPractice: 'Flood Irrigation',
    groundwaterCategory: 'HIGH'
  });

  for (const s of test10Schemes) {
    assert(s.official_source.organization, `Test 10 Failed: ${s.scheme_id} missing official organization`);
    assert(s.official_source.url.startsWith('http'), `Test 10 Failed: ${s.scheme_id} missing valid official URL`);
    assert.strictEqual(s.eligibility_status, 'potentially_eligible', `Test 10 Failed: ${s.scheme_id} should be marked potentially_eligible`);
    assert(Array.isArray(s.conditions_to_check), `Test 10 Failed: ${s.scheme_id} conditions_to_check must be array`);
  }
  console.log('✅ TEST 10 PASSED: All mapped schemes retain official source, URL, and conditions_to_check array.');

  console.log('\n=== ALL 10 SCHEME MAPPING ENGINE AUTOMATED TESTS PASSED SUCCESSFULLY! ===');
}

runTests().catch(err => {
  console.error('\n❌ TEST SUITE FAILED:', err);
  process.exit(1);
});
