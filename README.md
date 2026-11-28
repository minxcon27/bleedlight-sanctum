# Bleedlight Sanctum

## Run locally

```sh
npm install
npm start
```

Set `BLEEDLIGHT_SESSION_SECRET` to a stable random value in production so owner sessions survive restarts.

- Storefront: `http://localhost:3000`
- Health endpoint: `http://localhost:3000/api/health`
- Tests: `npm test`

Owner access requires `BLEEDLIGHT_OWNER_PASSWORD`.

## Deployment Checklist

- Run `npm test` before deploy.
- Deploy with Node/Express hosting so `/api/*` owner routes are available.
- Set `BLEEDLIGHT_SESSION_SECRET` in production.
- Optionally set `BLEEDLIGHT_OWNER_PASSWORD`; if omitted, the app boots with a default owner password and can be changed from Owner Tools.
- Ensure `backend/store.json` is writable by the runtime if you want owner edits (theme, media, password, orders) persisted server-side.
