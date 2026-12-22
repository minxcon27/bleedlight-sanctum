const assert = require('assert');
const {
  getDefaultCatalog,
  normaliseCatalog,
  normaliseMaterialList,
  getProductById,
  OWNER_PASSWORD,
  getDefaultDistricts,
  normaliseDistrict
} = require('../site-data.js');

const defaultCatalog = getDefaultCatalog();
assert.ok(Array.isArray(defaultCatalog), 'default catalog should be an array');
assert.ok(defaultCatalog.length >= 1, 'default catalog should have at least one item');

const normalized = normaliseCatalog([
  { id: 'alpha', name: 'Alpha', image: 'img.jpg', description: 'Example', price: '120' },
  { id: '', name: '', image: '', description: '', price: '' }
]);

assert.strictEqual(normalized[0].name, 'Alpha');
assert.strictEqual(normalized[1].id.startsWith('item-'), true);

const parsedMaterials = normaliseMaterialList('Gold vermeil, Sterling silver, Sold out');
assert.strictEqual(Array.isArray(parsedMaterials), true);
assert.strictEqual(parsedMaterials[0].name, 'Gold vermeil');
assert.strictEqual(parsedMaterials[2].available, false);

const productLookup = getProductById('cherry-heart');
assert.ok(productLookup, 'product lookup should return an item by id');
assert.strictEqual(productLookup.name, 'Cherry Heart');
assert.strictEqual(typeof OWNER_PASSWORD, 'string');

const districts = getDefaultDistricts();
assert.ok(Array.isArray(districts), 'default districts should exist');
assert.ok(districts.length >= 1, 'districts should contain at least one entry');
assert.strictEqual(typeof districts[0].name, 'string');
assert.ok(Array.isArray(districts[0].features), 'district features should be defined');

const district = normaliseDistrict({
  id: 'north-gate',
  name: 'North Gate',
  description: 'A warm district for ritual wear.',
  features: ['Gilded silhouettes', 'Small-batch departures'],
  highlighted: true
});
assert.strictEqual(district.id, 'north-gate');
assert.strictEqual(district.features.length, 2);

console.log('site-data tests passed');
