# Jayavarshini-tracker

A cozy 2027 planner. It is a static, installable web app, so there is no build
step.

## Deploy

Import this repository in Vercel with Framework Preset "Other" and leave the
build settings empty. Every push to `main` then updates the site.

Keep the same web address: entries are saved in the phone's browser for that
address only.

## Changing the page

Edit `index.html`. If you use Tailwind classes that are not on the page yet,
rebuild the styles:

    npx tailwindcss@3.4.17 -c tailwind.config.js -o styles.css --minify
