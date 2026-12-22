const test = require('node:test');
const assert = require('node:assert/strict');
const { getDefaultDistricts, getDistricts, saveDistricts, normaliseDistrict } = require('../site-data.js');

const districtKey = 'bleedlight-sanctum-districts';
const migrationKey = 'bleedlight-district-visibility-20261221';

function mockStorage() {
  const entries = new Map();
  return {
    getItem: (key) => entries.has(key) ? entries.get(key) : null,
    setItem: (key, value) => entries.set(key, String(value))
  };
}

test('default districts are active and Opaline is not highlighted', () => {
  const districts = getDefaultDistricts();
  assert.equal(districts.length, 9);
  assert.ok(districts.every((district) => district.active));
  assert.equal(districts.find((district) => district.id === 'opaline-district').highlighted, false);
  assert.deepEqual(
    { active: normaliseDistrict({ active: false, highlighted: true }).active, highlighted: normaliseDistrict({ active: false, highlighted: true }).highlighted },
    { active: false, highlighted: true }
  );
});

test('legacy defaults are migrated once without changing other district details', async () => {
  global.localStorage = mockStorage();
  try {
    const oldDistricts = getDefaultDistricts().map((district) => ({
      ...district,
      active: district.id === 'opaline-district',
      highlighted: district.id === 'opaline-district'
    }));
    oldDistricts[0].tagline = 'Owner custom tagline';
    global.localStorage.setItem(districtKey, JSON.stringify(oldDistricts));
    const migrated = getDistricts();
    assert.ok(migrated.every((district) => district.active && !district.highlighted));
    assert.equal(migrated[0].tagline, 'Owner custom tagline');
    assert.equal(global.localStorage.getItem(migrationKey), 'done');

    await saveDistricts(oldDistricts);
    assert.equal(getDistricts()[0].highlighted, true);
    assert.equal(getDistricts()[1].active, false);
  } finally {
    delete global.localStorage;
  }
});

test('customized visibility is not migrated', () => {
  global.localStorage = mockStorage();
  try {
    const customized = getDefaultDistricts();
    customized[1].active = false;
    customized[2].highlighted = true;
    global.localStorage.setItem(districtKey, JSON.stringify(customized));
    const districts = getDistricts();
    assert.equal(districts[1].active, false);
    assert.equal(districts[2].highlighted, true);
  } finally {
    delete global.localStorage;
  }
});