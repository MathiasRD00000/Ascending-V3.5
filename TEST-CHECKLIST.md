# ASCEND 3.5 — Test checklist

## Launch and migration
- [ ] Open `index.html` directly in a modern browser.
- [ ] Confirm the app loads with no script errors.
- [ ] Load a browser profile containing V3.3/V3.4 local data and confirm saved routines, tasks, goals, collection items and preferences remain.
- [ ] Complete first-run onboarding in a fresh browser profile.

## Visual experience
- [ ] Confirm the horizontal masthead and editorial home hero render.
- [ ] Confirm home page image sections and category cards render.
- [ ] Confirm guide library image cards render and fall back gracefully if a remote image fails.
- [ ] Confirm light/dark and all color palette settings remain readable.
- [ ] Confirm the desktop layout uses width without making guide paragraphs too wide.

## Navigation
- [ ] Test Home, Guides, My Focus, Routines and Wellbeing in the desktop masthead.
- [ ] Open Explore and verify every legacy page is reachable.
- [ ] On mobile, test Home, Guides, Focus, Routines and More.
- [ ] Navigate to a guide and back to the library.

## Guides
- [ ] Search by title, category and keyword.
- [ ] Filter by category and status.
- [ ] Sort guides A–Z, by progress and not-started-first.
- [ ] Open a guide, navigate chapters and return to the top.
- [ ] Save and unsave a guide.
- [ ] Check and uncheck practical steps; reload and confirm progress persists.
- [ ] Reset guide progress.
- [ ] Open a related guide.

## Existing features
- [ ] Add, edit and complete routine tasks.
- [ ] Add and update goals.
- [ ] Save skincare notes, grooming notes and style notes.
- [ ] Add/remove collection products and outfits.
- [ ] Save wellness notes.
- [ ] Export a JSON backup and import it again.
- [ ] Change appearance theme and reduced-motion setting.

## Responsive and accessibility
- [ ] Test desktop at 1440px and 1024px widths.
- [ ] Test mobile at 390px and 360px widths.
- [ ] Confirm no horizontal overflow.
- [ ] Confirm buttons remain tappable and text readable.
- [ ] Enable reduced motion and confirm decorative animations stop.
- [ ] Use keyboard navigation to reach the main nav, search, guide steps and modal controls.

Note: syntax checks and static package checks are run before delivery. Complete real-browser interaction testing on the target device after extracting the ZIP.
