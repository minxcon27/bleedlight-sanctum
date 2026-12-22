const fs = require('node:fs');
const path = require('node:path');
const {
  getDefaultCatalog,
  getDefaultCollections,
  getDefaultDistricts,
  getDefaultMaterialsLibrary,
  getDefaultTutorials,
  getDefaultBusinessVideos,
  getDefaultMediaLibrary,
  getDefaultSiteSettings,
  getDefaultTheme,
  getDefaultSiteContent,
  normaliseCatalog,
  normaliseCollections,
  normaliseDistrict,
  normaliseMaterialLibrary,
  normaliseVideoLibrary,
  normaliseMediaLibrary,
  normaliseSiteSettings,
  normaliseTheme,
  normaliseSiteContent,
  normaliseMaterialList
} = require('../site-data.js');

const STORAGE_PATH = path.join(__dirname, 'store.json');

function normaliseOrder(order, index = 0) {
  const source = order && typeof order === 'object' ? order : {};
  return {
    id: String(source.id || `order-${Date.now()}-${index}`),
    customerName: String(source.customerName || 'Customer').trim() || 'Customer',
    email: String(source.email || '').trim(),
    address: String(source.address || '').trim(),
    fulfillmentMethod: String(source.fulfillmentMethod || 'Shipping'),
    pickupNotes: String(source.pickupNotes || '').trim(),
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
  mediaLibrary: getDefaultMediaLibrary(),
  siteSettings: getDefaultSiteSettings(),
  siteContent: getDefaultSiteContent(),
  theme: getDefaultTheme(),
  ownerPassword: '',
  requests: [],
  uploads: [],
  orders: []
};

function normaliseRequest(reqItem, index = 0) {
  const source = reqItem && typeof reqItem === 'object' ? reqItem : {};
  return {
    id: String(source.id || `request-${Date.now()}-${index}`),
    name: String(source.name || 'Anonymous traveler').trim() || 'Anonymous traveler',
    email: String(source.email || '').trim(),
    requestType: String(source.requestType || 'Custom jewelry request').trim(),
    districtMood: String(source.districtMood || 'General Sanctum').trim(),
    budget: String(source.budget || '').trim(),
    message: String(source.message || '').trim(),
    attachment: String(source.attachment || '').trim(),
    targetEmail: 'bleedlightsanctum@gmail.com',
    status: String(source.status || 'unread'),
    createdAt: String(source.createdAt || new Date().toISOString())
  };
}

function normaliseStore(store) {
  const incoming = store && typeof store === 'object' ? store : {};
  const catalog = Array.isArray(incoming.catalog) && incoming.catalog.length
    ? normaliseCatalog(incoming.catalog)
    : defaultStore.catalog;
  const collections = normaliseCollections(Array.isArray(incoming.collections) && incoming.collections.length
    ? incoming.collections
    : defaultStore.collections);
  const districts = Array.isArray(incoming.districts) && incoming.districts.length
    ? incoming.districts.map((district, index) => normaliseDistrict(district, index))
    : getDefaultDistricts();
  const materialsLibrary = normaliseMaterialLibrary(Array.isArray(incoming.materialsLibrary) ? incoming.materialsLibrary : defaultStore.materialsLibrary);
  const tutorials = normaliseVideoLibrary(Array.isArray(incoming.tutorials) ? incoming.tutorials : defaultStore.tutorials, defaultStore.tutorials);
  const businessVideos = normaliseVideoLibrary(Array.isArray(incoming.businessVideos) ? incoming.businessVideos : defaultStore.businessVideos, defaultStore.businessVideos);
  const mediaLibrary = normaliseMediaLibrary(Array.isArray(incoming.mediaLibrary) ? incoming.mediaLibrary : defaultStore.mediaLibrary);
  const siteSettings = normaliseSiteSettings(incoming.siteSettings || defaultStore.siteSettings);
  const siteContent = normaliseSiteContent(incoming.siteContent || defaultStore.siteContent);
  const theme = normaliseTheme(incoming.theme || defaultStore.theme);
  const ownerPassword = String(incoming.ownerPassword || defaultStore.ownerPassword || '').trim();
  const requests = Array.isArray(incoming.requests) ? incoming.requests.map((request, index) => normaliseRequest(request, index)) : [];
  const uploads = Array.isArray(incoming.uploads) ? incoming.uploads.map((upload, index) => {
    const source = upload && typeof upload === 'object' ? upload : {};
    return {
      id: String(source.id || `upload-${Date.now()}-${index}`),
      name: String(source.name || 'Untitled upload'),
      type: String(source.type || 'image'),
      url: String(source.url || ''),
      dataUrl: String(source.dataUrl || ''),
      createdAt: String(source.createdAt || new Date().toISOString())
    };
  }) : [];
  const orders = Array.isArray(incoming.orders) ? incoming.orders.map((order, index) => normaliseOrder(order, index)) : [];

  return {
    catalog,
    collections,
    districts,
    materialsLibrary,
    tutorials,
    businessVideos,
    mediaLibrary,
    siteSettings,
    theme,
    siteContent,
    requests,
    uploads,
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
