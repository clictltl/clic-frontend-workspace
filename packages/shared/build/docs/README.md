# App guides (teacher documentation)

Each app can ship guides for teachers and researchers: Markdown files in the app, turned into static
HTML pages at build time. The pages load without the app's JavaScript, can be linked from the site,
and can be printed or saved as PDF from the browser.

- **Generator:** `packages/shared/build/appDocs.ts` (Vite plugin) and `docsConfig.ts` (docs-only commands).
- **Look and layout, shared by all apps:** this folder — `layout.ts` (HTML skeleton), `page.css`,
  `page.js` (TOC on small screens, current section, print button) and `icons.ts` (Lucide SVGs).
- **Tests:** `packages/shared/build/__tests__/appDocs.test.ts`.

## Writing a guide

```
apps/<app>/docs/
  pt-BR/
    guide.md          full guide
    quick-guide.md    quick guide (optional)
    img/              screenshots for this language (the app UI shows text in the language)
  en/ …               translations, same file names
```

- File names in English. Only `guide.md` and `quick-guide.md` become pages; other `.md` files are ignored.
- Language folders are `ll` or `ll-RR`: language in lower case, region in upper case (`pt-BR`, `en`, `es-ES`).
  The `/guide` shortcut on the site only finds folders in this format; any other name stops the build.
- Each file starts with a metadata block. `title` is required (browser tab); `description` is used in
  link previews (WhatsApp, site).
  ```markdown
  ---
  title: Guia completo do Caramelo
  description: One sentence about the app.
  ---
  ```
- Images live in `img/` and are linked with relative paths: `![Alt text](img/block-move-forward.webp)`.
  Their size is written into the HTML; images inside tables are shown at half size (screenshots are taken
  zoomed in). Keep images few and light (warning above 300 KB): each one goes through PHP on its first
  visit in production. See [Images](#images).
- Only the first image of the text loads right away (`fetchpriority="high"`); the others have
  `loading="lazy"` and load as the reader scrolls. The print button loads all of them before opening
  the print dialog (up to 15 s); `beforeprint` also requests them for Ctrl+P.
- Raw HTML in Markdown is disabled: it shows up as text.
- External links open in a new tab; in print, their address is shown next to the text.

### Images

Always WebP (`.webp`): it is smaller than PNG and JPEG in both modes below, and every current browser
shows it. PNG, JPEG and GIF still work but the build warns. Convert with ImageMagick (`convert`) or
`cwebp`, then delete the original and update the link in the `.md`:

- **Screenshots** (a whole screen or a large area, with shadows and gradients): lossy, quality 85.
  Resize to 1200 px wide first if larger.
  ```sh
  convert home-screen.png -resize '1200x>' -quality 85 -define webp:method=6 home-screen.webp
  ```
- **Small crops with flat colors or text** (blocks, buttons, the grid, example programs): lossless, so
  edges and text stay sharp.
  ```sh
  convert block-repeat.png -define webp:lossless=true -define webp:method=6 block-repeat.webp
  ```

For the Caramelo guide this cut the images from 780 KB to 284 KB. Animated GIFs can become animated
WebP (`ffmpeg -i in.gif -loop 0 out.webp`).

### Section links are permanent

Every `##` and `###` gets an id from its text: `## A área de execução` → `#a-area-de-execucao`
(repeated titles get `-2`, `-3`…). These ids feed the table of contents and the link icon next to each
title, and they can be pasted on the site or in teaching materials. Do not rename the titles of a
published guide without telling the user, and do not change `slugify` in `appDocs.ts`: it would break
the links of every guide.

## App settings

In the app's `package.json`:

```json
"clicDocs": { "name": "Caramelo", "slug": "caramelo", "logo": "src/assets/logo_caramelo.svg" }
```

`name` appears in the header and footer, `slug` identifies the app, `logo` is copied next to the pages.
The browser tab icon is the app icon, `public/pwa-192x192.png` (the same as the editor); add an optional
`"icon": "<path>"` to `clicDocs` to use another file. The footer also shows the app `version` and the date of the last
commit of the `.md` (file modification date while there are uncommitted changes).

To add guides to an app: create `docs/`, add `clicDocs`, register `appDocs({ offline: isOffline })` in
`vite.config.ts`, add `docs/**` to the PWA `globIgnores`, create `vite.docs.config.ts` (see emoji-coder)
and the `docs:dev` / `docs:build` scripts.

## "Guide" button in the app

The editor passes `appGuideUrl(locale)` (from `@clic/shared`) to `AppHeader` as `guide-url`
(see `apps/emoji-coder/src/editor/App.vue`). The address is the `clic-core` shortcut in the app's
language (`<app_url>guide?lang=<locale>`); in `npm run dev` it is the local preview, and in the offline
build there is no guide, so the button is hidden.

- `AppHeader` opens guides from the same site in a tab named `clic-guide`, by script. Clicking again
  goes back to that tab without reloading it (it reloads only if the app language changed). External
  links (Novelo's Google Slides) still open in a new tab.
- When the page is in that tab and the editor that opened it is still open, `page.js` turns
  "Open <app>" into "Back to <app>": it closes the guide tab and focuses the editor. It never opens a
  second editor. Opened any other way (site link, pasted address), the button stays "Open <app>".
- The runtime (student view) has no guide button for now; a student guide may come later.

## Commands

- `npm run docs:dev -w apps/<app>` — only the guides, without the app; the root opens the first guide.
  Pages and the template are re-read on every reload. Check problems show in a box at the top of the page.
- `npm run docs:build -w apps/<app>` — rewrites only `dist/docs/`; the rest of `dist` is left as is.
- `npm run build -w apps/<app>` — the normal app build also writes `dist/docs/`.
  The offline build (single file) has no guides.

Output: `dist/docs/<locale>/guide.html`, `dist/docs/<locale>/img/` and `dist/docs/assets/`
(Rubik font, logos and tab icon).

## On the site

The `clic-core` plugin serves `dist/docs/` of each app plugin under `/app/<slug>/docs/`.

- **Links** (from the site, teaching materials or the app): use the shortcut `/app/<slug>/guide`
  (or `/app/<slug>/quick-guide`), optionally with `#section`. It redirects (302) to
  `/app/<slug>/docs/<locale>/guide.html`; the browser keeps the `#section`. Do not build the
  `docs/<locale>/...` path in the app.
- **Language:** `?lang=xx` if given, then the WordPress user's language (`en-US`, then `en`), then `pt-BR`.
- **Relative links only:** the page links to the editor (`../../editor`) and the site home
  (`../../../../`) relative to its own address, so it works on any domain or subfolder. Opening the
  files straight from the plugin URL (`wp-content/plugins/...`) is not supported.
- **Cache:** the `.html` is sent with `no-cache`; every other file in `docs/` is cached for a year
  (`immutable`). That is why the generator adds `?v=<content hash>` to every image, logo and the font
  (also the `url()` in the inlined CSS). Anything new that is not HTML (a CSS or JS file, a video)
  must be linked with `?v=` too, or a changed file stays old in browsers for up to a year.
- **File types served from `docs/`:** html, png, jpg/jpeg, gif, webp, svg, ico, woff2/woff/ttf, css, js,
  json, mp3/wav and wasm. Anything else (avif, mp4, webm, pdf…) returns 404: ask for it in `clic-core` first.
- **Search engines:** only the exact paths `docs/<locale>/guide.html` and `docs/<locale>/quick-guide.html`
  (no query string) are indexed; every other page gets `noindex`. A guide with another name needs a
  back-end change to be indexed.
- **Service worker:** keep `docs/**` in the PWA `globIgnores`, or opening the editor downloads every
  guide image. Visited guide pages still work offline through the navigation cache.

## Build checks

Errors stop `build` and `docs:build` (file and line in the message):
- language folder not in the `ll` / `ll-RR` format;
- image not found, or image outside the guide folder (absolute or external URL);
- link to a section (`#id`) or guide (`quick-guide.html#id`) that does not exist;
- missing `title`.

Warnings do not stop the build: image not used by any guide, image above 300 KB, image that is not
`.webp`, missing `description`.

## Publishing only the documentation

Text-only fixes can be published without an app release (no version bump, no tag). Guide changes that
go with app changes are published in the app release (see "Publicação" in `CLAUDE.md`).

1. **Changes:** a normal, reviewed commit (`docs(<app>): ...`).
2. **Build:** `npm run docs:build -w apps/<app>` from a clean repository (the "updated on" date comes
   from the commit of the `.md`).
3. **Local and production:** in the `clic-<app>` plugin, delete only the `dist/docs` folder and upload
   the new one.
4. **Plugin repository:** `git add -A dist/docs` and
   `git commit -m "docs: <App> guide (workspace <commit>)"`.
