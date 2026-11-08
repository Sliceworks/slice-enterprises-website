# Hosting at /goaljar

Set GOALJAR_BASE_PATH=/goaljar and GOALJAR_STATIC=1, then run pnpm build. Copy out/ contents to the parent website public/goaljar/. The parent Vite build includes these files in deployment. Exclude /goaljar paths from its SPA catch-all; route exported pages to index.html. Keep assets under /goaljar/_next/ and logo under /goaljar/logo.png.

The owner confirmed sliceenterprises.site (Namecheap), with Vercel hosting. This exact domain did not resolve during preparation. Existing parent-site source instead references sliceincorporated.site. Await the Vercel project and domain status before changing canonical URLs or DNS.

In the correct Vercel project, add the domain under Settings > Domains and copy the displayed DNS requirements into the authoritative DNS provider. Do not guess record values or remove mail records. Paid registration alone does not configure DNS.

Verify direct navigation, refresh, new goal creation, completion, delayed release, logo and asset loading. Roll back by redeploying the previous parent-site version or removing only GoalJar files and routing rules. No internal business documents belong in public output.

Production host confirmed: Netlify. The root netlify.toml sets the Vite build and dist publish directory. public/_redirects maps GoalJar pages before the parent SPA fallback. Existing static assets are served directly. The original logo is at /goaljar/logo.png.
