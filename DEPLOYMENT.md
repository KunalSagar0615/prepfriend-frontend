# Render static site

Build: npm ci && npm run build. Publish: dist. Set VITE_API_BASE_URL to the actual gateway HTTPS URL, without a path. Add rewrite /* to /index.html (the Blueprint includes this). Add the actual frontend origin to gateway CORS_ALLOWED_ORIGINS. Redeploy after environment changes.
