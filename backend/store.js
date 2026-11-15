const fs = require('node:fs');
const path = require('node:path');
const {
  getDefaultCatalog,
  getDefaultCollections,
  getDefaultDistricts,
  getDefaultMaterialsLibrary,
  getDefaultTutorials,
  getDefaultBusinessVideos,
  getDefaultTheme,
  normaliseCatalog,
  normaliseCollections,
  normaliseDistrict,
  normaliseMaterialLibrary,
  normaliseVideoLibrary,
  normaliseTheme,
  normaliseMaterialList,
  OWNER_PASSWORD
} = require('../site-data.js');

const STORAGE_PATH = path.join(__dirname, 'store.json');

function normaliseOrder(order, index = 0) {
  const source = order && typeof order === 'object' ? order : {};
  return {
    id: String(source.id || `order-${Date.now()}-${index}`),
    customerName: String(source.customerName || 'Customer').trim() || 'Customer',
    email: String(source.email || '').trim(),
    address: String(source.address || '').trim(),
    paymentMethod: String(source.paymentMethod || 'Credit card'),
    purchaseMethod: String(source.purchaseMethod || 'credit-card'),
    cashAppTag: String(source.cashAppTag || ''),
    items: Array.isArray(source.items) ? source.items.map((item, itemIndex) => ({
      name: String(item && item.name ? item.name : `Item ${itemIndex + 1}`),
      quantity: Number(item && item.quantity ? item.quantity : 1),
      material: String(item && item.material ? item.material : 'Classic'),
      price: Number(item && item.price ? item.price : 0)
    })) : [],
    total: Number(source.total) || 0,
    status: String(source.status || 'new'),
    createdAt: String(source.createdAt || new Date().toISOString())
  };
}

const defaultStore = {
  catalog: getDefaultCatalog(),
  collections: getDefaultCollections(),
  districts: getDefaultDistricts(),
  materialsLibrary: getDefaultMaterialsLibrary(),
  tutorials: getDefaultTutorials(),
  businessVideos: getDefaultBusinessVideos(),
  theme: getDefaultTheme(),
  ownerPassword: OWNER_PASSWORD,
  orders: []
};

function normaliseStore(store) {
  const incoming = store && typeof store === 'object' ? store : {};
  const catalog = normaliseCatalog(Array.isArray(incoming.catalog) ? incoming.catalog : defaultStore.catalog);
  const collections = normaliseCollections(Array.isArray(incoming.collections) ? incoming.collections : defaultStore.collections);
  const districts = Array.isArray(incoming.districts) && incoming.districts.length
    ? incoming.districts.map((district, index) => normaliseDistrict(district, index))
    : getDefaultDistricts();
  const materialsLibrary = normaliseMaterialLibrary(Array.isArray(incoming.materialsLibrary) ? incoming.materialsLibrary : defaultStore.materialsLibrary);
  const tutorials = normaliseVideoLibrary(Array.isArray(incoming.tutorials) ? incoming.tutorials : defaultStore.tutorials, defaultStore.tutorials);
  const businessVideos = normaliseVideoLibrary(Array.isArray(incoming.businessVideos) ? incoming.businessVideos : defaultStore.businessVideos, defaultStore.businessVideos);
  const theme = normaliseTheme(incoming.theme || defaultStore.theme);
  const ownerPassword = typeof incoming.ownerPassword === 'string' && incoming.ownerPassword.trim()
    ? incoming.ownerPassword.trim()
    : OWNER_PASSWORD;
  const orders = Array.isArray(incoming.orders) ? incoming.orders.map((order, index) => normaliseOrder(order, index)) : [];

  return {
    catalog,
    collections,
    districts,
    materialsLibrary,
    tutorials,
    businessVideos,
    theme,
    ownerPassword,
    orders
  };
}

function writeStore(nextStore) {
  const normalised = normaliseStore(nextStore || defaultStore);
  fs.writeFileSync(STORAGE_PATH, JSON.stringify(normalised, null, 2));
  return normalised;
}

function readStore() {
  if (!fs.existsSync(STORAGE_PATH)) {
    return writeStore(defaultStore);
  }

  try {
    const raw = fs.readFileSync(STORAGE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return normaliseStore(parsed);
  } catch (error) {
    return writeStore(defaultStore);
  }
}

module.exports = {
  defaultStore,
  normaliseStore,
  readStore,
  writeStore,
  normaliseMaterialList
};
