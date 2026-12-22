# Ravity

## Ravity brand theme (Dec 2026)

The site uses the Ravity brand: navy `#0D1B2A`, magenta `#E3136B` and teal `#0D9488` / `#00D3CF`, set in Manrope.

- **Tokens** are at the top of `site/assets/style.css` (`--ink`, `--accent`, `--teal`, `--cyan`, `--navy`, `--grad`).
- **Brand layer:** `site/assets/ravity-theme.css` loads last on every page. It sets pill buttons in magenta, gradient section labels, gradient key figures, the gradient rule under the hero and CTA, and the navy footer. Edit this one file to retune the look.
- **Font:** Manrope is self-hosted at `site/assets/fonts/manrope.woff2`, with its OFL licence alongside it. The older `Inter` and `Urbanist` font names now point to it, so nothing else needed to change.
- **3D scan:** the hero scan shader is magenta to teal (`src/motion/telemetry.mjs`, also patched in the compiled `site/assets/drive/film.js`).
- **Images:** orange UI accents in the product screenshots under `site/assets/interfaces/` and `site/assets/walkthroughs/` were shifted to magenta. The hero still posters (shown only with reduced motion or without WebGL) keep their original red ring, because recolouring it would also change the tail lights.

### Run it on your laptop

1. Install Node.js 22 or 24 from nodejs.org.
2. Unzip this folder, open a terminal in it and run `npm start`.
3. Open http://127.0.0.1:4173/ in your browser.

No install step is needed to run it. After editing anything in `src/`, run `npm run build` to regenerate the pages, then `npm test`.

## Test on Vercel

1. Sign in to [Vercel](https://vercel.com/new) with GitHub. If prompted, grant the Vercel GitHub app access to [vedaangh/ravity-website](https://github.com/vedaangh/ravity-website).
2. Select **Import** for this repository. Keep the project root at `./` so Vercel can find both `site/` and `api/`. The main branch is `main`.
3. Leave the settings from [vercel.json](vercel.json) in place. The framework preset is **Other**, the build command is `npm run build` and the output directory is `site`. Use the default install command. [package.json](package.json) selects Node.js 24.
4. Click **Deploy** and open the generated `.vercel.app` address. Check the homepage animation, an interactive product demo and a direct link to a product page. A test build needs no environment variables or custom domain. Without form credentials, visitors can review and send a draft in their email app.

[GitHub integration](https://vercel.com/docs/git/vercel-for-github) keeps the site in sync with pushes to `main`. Other branches get separate previews. Check the project's deployment protection settings before sharing the link. A private repository alone does not restrict access to the deployed site. The [Hobby plan](https://vercel.com/legal/terms) is for personal or non-commercial use.

## Local preview

Open [the homepage](site/index.html) in a browser. The complete 21-page site works from the exported folder, including product demos, navigation, case studies and the 3D vehicle. Keep the folder structure intact. Sign-in, maps, email and LinkedIn open external services.

For a local server, run `npm start` in this directory with Node.js 24, then open [the local site](http://127.0.0.1:4173/). No installation or build is required. Set `PORT` to choose another port.

## Interactions

- Use the arrows, the left and right keys or a swipe to change the homepage scene. The camera and environment blend into a new view while the wheels, road and digital scan keep moving on one clock. The pause button freezes the drive. The animation also pauses when the scene leaves the viewport.
- The platform section includes a 3D point cloud. Drag to look around the vehicle, use the arrow keys to rotate, or press Home to restore the initial view.
- With reduced motion enabled, the hero opens on a still frame. Visitors can start the drive manually. Static images of the three scenes and the platform car cover browsers without WebGL 2.
- Use any of the 43 interactive demos directly on the page. Choose a vehicle, change a filter or select a chart point. Demos advance automatically while in view until you interact with them. With reduced motion enabled, you control each step.
- [Component Performance](site/solution/vehicle-engineering/index.html#component-performance) shows a 3D brake assembly. Drag or use the arrow keys to rotate it. Home restores the viewing angle. Enter or Space joins or separates the parts. Drag the slider to inspect intermediate positions. Browsers without WebGL 2 can still change the separation using a sequence of rendered poses.
- Use the expand icon for full screen. Choose a named view, zoom or scroll, then press Escape to return to the page with your selections intact. Reset restores the original data and restarts the walkthrough unless reduced motion is enabled. In portrait orientation, dashboards stack their panels vertically and the connected app shows one phone at a time.
- The demos run locally with illustrative records and schematic maps. Changes stay in the current page session. Sage uses prepared examples, phone actions affect the demo only, and the certification report exports a CSV of the selected sample fields.

## Editing and publishing

- `src/content/` holds the product, solution, platform, company, customer and privacy content.
- `src/home.mjs` holds the homepage copy and `src/sections.mjs` holds the platform and solution panels. `src/common.mjs` handles navigation, `src/stories.mjs` the quotes, and `src/closing.mjs` the news, demo invitation and footer.
- `site/assets/` contains the editable styles, browser scripts, self-hosted fonts, media, Ravity logo and WebGL vehicle. These files are used directly.
- `npm run build` regenerates HTML, the sitemap and robots file. `npm test` checks links, page structure, server behavior and the form integration. It also checks for changes in camera position, velocity and lighting when a visitor interrupts a transition.
- `src/walkthroughs.mjs` maps each product view to an app and initial selection. `site/assets/walkthroughs.js` handles loading, automatic changes, reset and full screen. Nine app modules in `site/assets/walkthroughs/` use native controls and SVG charts. `dashboard.js` provides the shared dashboard layout. The map module uses canvas for the base street geometry. Keep the WebP previews for browsers where scripts cannot load.
- `src/assembly/` holds the engineering model, timeline and controls. The Three.js bundle loads when the Component Performance demo enters view. Run `npm ci` and `npm run build:assembly` after editing it. The loading image shows the assembled pose. The fallback sheet at `site/assets/walkthroughs/brake-poses.webp` contains 25 poses from fully assembled to fully open, arranged left to right across five rows.
- `src/motion/` holds the Three.js scene. Edit `travel.mjs` for framing, camera paths and timing, `telemetry.mjs` for the connected scan, `light.mjs` and `scene.mjs` for the sky and reflections, `fronx.mjs` for the homepage vehicle and `world.mjs` for the surroundings. The separate platform viewer uses the Swift in `car.mjs`. The compiled `site/assets/drive/film.js` is included. To rebuild it after a 3D edit, run `npm ci` followed by `npm run build:motion`. The twelve responsive WebP posters are separate still renders in that directory.
- For static hosting, publish `site/` with standard directory indexes. For server-side form delivery, run `node server.mjs` under a host with HTTPS. It binds to the loopback address by default. Set `HOST` and `PORT` to suit the hosting environment. Canonical URLs and the social card assume the final domain is ravity.io.

### Demo and access requests

Vercel runs [api/request.js](api/request.js) for `POST /api/request/`. Both that function and the local server use [the same handler](src/request.mjs). To enable delivery, add fresh `RAVITY_INGESTION_ID` and `RAVITY_INGESTION_SECRET` values to [Settings → Environment Variables](https://vercel.com/docs/environment-variables) for the intended deployment environment and redeploy. The form uses Ravity’s existing ingestion format, including the original field spelling. The redesign ships without credentials. With no configuration or when opened locally, the form prepares an email for the visitor to send and keeps their entries available. No live form submission was made.

**Before launch**, replace the ingestion credentials exposed in the original site's public browser bundle. Keep replacement values on the server. Verify delivery with an authorized production test after configuring them.

### Custom domain

Only when ready to replace the current site, add `ravity.io` and `www.ravity.io` in [Settings → Domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain). Use the exact records Vercel shows for those two hosts. Redirect `www` to `ravity.io`, matching the canonical links. Preserve all existing email records and the separate `platform.ravity.io` host.

### Content review

The original site reports different scales on different pages. These statements are retained with their original context. Confirm the period and scope with the data owner before publishing.

- [Home](https://ravity.io/) lists 1 billion+ trips analyzed and 1 million+ predictions daily. [Connected Mobility](https://ravity.io/platform/connected-mobility) lists 10 million+ trips and 50 million+ predictive calculations daily.
- [Engineering Acceleration](https://ravity.io/product/engineering-acceleration) lists 1 million+ vehicle models integrated, while [Fleet Optimization](https://ravity.io/product/fleet-optimization) lists 50+. Confirm whether the first figure counts vehicles or models.
- Geographic counts vary across the platform, agent and company pages. The company timeline’s “Continent 1M+” entry was omitted because its unit was unclear. Other 2025 milestones remain.
- Ownership examples and compliance testimonials were regrouped under the matching products. The privacy wording is preserved. Quotes have light punctuation, case and hyphenation edits. Ellipses mark excerpts of a longer engineering testimonial. Check the approved wording and attribution before publishing.
- The [Maruti Suzuki Fronx and Swift](src/motion/MODEL.md) are independently modeled visual approximations. Validate vehicle branding and illustrative product states with the respective owners before release.
- Check the [open roles](https://ravity.io/company/join-Our-team), feature availability, contact details and customer claims before release.

## Quality checks

All 21 pages were checked in Chromium at 14 widths from 320 to 1920 pixels. Checks included layout overflow, focus and keyboard navigation, tab states, modal viewers, phone layouts and automated accessibility scans. Desktop and phone interactions were also exercised in WebKit. Both engines passed the rapid slide switching, pause, drag and keyboard checks. All 53 demo placements were tested in Chrome and WebKit for in-app actions, automatic changes, reset, full screen, zoom, keyboard dismissal and selection persistence. The 3D assembly also passed the keyboard, drag, reduced-motion and WebGL fallback checks. Checks at 23 viewport sizes from 320 to 5120 pixels compared the positions of the car in the static and live views. The original privacy text was compared after whitespace normalization. The test suite uses mocks for the production form endpoint.

See [asset credits](CREDITS.md) for sources and licenses.
