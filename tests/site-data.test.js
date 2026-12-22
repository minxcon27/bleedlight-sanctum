const assert = require('assert');
const {
  getDefaultCatalog,
  normaliseCatalog,
  normaliseMaterialList,
  getProductById,
  OWNER_PASSWORD,
  getDefaultDistricts,
  normaliseDistrict,
  getDefaultSiteSettings,
  normaliseSiteSettings,
  normaliseTheme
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
districts.forEach((entry) => {
  const sentences = entry.lore.match(/[^.!?]+[.!?]+/g) || [];
  assert.ok(sentences.length >= 5 && sentences.length <= 8, `${entry.id} should have 5–8 lore sentences`);
  assert.ok(entry.extendedLore, `${entry.id} should have extended lore`);
  assert.deepStrictEqual(entry.signatureProductIds, []);
});

const district = normaliseDistrict({
  id: 'north-gate',
  name: 'North Gate',
  description: 'A warm district for ritual wear.',
  features: ['Gilded silhouettes', 'Small-batch departures'],
  highlighted: true,
  lore: 'An owner-written story.',
  extendedLore: 'A secret worth keeping.',
  signatureProductIds: ['cherry-heart']
});
assert.strictEqual(district.id, 'north-gate');
assert.strictEqual(district.features.length, 2);
assert.strictEqual(district.lore, 'An owner-written story.');
assert.strictEqual(district.extendedLore, 'A secret worth keeping.');
assert.deepStrictEqual(district.signatureProductIds, ['cherry-heart']);
const migratedDistrict = normaliseDistrict({ id: 'ember-quarter', lore: 'The Ember Quarter carries heat into everyday ritual. It trades in soft golds, slower light, and a more personal intimacy than the rest of the Sanctum. This is the district of closeness: pieces made to sit against the skin, accumulate stories, and feel like old sunlight settling into the body.' });
assert.strictEqual(migratedDistrict.lore, districts.find((entry) => entry.id === 'ember-quarter').lore);

const defaultSiteSettings = getDefaultSiteSettings();
assert.strictEqual(defaultSiteSettings.homeHeroImage, 'assets/images/cherry-heart-hero.jpg');
const customizedSettings = normaliseSiteSettings({
  homeHeroImage: 'https://example.test/hero.webp',
  pageEdits: { home: { '#title': { text: 'Sanctum Stories' } } }
});
assert.strictEqual(customizedSettings.homeHeroImage, 'https://example.test/hero.webp');
assert.strictEqual(customizedSettings.pageEdits.home['#title'].text, 'Sanctum Stories');
const customizedTheme = normaliseTheme({ navText: '#ffffff', logoImage: 'assets/images/site-mark.png', cardRadius: 28 });
assert.strictEqual(customizedTheme.navText, '#ffffff');
assert.strictEqual(customizedTheme.logoImage, 'assets/images/site-mark.png');
assert.strictEqual(customizedTheme.cardRadius, 28);

console.log('site-data tests passed');
