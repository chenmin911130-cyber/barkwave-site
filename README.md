# Barkwave site

Editable static rebuild of the Barkwave landing page.

## Local

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Edit

- Copy / layout: `editable/index.html`
- Theme tokens: `editable/css/styles.css`
- Assets: `editable/images/`, `editable/video/`

## Deploy

Railway runs `npm start` → `server.js` serves `editable/` on `$PORT`.
