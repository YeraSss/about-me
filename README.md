# About me — Yerassyl Saparbekov

A personal page built with **Claude Code** as the mini-task for an AI developer internship.

- **Stack:** Next.js (App Router), React, plain CSS. No UI libraries.
- **Languages:** Russian / English toggle. All text lives in `app/content.js`, so adding a language means adding one object.
- **Hosting:** Vercel.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Structure

```
app/
  content.js   # all page text, RU + EN
  page.js      # the page (client component with the language toggle)
  layout.js    # HTML shell and metadata
  globals.css  # styles, light and dark theme
```
