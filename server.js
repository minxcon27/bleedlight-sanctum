const express = require('express');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { readStore, writeStore } = require('./backend/store.js');

const app = express();
const rootDir = __dirname;
const PORT = Number(process.env.PORT || 3000);
const SESSION_COOKIE = 'bleedlight_owner_session';
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;
const sessionSecret = String(process.env.BLEEDLIGHT_SESSION_SECRET || crypto.randomBytes(32).toString('hex'));
const envOwnerPassword = String(process.env.BLEEDLIGHT_OWNER_PASSWORD || '').trim();
let ownerPassword = envOwnerPassword;
if (!ownerPassword) {
  const currentStore = readStore();
  ownerPassword = String(currentStore.ownerPassword || '').trim() || 'BleedlightSanctum27';
  if (ownerPassword !== currentStore.ownerPassword) {
    writeStore({ ...currentStore, ownerPassword });
  }
}

app.disable('x-powered-by');
app.use(express.json({ limit: '12mb' }));

function setSecurityHeaders(_req, res, next) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Content-Security-Policy', "default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'");
  next();
}
app.use(setSecurityHeaders);

function sign(value) {
  return crypto.createHmac('sha256', sessionSecret).update(value).digest('hex');
}

function createSession() {
  const expires = Date.now() + SESSION_TTL_MS;
  const payload = `${expires}.${crypto.randomBytes(16).toString('hex')}`;
  return `${payload}.${sign(payload)}`;
}

function readCookie(req) {
  const header = req.headers.cookie || '';
  const match = header.split(';').map((item) => item.trim()).find((item) => item.startsWith(`${SESSION_COOKIE}=`));
  return match ? decodeURIComponent(match.slice(match.indexOf('=') + 1)) : '';
}

function validSession(req) {
  const token = readCookie(req);
  if (!token) return false;
  const lastDot = token.lastIndexOf('.');
  if (lastDot < 0) return false;
  const payload = token.slice(0, lastDot);
  const signature = token.slice(lastDot + 1);
  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(sign(payload));
  if (signatureBuffer.length !== expectedBuffer.length) return false;
  if (!crypto.timingSafeEqual(signatureBuffer, expectedBuffer)) return false;
  const expires = Number(payload.split('.')[0]);
  return Number.isFinite(expires) && expires > Date.now();
}

function requireOwner(req, res, next) {
  if (validSession(req)) return next();
  return res.status(401).json({ error: 'Owner authentication required' });
}

const publicFiles = new Set([
  'index.html', 'about.html', 'care.html', 'checkout.html', 'collections.html', 'contact.html',
  'districts.html', 'materials.html', 'owner.html', 'product.html', 'shop.html', 'template.html',
  'tutorials.html', 'style.css', 'script.js', 'site-data.js'
]);

app.use('/assets', express.static(path.join(rootDir, 'assets'), { dotfiles: 'deny' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', name: 'Bleedlight Sanctum backend' });
});

app.get('/api/auth/status', (req, res) => {
  res.json({ authenticated: validSession(req) });
});

app.post('/api/auth/login', (req, res) => {
  const candidate = String(req.body?.password || '');
  if (!ownerPassword) {
    return res.status(503).json({ error: 'Owner authentication is not configured' });
  }
  const candidateBuffer = Buffer.from(candidate);
  const passwordBuffer = Buffer.from(ownerPassword);
  const match = candidateBuffer.length === passwordBuffer.length && crypto.timingSafeEqual(candidateBuffer, passwordBuffer);
  if (!match) return res.status(401).json({ error: 'Invalid password' });

  res.setHeader('Set-Cookie', `${SESSION_COOKIE}=${encodeURIComponent(createSession())}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_TTL_MS / 1000}`);
  res.json({ authenticated: true });
});

app.post('/api/auth/logout', (_req, res) => {
  res.setHeader('Set-Cookie', `${SESSION_COOKIE}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0`);
  res.json({ authenticated: false });
});

function publicStore(store) {
  const { ownerPassword: _ownerPassword, ...publicData } = store;
  return publicData;
}

app.get('/api/site-data', (_req, res) => res.json(publicStore(readStore())));
app.put('/api/site-data', requireOwner, (req, res) => res.json(publicStore(writeStore(req.body || {}))));
app.post('/api/site-data', requireOwner, (req, res) => res.json(publicStore(writeStore(req.body || {}))));

app.get('/api/catalog', (_req, res) => res.json(readStore().catalog));
app.put('/api/catalog', requireOwner, (req, res) => {
  const state = readStore();
  res.json(writeStore({ ...state, catalog: req.body || state.catalog }).catalog);
});

app.get('/api/collections', (_req, res) => res.json(readStore().collections));
app.put('/api/collections', requireOwner, (req, res) => {
  const state = readStore();
  res.json(writeStore({ ...state, collections: req.body || state.collections }).collections);
});

app.get('/api/districts', (_req, res) => res.json(readStore().districts));
app.put('/api/districts', requireOwner, (req, res) => {
  const state = readStore();
  res.json(writeStore({ ...state, districts: req.body || state.districts }).districts);
});

app.get('/api/materials-library', (_req, res) => res.json(readStore().materialsLibrary));
app.put('/api/materials-library', requireOwner, (req, res) => {
  const state = readStore();
  res.json(writeStore({ ...state, materialsLibrary: req.body || state.materialsLibrary }).materialsLibrary);
});

app.get('/api/tutorials', (_req, res) => res.json(readStore().tutorials));
app.put('/api/tutorials', requireOwner, (req, res) => {
  const state = readStore();
  res.json(writeStore({ ...state, tutorials: req.body || state.tutorials }).tutorials);
});

app.get('/api/business-videos', (_req, res) => res.json(readStore().businessVideos));
app.put('/api/business-videos', requireOwner, (req, res) => {
  const state = readStore();
  res.json(writeStore({ ...state, businessVideos: req.body || state.businessVideos }).businessVideos);
});

app.get('/api/theme', (_req, res) => res.json(readStore().theme));
app.put('/api/theme', requireOwner, (req, res) => {
  const state = readStore();
  res.json(writeStore({ ...state, theme: req.body || state.theme }).theme);
});

app.get('/api/media-library', (_req, res) => res.json(readStore().mediaLibrary));
app.put('/api/media-library', requireOwner, (req, res) => {
  const state = readStore();
  res.json(writeStore({ ...state, mediaLibrary: req.body || state.mediaLibrary }).mediaLibrary);
});

app.get('/api/site-settings', (_req, res) => res.json(readStore().siteSettings));
app.put('/api/site-settings', requireOwner, (req, res) => {
  const state = readStore();
  res.json(writeStore({ ...state, siteSettings: req.body || state.siteSettings }).siteSettings);
});

app.get('/api/owner-password', requireOwner, (_req, res) => res.json({ configured: true }));
app.put('/api/owner-password', requireOwner, (req, res) => {
  const nextPassword = String(req.body?.ownerPassword || '').trim();
  if (nextPassword.length < 8) {
    return res.status(400).json({ error: 'Password must be at least 8 characters' });
  }

  ownerPassword = nextPassword;
  const state = readStore();
  writeStore({ ...state, ownerPassword: nextPassword });
  res.json({ configured: true, updated: true });
});

app.get('/api/orders', requireOwner, (_req, res) => res.json({ orders: readStore().orders }));

app.put('/api/orders', requireOwner, (req, res) => {
  const state = readStore();
  const nextOrders = Array.isArray(req.body?.orders)
    ? req.body.orders.map((order) => ({
      ...order,
      id: String(order && order.id ? order.id : `order-${Date.now()}`)
    }))
    : state.orders;
  res.json({ orders: writeStore({ ...state, orders: nextOrders }).orders });
});

app.post('/api/orders', (req, res) => {
  const state = readStore();
  const payload = req.body || {};
  const sourceOrder = payload.order && typeof payload.order === 'object' ? payload.order : (payload.id ? payload : null);

  if (Array.isArray(payload.orders)) {
    return res.status(403).json({ error: 'Bulk order replacement is owner-only' });
  }
  if (!sourceOrder) return res.status(400).json({ error: 'An order is required' });

  const catalog = new Map(state.catalog.map((item) => [String(item.id), item]));
  const items = (Array.isArray(sourceOrder.items) ? sourceOrder.items : []).map((item) => {
    const product = catalog.get(String(item.id));
    if (!product) return null;
    const material = Array.isArray(product.materials)
      ? product.materials.find((option) => option.name === item.material && option.available !== false)
      : null;
    return {
      name: product.name,
      quantity: Math.min(10, Math.max(1, Number(item.quantity) || 1)),
      material: material?.name || 'Classic',
      price: Number(product.price) || 0
    };
  }).filter(Boolean);

  if (!items.length) return res.status(400).json({ error: 'The order contains no valid products' });

  const order = {
    id: `order-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
    customerName: String(sourceOrder.customerName || 'Customer').trim().slice(0, 80) || 'Customer',
    email: String(sourceOrder.email || '').trim().slice(0, 160),
    address: String(sourceOrder.address || '').trim().slice(0, 500),
    fulfillmentMethod: sourceOrder.fulfillmentMethod === 'Local pickup' ? 'Local pickup' : 'Shipping',
    pickupNotes: String(sourceOrder.pickupNotes || '').trim().slice(0, 300),
    paymentMethod: ['Credit card', 'Cash App', 'Venmo', 'Bank transfer'].includes(sourceOrder.paymentMethod) ? sourceOrder.paymentMethod : 'Credit card',
    purchaseMethod: String(sourceOrder.purchaseMethod || 'credit-card').slice(0, 40),
    cashAppTag: String(sourceOrder.cashAppTag || '').slice(0, 80),
    items,
    total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    status: 'new',
    createdAt: new Date().toISOString()
  };

  const next = writeStore({ ...state, orders: [order, ...state.orders].slice(0, 25) });
  res.status(201).json({ order: next.orders[0] });
});

app.put('/api/orders/:id', requireOwner, (req, res) => {
  const state = readStore();
  const orderId = String(req.params.id || '');
  const allowedStatuses = new Set(['new', 'paid', 'fulfilled', 'cancelled']);
  const nextOrders = state.orders.map((order) => String(order.id) !== orderId ? order : {
    ...order,
    id: order.id,
    status: allowedStatuses.has(req.body?.status) ? req.body.status : order.status
  });
  res.json({ orders: writeStore({ ...state, orders: nextOrders }).orders });
});

app.delete('/api/orders/:id', requireOwner, (req, res) => {
  const state = readStore();
  const orderId = String(req.params.id || '');
  res.json({ orders: writeStore({ ...state, orders: state.orders.filter((order) => String(order.id) !== orderId) }).orders });
});

app.get('/api/site-content', (_req, res) => res.json(readStore().siteContent));
app.put('/api/site-content', requireOwner, (req, res) => {
  const state = readStore();
  res.json(writeStore({ ...state, siteContent: req.body || state.siteContent }).siteContent);
});

app.get('/api/requests', requireOwner, (_req, res) => res.json({ requests: readStore().requests }));
app.put('/api/requests', requireOwner, (req, res) => {
  const state = readStore();
  const requests = Array.isArray(req.body?.requests) ? req.body.requests : state.requests;
  res.json({ requests: writeStore({ ...state, requests }).requests });
});
app.post('/api/requests', (req, res) => {
  const state = readStore();
  const source = req.body?.request && typeof req.body.request === 'object'
    ? req.body.request
    : (req.body && typeof req.body === 'object' ? req.body : null);
  if (!source) return res.status(400).json({ error: 'A request is required' });
  const request = {
    id: `request-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
    name: String(source.name || 'Anonymous traveler').trim().slice(0, 80) || 'Anonymous traveler',
    email: String(source.email || '').trim().slice(0, 160),
    requestType: String(source.requestType || 'Custom jewelry request').trim().slice(0, 120),
    districtMood: String(source.districtMood || 'General Sanctum').trim().slice(0, 120),
    budget: String(source.budget || '').trim().slice(0, 80),
    message: String(source.message || '').trim().slice(0, 2000),
    attachment: String(source.attachment || '').trim().slice(0, 12 * 1024 * 1024),
    targetEmail: 'bleedlightsanctum@gmail.com',
    status: 'unread',
    createdAt: new Date().toISOString()
  };
  res.status(201).json({ request: writeStore({ ...state, requests: [request, ...state.requests].slice(0, 100) }).requests[0] });
});

app.get('/api/uploads', requireOwner, (_req, res) => res.json({ uploads: readStore().uploads }));
app.put('/api/uploads', requireOwner, (req, res) => {
  const state = readStore();
  const uploads = Array.isArray(req.body?.uploads) ? req.body.uploads : state.uploads;
  res.json({ uploads: writeStore({ ...state, uploads }).uploads });
});

app.get('/owner', (_req, res) => res.sendFile(path.join(rootDir, 'owner.html')));
app.get('/owner-tools', (_req, res) => res.redirect(302, '/owner'));

app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'Not found' });
  if (req.path === '/') return res.sendFile(path.join(rootDir, 'index.html'));

  const requested = req.path.replace(/^\/+/, '').split('?')[0];
  if (!publicFiles.has(requested)) return res.status(404).send('Not found');
  const filePath = path.join(rootDir, requested);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) return res.sendFile(filePath);
  return res.status(404).send('Not found');
});

app.listen(PORT, () => {
  console.log(`Bleedlight Sanctum backend running at http://localhost:${PORT}`);
  if (!ownerPassword) console.warn('BLEEDLIGHT_OWNER_PASSWORD is not set; owner login is disabled.');
});
