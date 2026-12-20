# Brandpress

A browser-based logo maker and brand kit studio. This is an independent reconstruction of workflows observed on [Brandmark](https://brandmark.io/) and its [logo generator](https://chat.brandmark.io/generate). It runs locally, including the generation and export steps.

![Generated logo designs in the grid view](docs/app-grid.jpg)

## Run with Docker

```sh
docker compose up -d --build --wait
```

Open the [logo generator](http://localhost:8097/generate), [sample kit](http://localhost:8097/brandkit/demo), or [home page](http://localhost:8097/). The default port is bound to loopback. Set `PORT` before starting Compose to change it. Use `docker compose down` to stop it.

The build installs locked npm dependencies and compiles the React app. An unprivileged Nginx container serves the compiled assets on port 8080 with a read-only root filesystem. The health endpoint is `/health`. No API keys or external services are needed at runtime.

## Try a design

1. Enter a name, optional slogan and keywords such as `music, wave`. Pick a color style.
2. Swipe, use the arrow keys or switch to the grid. Open **Variants** to compare colors, symbols and fonts.
3. Choose **Edit** to change the text, colors, type and layout. Drag a shape or line of lettering to position it. Snap, reset, undo and redo work on the canvas.
4. Use the heart to save a snapshot to **My logos**. The generator brief and active design belong to the current tab. Saved logos and saved template details live in browser storage for this origin. Clearing site data removes them.
5. Open **Brand kit** for regular, inverse, black and white versions. Export outlined SVG, PNG, PDF or a ZIP of vectors. Other tools create profile icons, social graphics, a single presentation slide, a phone mockup, printable cards, a single-item invoice, animated SVG, branded QR and a standalone HTML page.

![Editor with a logo, type and color controls](docs/app-editor.jpg)

![Brand kit tools](docs/app-kit.jpg)

## How generation works

[The generator](src/model.js) pairs English keyword matches with original symbols, computes radial shapes from the brief and varies type, color, spacing and layout. The same brief and result number reproduce the same design. The icon prompt tool uses these rules too. [The renderer](src/art.js) outlines Latin lettering using bundled fonts and places the paths in a common coordinate system for preview and download. Secondary template text uses system fonts.

This is a local, rule-based implementation. It does not call Brandmark or reproduce its private AI, account system, billing, human design services, full template catalog or hosting. The pricing screen is illustrative. See [observations and limitations](docs/observations.md) and [hero image provenance](docs/portrait.md). Font notices are in [font-licenses.txt](public/font-licenses.txt).

## Develop and test

Use Node 24 and npm. Start the development server with `npm ci` and `npm run dev`. For browser tests, leave the Docker app running or set `BASE_URL` to the app under test.

```sh
npm ci
npm test
npm run build
npx playwright install chromium webkit
npm run test:e2e
TEST_BROWSER=webkit npm run test:e2e
```

Set `BROWSER_CHANNEL=chrome` to use installed Chrome for the Chromium tests. The end-to-end suite uses local fixtures, desktop and phone viewport sizes, actual downloads and QR decoding. It never needs a Brandmark session.
