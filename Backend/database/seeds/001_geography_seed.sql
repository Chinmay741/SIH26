-- Seed: 001_geography_seed.sql
-- Description: Prototype geographic seed data for State Haryana, 2 Districts, and 4 Villages

-- 1. State: Haryana
INSERT INTO states (state_id, name)
VALUES (1, 'Haryana')
ON CONFLICT (state_id) DO UPDATE SET name = EXCLUDED.name;

-- 2. Districts in Haryana
INSERT INTO districts (district_id, name, state_id)
VALUES 
    (1, 'Karnal', 1),
    (2, 'Kurukshetra', 1)
ON CONFLICT (district_id) DO UPDATE SET name = EXCLUDED.name, state_id = EXCLUDED.state_id;

-- 3. Villages in Karnal & Kurukshetra
INSERT INTO villages (village_id, name, district_id)
VALUES 
    (1, 'Gharaunda', 1),
    (2, 'Indri', 1),
    (3, 'Pehowa', 2),
    (4, 'Shahbad', 2)
ON CONFLICT (village_id) DO UPDATE SET name = EXCLUDED.name, district_id = EXCLUDED.district_id;

-- Adjust sequence values to prevent collision on future inserts
SELECT setval(pg_get_serial_sequence('states', 'state_id'), COALESCE(MAX(state_id), 1)) FROM states;
SELECT setval(pg_get_serial_sequence('districts', 'district_id'), COALESCE(MAX(district_id), 1)) FROM districts;
SELECT setval(pg_get_serial_sequence('villages', 'village_id'), COALESCE(MAX(village_id), 1)) FROM villages;
