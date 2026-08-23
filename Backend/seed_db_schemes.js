require('dotenv').config();
const { pool, query } = require('./src/db');

async function seedSchemes() {
  try {
    console.log("🏛️ Creating and seeding schemes table in PostgreSQL database...");

    // 1. Ensure table exists
    await query(`
      CREATE TABLE IF NOT EXISTS schemes (
          scheme_id SERIAL PRIMARY KEY,
          name VARCHAR(255) NOT NULL UNIQUE,
          description TEXT NOT NULL,
          government_level VARCHAR(50) DEFAULT 'STATE',
          benefit_description TEXT,
          eligibility TEXT,
          application_information TEXT,
          external_link TEXT,
          created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 2. Insert or update the 6 official schemes
    const schemesData = [
      {
        name: 'PMKSY - Per Drop More Crop',
        description: 'Promotes water-use efficiency through micro-irrigation and supports adoption of water-efficient irrigation practices.',
        government_level: 'CENTRAL',
        benefit_description: 'Supports water-efficient irrigation interventions including drip irrigation, sprinkler irrigation, micro-sprinklers and other approved micro-irrigation systems.',
        eligibility: 'Relevant crop categories include horticulture, commercial crops, pulses, oilseeds and cereal crops. Particularly relevant to Cotton, Sugarcane, Mustard, Maize, Potato, Summer Vegetables and Fruit Crops. Priority areas: HIGH, CRITICAL and MEDIUM groundwater conditions. Particularly relevant where the existing practice is flood irrigation, furrow irrigation or traditional irrigation.',
        application_information: 'Recommended practices: drip irrigation, sprinkler irrigation and micro-sprinkler. Scheme availability, eligibility, subsidy rates and application conditions must be verified against the current official source before presenting benefits as confirmed.',
        external_link: 'https://pmksy.mowr.gov.in/'
      },
      {
        name: 'Haryana Micro Irrigation Programme / MICADA',
        description: 'State programme promoting adoption of micro-irrigation systems and water-efficient agricultural irrigation practices in Haryana.',
        government_level: 'STATE',
        benefit_description: 'Provides subsidy assistance for eligible micro-irrigation systems and related infrastructure. The configuration currently records up to 85% subsidy assistance for micro-irrigation systems, auxiliary tanks and solar pump integration; this rate must be verified against the current official guidelines.',
        eligibility: 'Applicable to eligible crops in Haryana. Particularly relevant to Cotton, Sugarcane, Mustard, Wheat, Maize, Potato and Summer Vegetables. Priority areas: HIGH, CRITICAL and MEDIUM groundwater conditions. Particularly relevant where the existing practice is flood irrigation, furrow irrigation or traditional irrigation.',
        application_information: 'Recommended practices: drip irrigation and sprinkler irrigation. Other recorded interventions include on-farm ponds and integrated solar micro-irrigation. Current subsidy percentage, eligibility and application requirements must be verified from MICADA before being shown as confirmed.',
        external_link: 'https://micada.haryana.gov.in/'
      },
      {
        name: 'Mission for Integrated Development of Horticulture',
        description: 'Promotes holistic development of the horticulture sector covering fruits, vegetables, root and tuber crops, spices, aromatic plants and flowers.',
        government_level: 'CENTRAL_STATE_SHARED',
        benefit_description: 'Supports horticulture-related interventions including drip irrigation, protected cultivation, mulching and other approved micro-irrigation activities.',
        eligibility: 'Relevant crop categories include vegetables, fruits, spices, aromatic plants and flowers. Particularly relevant to Potato, Summer Vegetables, Fruit Crops such as Kinnow and Guava, and Spices. Priority areas: HIGH, CRITICAL and MEDIUM groundwater conditions. Particularly relevant where the existing practice is flood irrigation or furrow irrigation.',
        application_information: 'Recommended practice: drip irrigation. Eligibility, component availability and financial assistance must be verified with the Department of Horticulture, Haryana before being presented as confirmed.',
        external_link: 'https://hortharyana.gov.in/'
      },
      {
        name: 'PM-KUSUM Component B (Standalone Solar Pumps)',
        description: 'Supports installation of standalone off-grid solar agricultural pumps as an alternative to diesel-powered agricultural pumps.',
        government_level: 'CENTRAL_STATE_SHARED',
        benefit_description: 'Supports standalone solar pumps and solar-powered irrigation systems for eligible agricultural applications.',
        eligibility: 'Applicable to eligible agricultural users and crops. Particularly relevant to Cotton, Mustard, Bajra and Wheat. Priority areas: HIGH and MEDIUM groundwater conditions. Particularly relevant where the existing practice is flood irrigation or traditional irrigation.',
        application_information: 'Recommended practice: solar pump irrigation. Eligibility, beneficiary contribution, subsidy structure, pump capacity and application conditions must be verified against the current Haryana implementation guidelines.',
        external_link: 'https://hareda.gov.in/'
      },
      {
        name: 'PM-KUSUM Component C (Grid-Connected Solarisation)',
        description: 'Supports solarisation of existing grid-connected agricultural pumps and enables eligible farmers to use solar energy for agricultural pumping and potentially supply surplus power to the DISCOM.',
        government_level: 'CENTRAL_STATE_SHARED',
        benefit_description: 'Supports grid-connected agricultural pump solarisation and related energy-efficient irrigation infrastructure.',
        eligibility: 'Applicable to eligible agricultural pump users. Particularly relevant to Paddy, Wheat and Sugarcane in the current configuration. Priority areas: HIGH and MEDIUM groundwater conditions. Relevant existing practices include flood irrigation and underground pipeline systems.',
        application_information: 'Recorded recommended practices include underground pipeline and drip irrigation. Actual PM-KUSUM Component C eligibility, solarisation model, DISCOM participation and surplus-power arrangements must be verified against the current Haryana implementation guidelines.',
        external_link: 'https://hareda.gov.in/'
      },
      {
        name: 'PMKSY - Har Khet Ko Pani',
        description: 'Aims to improve access to irrigation water through creation and development of water sources, minor irrigation infrastructure and command area development.',
        government_level: 'CENTRAL_STATE_SHARED',
        benefit_description: 'Supports irrigation-related infrastructure including command area development, underground pipelines and water distribution structures.',
        eligibility: 'Relevant crop categories include cereal crops and commercial crops. Particularly relevant to Paddy and Wheat. Priority areas: HIGH and MEDIUM groundwater conditions. Particularly relevant where the existing practice is flood irrigation.',
        application_information: 'Recommended practice: underground pipeline. Eligibility and availability of specific infrastructure components must be verified with the Irrigation and Water Resources Department, Haryana.',
        external_link: 'https://hid.gov.in/'
      }
    ];

    for (const s of schemesData) {
      await query(
        `INSERT INTO schemes (name, description, government_level, benefit_description, eligibility, application_information, external_link)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         ON CONFLICT (name) DO UPDATE SET
           description = EXCLUDED.description,
           government_level = EXCLUDED.government_level,
           benefit_description = EXCLUDED.benefit_description,
           eligibility = EXCLUDED.eligibility,
           application_information = EXCLUDED.application_information,
           external_link = EXCLUDED.external_link,
           updated_at = CURRENT_TIMESTAMP`,
        [s.name, s.description, s.government_level, s.benefit_description, s.eligibility, s.application_information, s.external_link]
      );
    }

    console.log("🎉 SUCCESS: All 6 schemes inserted/updated into PostgreSQL database!");
  } catch (err) {
    console.error("Error seeding schemes:", err);
  } finally {
    await pool.end();
  }
}

seedSchemes();
