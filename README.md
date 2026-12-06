# V4 Interior Designers — Static SPA Website

A fast, zero-dependency, non-animated static Single Page Application (SPA) for **V4 Interior Designers** (Kovilambakkam, Chennai).

## Project Structure

- `index.html` — Main SPA markup, SEO meta tags, Open Graph tags, and LocalBusiness JSON-LD schema
- `styles.css` — Fully responsive, non-animated editorial styling
- `app.js` — Hash-based SPA routing (`#home`, `#services`, `#portfolio`, `#estimator`, `#contact`), portfolio filtering, interactive budget guide, and form validation
- `assets/modular-kitchen.jpg` — Local interior photography asset
- `favicon.svg` — Branded V4 SVG favicon
- `netlify.toml`, `vercel.json`, `_redirects` — Production hosting, SPA routing, caching, and security headers
- `robots.txt`, `404.html` — Search engine crawling and fallback page

## Deployment (Zero Build Step Required)

This site requires **no build command** (`publish directory` = `.` / root).

### Option 1: Netlify
- Drag and drop this folder into [Netlify Drop](https://app.netlify.com/drop), or connect your Git repository (`netlify.toml` and `_redirects` are already configured).

### Option 2: Vercel
- Run `npx vercel --prod` in this directory, or import the repository in Vercel (`vercel.json` is already configured).

### Option 3: Cloudflare Pages
- Connect your Git repository or upload the folder directly (`_redirects` handles SPA routing automatically).

### Option 4: GitHub Pages / cPanel
- Upload all files to the repository root or `public_html/`. `404.html` handles unmatched paths cleanly.
