# Workflow observations

The [public REA skill](https://github.com/morluto/rea/blob/56aea0047f7be0c13ec16419cfd1a9aa697bcfaa/.agents/skills/reverse-engineer-anything/SKILL.md) version 64 guided this investigation. The public CLI `rea-agents@7.2.0` ran `capture-browser-scenario` in isolated Chromium profiles. REA performed the navigation and declared actions. The linked [scenario input](public-scenario.json) shows the fictional brief and actions behind the results observation. Replaying it sends a new brief to the live service. Building and testing Brandpress never runs it.

## Direct observations

These are parent Evidence IDs for complete, bounded public scenarios. They identify local evidence records. All ten reported termination of their owned browser process. Page text and DOM were captured without enabling network header or body collection. An early broad locator matched multiple elements, and some early generic waits timed out. The entries below use focused waits or specific actions. The raw page captures are excluded from the repository.

| Surface | Observed in this run | REA Evidence ID |
| --- | --- | --- |
| [Landing page](https://brandmark.io/) | Main action leads to a separate generator. Pricing, support and a kit demo are linked. | `ev_e05b4a3e6653d5e9721b384f913d36815f458c11dc7b8f0eee346da23aa19257` |
| [Pricing](https://brandmark.io/pricing/) | Three packages show one-time prices. The local page is descriptive only. | `ev_ba860e054b06d9361bb1a21191367301c95b754a5ff37e42e6bfba01183cc9fb` |
| [Utilities](https://brandmark.io/tools/) | Color, ranking, multi-size and font utilities are linked. Their internal logic was not inspected. | `ev_90284034755a7b80f99043a88af009b0c9a335b377b5da0462fb501250a75349` |
| [Wizard](https://chat.brandmark.io/generate) | The initial panel exposes a brand name and optional slogan. | `ev_a4c044994162383b24c005a8bdca6ac5f1085072e6be703b792b471f0fbb7365` |
| [Input fields](https://chat.brandmark.io/generate) | The DOM retains the sample name, slogan and keywords. Multiple panels coexist in the DOM, so field presence alone cannot prove the active step. | `ev_d3c86232affc8a8bc3922407b6dd1d83d73967dd1678929860ecdd8e0c02ba0a` |
| [Creation](https://chat.brandmark.io/generate) | Explicit Next clicks, a palette choice and submission reach carousel and grid controls plus edit, variants, save and purchase actions. | `ev_b00493771494b7ee30b41ca966679efacefe18cb713863e3488f9583fa725d8d` |
| [Demo kit](https://chat.brandmark.io/brandkit/demo) | The demo links a shared brand to multiple asset categories. | `ev_333c2a365805412e947be6d0ca5dd01d5aacbbcfc470752de3a6d4ddf452b5bb` |
| [Editor](https://chat.brandmark.io/design) | Quick editing groups include title, slogan, icon, layout and background. | `ev_a71a97e96e5b8fb85edc215494b0e518e2d86411c5e69a0d74ab48e9f27c6a32` |
| [Templates](https://chat.brandmark.io/templates) | Search, categories and a template action are visible. | `ev_277e080dcb66fe1b4cd9b00e43fe45d21865904afd8e73898bc56ed383f4fd32` |
| [Icon designer](https://chat.brandmark.io/create-icon) | An anonymous visit shows sign-in options. | `ev_f1fa7b79b443f536b0db1244dab26cc4ad71ba6088079d4f8f3822c2dee220d9` |

## Additional visual observations

Separate browser views established the desktop composition and the color, icon and font variant tabs. A read-only review of the signed-in user interface showed kit settings for the shared identity, four logo color variants, web and print exports, categorized templates and tools for QR codes, motion and other assets. The icon designer had a prompt and automatic options. These observations came from the visible interface, outside the REA evidence records. No signed-in capture, customer design, account identifier or authenticated URL is included here.

## Reconstruction boundary

- **Observed and implemented** — the brief, palette choices, browsing, variants, quick editing and kit navigation. The included screenshots show the local application with fictional input.
- **Partial** — asset templates, icon generation, layout controls, utilities and downloads use original implementations with a smaller selection. The kit shares the active design across tools. Each saved logo is a browser-local snapshot.
- **Unknown** — server generation, ranking, model weights and prompts, production storage and billing internals. No inference about those mechanisms follows from the observed UI. The local generator is procedural. Authentication, transactions, hosting and designer conversations are outside this build.
