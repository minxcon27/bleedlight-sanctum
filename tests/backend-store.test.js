const assert = require('node:assert/strict');
const test = require('node:test');

const { normaliseMaterialList, defaultStore } = require('../backend/store.js');

test('normaliseMaterialList preserves availability information for material options', () => {
  const materials = normaliseMaterialList(['Gold vermeil', 'Sterling silver (Sold out)']);

  assert.deepEqual(materials, [
    { name: 'Gold vermeil', available: true, stock: 999 },
    { name: 'Sterling silver', available: false, stock: 0 }
  ]);
});

test('default store includes catalog, collections, and theme defaults', () => {
  assert.ok(Array.isArray(defaultStore.catalog));
  assert.ok(Array.isArray(defaultStore.collections));
  assert.ok(defaultStore.theme && defaultStore.theme.brandName);
});
