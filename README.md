# DEEPLIT ME 2.0 — Spiritual Section integration

This package adds a sequential Shri Hanuman Chalisa reader to the existing ME 2.0 application. It does not replace the app or change its global theme tokens.

## Files

- `spiritual.js` — scripture catalogue, sequential progression and localStorage persistence.
- `spiritual.css` — namespaced styles.
- `integrate.py` — guarded integration helper for the known repository structure.

## Integration

1. Back up your repository or create a Git branch.
2. Copy `spiritual.js` and `spiritual.css` into the repository root.
3. Run `python integrate.py` from the repository root. The script verifies the expected source snippets before changing anything.
4. Review the resulting diff, then commit and push.
5. On GitHub Pages, wait for the deployment to finish. On Android Chrome, reopen the site and hard-refresh; if the old service-worker cache remains, clear this site's stored data/cache and reload.

## What the integration helper changes

- Adds `spiritual.css` and `spiritual.js` to `index.html`.
- Replaces only the existing `spiritual()` view function with a call to `window.renderSpiritualSection()`.
- Adds Spiritual to the existing mobile bottom navigation.
- Bumps the service-worker cache name and precaches the two new assets.

It does not touch unrelated views, scoring, habits, water tracking, or existing localStorage key `me20`.

## Progression rules

- Shri Ram gate starts yellow and locked. Tapping it changes it to orange.
- Only the current step can be opened.
- Opening the current step reveals its text and changes its active color to orange.
- The user must explicitly press “इस भाग को पूरा करें” to unlock the next step.
- Completed steps remain orange and can be reviewed.
- Reset requires a browser confirmation.
- Progress is saved under `me20-spiritual-v1`, independently of the app's existing `me20` state.

## Scripture structure

- 2 opening Doha steps.
- 20 Chaupai steps, each containing two consecutive Chaupais (1–2 through 39–40).
- 1 separate closing Doha step.

The catalogue is designed for future entries using the same `{id,title,language,steps}` structure. Add a Quran or Bible catalogue entry later; the progression engine can be reused.

## Offline/PWA note

The service worker precaches `spiritual.js` and `spiritual.css` and uses a new cache name so an older cache is replaced on activation. Existing app data is not cleared.
