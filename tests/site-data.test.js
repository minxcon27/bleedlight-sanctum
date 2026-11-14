const assert = require('assert');
const { getDefaultCatalog, normaliseCatalog, normaliseMaterialList, OWNER_PASSWORD } = require('../site-data.js');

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
assert.strictEqual(typeof OWNER_PASSWORD, 'string');

console.log('site-data tests passed');
