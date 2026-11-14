const express = require('express');
const fs = require('node:fs');
const path = require('node:path');
const { readStore, writeStore } = require('./backend/store.js');

const app = express();
const rootDir = __dirname;
const PORT = Number(process.env.PORT || 3000);

app.use(express.json({ limit: '2mb' }));
app.use(express.static(rootDir));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', name: 'Bleedlight Sanctum backend' });
});

app.get('/api/site-data', (_req, res) => {
  res.json(readStore());
});

app.put('/api/site-data', (req, res) => {
  const next = writeStore(req.body || {});
  res.json(next);
});

app.post('/api/site-data', (req, res) => {
  const next = writeStore(req.body || {});
  res.json(next);
});

app.get('/api/catalog', (_req, res) => {
  const { catalog } = readStore();
  res.json(catalog);
});

app.put('/api/catalog', (req, res) => {
  const state = readStore();
  const next = writeStore({ ...state, catalog: req.body || state.catalog });
  res.json(next.catalog);
});

app.get('/api/collections', (_req, res) => {
  const { collections } = readStore();
  res.json(collections);
});

app.put('/api/collections', (req, res) => {
  const state = readStore();
  const next = writeStore({ ...state, collections: req.body || state.collections });
  res.json(next.collections);
});

app.get('/api/theme', (_req, res) => {
  const { theme } = readStore();
  res.json(theme);
});

app.put('/api/theme', (req, res) => {
  const state = readStore();
  const next = writeStore({ ...state, theme: req.body || state.theme });
  res.json(next.theme);
});

app.get('/api/owner-password', (_req, res) => {
  const { ownerPassword } = readStore();
  res.json({ ownerPassword });
});

app.put('/api/owner-password', (req, res) => {
  const state = readStore();
  const next = writeStore({
    ...state,
    ownerPassword: typeof req.body?.ownerPassword === 'string' && req.body.ownerPassword.trim()
      ? req.body.ownerPassword.trim()
      : state.ownerPassword
  });

  res.json({ ownerPassword: next.ownerPassword });
});

app.get('/api/orders', (_req, res) => {
  const { orders } = readStore();
  res.json({ orders });
});

app.post('/api/orders', (req, res) => {
  const state = readStore();
  const payload = req.body || {};

  let nextOrders;
  if (Array.isArray(payload.orders)) {
    nextOrders = payload.orders;
  } else if (payload.order && typeof payload.order === 'object') {
    nextOrders = [...state.orders, payload.order];
  } else if (payload && typeof payload === 'object' && payload.id) {
    nextOrders = [...state.orders, payload];
  } else {
    nextOrders = state.orders;
  }

  const next = writeStore({ ...state, orders: nextOrders });
  res.json({ orders: next.orders });
});

app.put('/api/orders/:id', (req, res) => {
  const state = readStore();
  const orderId = String(req.params.id || '');
  const nextOrders = state.orders.map((order) => {
    if (String(order.id) !== orderId) {
      return order;
    }

    return {
      ...order,
      ...req.body,
      id: order.id,
      status: req.body?.status || order.status || 'new'
    };
  });

  const next = writeStore({ ...state, orders: nextOrders });
  res.json({ orders: next.orders });
});

app.delete('/api/orders/:id', (req, res) => {
  const state = readStore();
  const orderId = String(req.params.id || '');
  const nextOrders = state.orders.filter((order) => String(order.id) !== orderId);
  const next = writeStore({ ...state, orders: nextOrders });
  res.json({ orders: next.orders });
});

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) {
    return next();
  }

  const safePath = req.path === '/' ? 'index.html' : req.path.replace(/^\/+/, '');
  const filePath = path.join(rootDir, safePath);

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    return res.sendFile(filePath);
  }

  return res.sendFile(path.join(rootDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Bleedlight Sanctum backend running at http://localhost:${PORT}`);
});
