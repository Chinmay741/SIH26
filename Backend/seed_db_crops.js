require('dotenv').config();
const { pool, query } = require('./src/db');

async function inspectAndSeed() {
  try {
    const seasonsCols = await query(`SELECT column_name FROM information_schema.columns WHERE table_name = 'seasons'`);
    console.log("seasons columns:", seasonsCols.rows.map(r => r.column_name));

    const cropsCols = await query(`SELECT column_name FROM information_schema.columns WHERE table_name = 'crops'`);
    console.log("crops columns:", cropsCols.rows.map(r => r.column_name));

    const methodCols = await query(`SELECT column_name FROM information_schema.columns WHERE table_name = 'irrigation_methods'`);
    console.log("irrigation_methods columns:", methodCols.rows.map(r => r.column_name));

    // Ensure main_kc and season_id exist on crops
    await query(`
      ALTER TABLE crops ADD COLUMN IF NOT EXISTS main_kc NUMERIC(4,2);
      ALTER TABLE crops ADD COLUMN IF NOT EXISTS water_requirement_class TEXT;
      ALTER TABLE crops ADD COLUMN IF NOT EXISTS season_id INT;
      ALTER TABLE seasons ADD COLUMN IF NOT EXISTS code TEXT;
    `);

    // Seasons
    const seasons = [
      { id: 1, name: "Kharif (June–October / मानसून - खरीफ)", code: "KHARIF" },
      { id: 2, name: "Rabi (November–March / सर्दी - रबी)", code: "RABI" },
      { id: 3, name: "Zaid (April–June / गर्मी - जायद)", code: "ZAID" }
    ];

    for (const s of seasons) {
      await query(
        `INSERT INTO seasons (season_id, name, code) VALUES ($1, $2, $3)
         ON CONFLICT (season_id) DO UPDATE SET name = EXCLUDED.name, code = EXCLUDED.code`,
        [s.id, s.name, s.code]
      );
    }
    console.log("✅ Seasons table updated!");

    // Irrigation Methods
    const methods = [
      { id: 1, name: "Flood / Border Strip Flooding (पारंपरिक बहाव / पट्टी सिंचाई)" },
      { id: 2, name: "Check Basin Irrigation (प्याला सिंचाई)" },
      { id: 3, name: "Furrow Irrigation (नाली सिंचाई)" },
      { id: 4, name: "Sprinkler Irrigation (फव्वारा सिंचाई)" },
      { id: 5, name: "Drip Irrigation (टपक सिंचाई)" },
      { id: 6, name: "Underground Pipeline & AWD (भूमिगत पाइपलाइन)" },
      { id: 7, name: "Rainfed (वर्षा आधारित)" }
    ];

    for (const m of methods) {
      await query(
        `INSERT INTO seasons (season_id, name) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
        [1, 'Dummy']
      ).catch(() => {});

      await query(
        `INSERT INTO irrigation_methods (method_id, name) VALUES ($1, $2)
         ON CONFLICT (method_id) DO UPDATE SET name = EXCLUDED.name`,
        [m.id, m.name]
      );
    }
    console.log("✅ Irrigation methods table updated!");

    // Crops
    const cropsData = [
      { id: 1, name: "Rice (Paddy) (धान / जीरी)", seasonId: 1, mainKc: 1.15, waterClass: "Very High" },
      { id: 2, name: "Pearl Millet (Bajra) (बाजरा)", seasonId: 1, mainKc: 0.75, waterClass: "Low-Medium" },
      { id: 3, name: "Cotton (कपास)", seasonId: 1, mainKc: 0.85, waterClass: "High" },
      { id: 4, name: "Maize & Sorghum (मक्का एवं ज्वार)", seasonId: 1, mainKc: 0.82, waterClass: "Medium" },
      { id: 5, name: "Guar / Cluster Bean (गवार)", seasonId: 1, mainKc: 0.70, waterClass: "Low-Medium" },
      { id: 6, name: "Sugarcane (गन्ना)", seasonId: 1, mainKc: 1.25, waterClass: "Very High" },
      { id: 7, name: "Wheat (गेहूं)", seasonId: 2, mainKc: 0.80, waterClass: "High" },
      { id: 8, name: "Mustard (Rapeseed) (सरसों)", seasonId: 2, mainKc: 0.78, waterClass: "Low-Medium" },
      { id: 9, name: "Chickpea (Gram) (चना)", seasonId: 2, mainKc: 0.75, waterClass: "Low-Medium" },
      { id: 10, name: "Barley (जौ)", seasonId: 2, mainKc: 0.75, waterClass: "Medium" },
      { id: 11, name: "Potato (आलू)", seasonId: 2, mainKc: 0.85, waterClass: "Medium-High" },
      { id: 12, name: "Moong (Green Gram) (मूंग)", seasonId: 3, mainKc: 0.75, waterClass: "Low-Medium" },
      { id: 13, name: "Summer Vegetables (सब्जियां)", seasonId: 3, mainKc: 0.85, waterClass: "Medium" }
    ];

    for (const c of cropsData) {
      await query(
        `INSERT INTO crops (crop_id, name, season_id, main_kc, water_requirement_class)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (crop_id) DO UPDATE SET
           name = EXCLUDED.name,
           season_id = EXCLUDED.season_id,
           main_kc = EXCLUDED.main_kc,
           water_requirement_class = EXCLUDED.water_requirement_class`,
        [c.id, c.name, c.seasonId, c.mainKc, c.waterClass]
      );
    }
    console.log("🎉 SUCCESS: All crops, seasons, Kc values, and irrigation methods inserted into PostgreSQL database!");

  } catch (err) {
    console.error("Database seed error:", err);
  } finally {
    await pool.end();
  }
}

inspectAndSeed();
