# Iran Protest Victims Documentation Project

## Project Overview
A static HTML/CSS/JS website that documents individuals killed and injured during protests in Iran (January 2026). The goal is to preserve memory, honour lives, and create a permanent accountability record.

**No build step. No dependencies. Open `index.html` directly in a browser.**

## File Structure
```
index.html          — Single-page app shell (do not restructure)
css/style.css       — All styles
js/main.js          — Application logic (filtering, rendering, i18n, modal)
data/victims.js     — THE database — add/edit victim records here
images/             — Victim photos (optional); filenames referenced in data
```

## Data Schema (`data/victims.js`)
Each victim entry in `VICTIMS_DATA.victims[]` follows this shape:

```js
{
  id:              "firstname-lastname",     // REQUIRED — unique slug, no spaces
  name:            "Full Name",             // REQUIRED — English name
  nameFA:          "نام کامل",              // Farsi name (show in RTL mode)
  age:             28,                      // integer or null
  gender:          "male",                  // "male", "female", or null
  city:            "Tehran",               // English
  cityFA:          "تهران",                // Farsi
  province:        "Tehran",
  date:            "2026-01-14",           // REQUIRED — YYYY-MM-DD
  year:            2026,                   // REQUIRED — integer
  status:          "killed",               // REQUIRED — "killed" | "injured"
  causeOfDeath:    "...",                  // English
  causeOfDeathFA:  "...",                  // Farsi
  description:     "...",                  // English biography / context
  descriptionFA:   "...",                  // Farsi biography / context
  photo:           null,                   // "images/filename.jpg" or null
  sources: [
    { title: "Source Name", url: "https://..." },
  ],
}
```

After adding or editing entries, update `meta.lastUpdated` to today's date.

## Key Conventions
- **XSS safety:** All user-facing strings are passed through `esc()` in `js/main.js` before rendering — preserve this.
- **Bilingual:** Every user-visible label has an `en` and `fa` key in the `T` object in `js/main.js`. Add both when introducing new labels.
- **IDs are URL-anchors** — changing an existing `id` will break any shared deep-links.
- **No frameworks, no bundler** — keep it vanilla JS/HTML/CSS.
- **Images** go in `images/`; reference as `"images/filename.jpg"` in the `photo` field.

## Common Tasks

### Add a new victim entry
Edit `data/victims.js`, copy the template block, fill in fields, add at least one `sources` entry with a real URL, update `meta.lastUpdated`.

### Add a new UI label (bilingual)
1. Add the key/value to both `T.en` and `T.fa` in `js/main.js`.
2. In HTML, use `data-i18n="yourKey"` on the element.

### Add a new filter
1. Add a `<select>` in the search section of `index.html`.
2. Wire it up in the `applyFilters()` function in `js/main.js`.

## Constraints
- Do not introduce npm, a bundler, or a framework.
- Do not add inline `onclick` attributes — wire events in JS.
- All victim data must come from verified sources; do not invent or speculate.
- Keep the project deployable as a plain static site (GitHub Pages, Netlify, etc.).
