# ASCEND 3.5 — Editorial Redesign

ASCEND 3.5 is a major visual redesign of the existing local-first ASCEND application. It keeps the working routines, wellness notes, wardrobe, collection, goals, themes, personalization, guide library, saved guides, progress tracking and JSON backup flow while introducing a completely different editorial/lifestyle presentation.

## Run it

This is a static browser application with no build step and no backend.

1. Extract the ZIP archive.
2. Open `index.html` in a modern browser, or publish the folder to a static host such as GitHub Pages.
3. The existing first-run setup tutorial still appears for a new profile. Existing users keep their saved settings and progress.

## What changed in 3.5

- **New visual identity:** the old dashboard/left-sidebar presentation is replaced by a horizontal editorial masthead, a large photographic home hero, more varied page compositions and an image-led guide library.
- **More photography:** category pages, featured guides, the home page and tutorial headers use relevant editorial photographs. Images are loaded lazily where appropriate and have gradient/fallback treatments if an image fails.
- **Animation system:** section reveals, image zooms, hero drift, hover transitions and progress transitions add motion without making every element move. Reduced-motion preferences are respected.
- **New navigation:** compact desktop top navigation plus a mobile bottom bar and grouped Explore menu keep the existing application pages accessible.
- **New learning reader:** guide details use a large image header, chapter navigation, reading-focused content width, step checklists, routines, FAQs, troubleshooting and related guides.
- **Preserved functionality:** the existing local profile, tasks, goals, routines, grooming notes, wardrobe, saved products, progress, guide completion, guide bookmarks, onboarding, theme preferences and backup import/export remain available.
- **No fake AI feature:** photo analysis remains a future architecture item. There is no scanner or image upload feature in this version.

## Files

- `index.html` — application shell and script/style loading.
- `styles.css` — original ASCEND visual styles, retained as the functional foundation.
- `app.js` — original application behavior and local data model.
- `guide-catalog.js` — guide content.
- `v3.js` — V3.3 personalization and onboarding logic.
- `v3.css` — V3.3 styles retained for compatibility.
- `v34.js` / `v34.css` — V3.4 guide structure and settings functions retained as the logic foundation.
- `v35.js` — V3.5 editorial page renderers, image map, navigation, interactions and motion behavior.
- `v35.css` — V3.5 visual system, responsive layouts and animation styles.
- `docs/` — change notes, photo-analysis architecture and testing checklist.

## Data and privacy

- Existing app data remains in `localStorage` under `ascend-progress-v1`.
- V3.5 does not intentionally reset or replace existing saved data.
- Personalization, selected interests, Main Focus, tutorial progress, saved guides, routines and profile preferences remain local to the browser.
- No account, analytics, AI model, photo upload, image storage or backend is included.
- Export a JSON backup in Settings before clearing browser data or switching browsers.

## Images and connectivity

Editorial images load from the Unsplash image CDN using image URLs already used by the project plus additional relevant Unsplash image URLs. The core app and its local data functions do not depend on image availability; if an image fails, the layout keeps a color/gradient fallback. An internet connection is needed to load remote photographs and web fonts.

## Health and wellbeing content

Guides provide general educational information, not diagnoses or personalized medical advice. They avoid appearance scoring, body comparisons, extreme exercise targets, restrictive eating advice and guaranteed outcomes. For persistent, painful or concerning symptoms, ask a trusted adult and a qualified healthcare professional.

## Compatibility

The project remains a static vanilla-JavaScript application. No package manager, bundler, server or backend is required for local testing.
