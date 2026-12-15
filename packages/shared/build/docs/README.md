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
- Each file starts with a metadata block. `title` is required (browser tab); `description` is used in
  link previews (WhatsApp, site).
  ```markdown
  ---
  title: Guia completo do Caramelo
  description: One sentence about the app.
  ---
  ```
- Images live in `img/` and are linked with relative paths: `![Alt text](img/block-move-forward.png)`.
  PNG size is written into the HTML; images inside tables are shown at half size (screenshots are taken
  zoomed in). Keep images light (warning above 300 KB).
- Raw HTML in Markdown is disabled: it shows up as text.
- External links open in a new tab; in print, their address is shown next to the text.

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

`name` appears in the header and footer, `slug` builds the "Open <app>" link (`/app/<slug>/editor`),
`logo` is copied next to the pages. The footer also shows the app `version` and the date of the last
commit of the `.md` (file modification date while there are uncommitted changes).

To add guides to an app: create `docs/`, add `clicDocs`, register `appDocs({ offline: isOffline })` in
`vite.config.ts`, add `docs/**` to the PWA `globIgnores`, create `vite.docs.config.ts` (see emoji-coder)
and the `docs:dev` / `docs:build` scripts.

## Commands

- `npm run docs:dev -w apps/<app>` — only the guides, without the app; the root opens the first guide.
  Pages and the template are re-read on every reload. Check problems show in a box at the top of the page.
- `npm run docs:build -w apps/<app>` — rewrites only `dist/docs/`; the rest of `dist` is left as is.
- `npm run build -w apps/<app>` — the normal app build also writes `dist/docs/`.
  The offline build (single file) has no guides.

Output: `dist/docs/<locale>/guide.html`, `dist/docs/<locale>/img/` and `dist/docs/assets/`
(Rubik font and logos).

## Build checks

Errors stop `build` and `docs:build` (file and line in the message):
- image not found, or image outside the guide folder (absolute or external URL);
- link to a section (`#id`) or guide (`quick-guide.html#id`) that does not exist;
- missing `title`.

Warnings do not stop the build: image not used by any guide, image above 300 KB, missing `description`.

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
