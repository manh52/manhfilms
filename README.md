# Andy Manh portfolio (static site)

Plain HTML/CSS/JS, no build step. Open `index.html` or host the folder on GitHub Pages, Netlify or Cloudflare Pages.

## Edit content
- Videos: `js/videos.js` (one line per video; YouTube id or Google Drive file id, category, optional thumbnail).
- Contact links: `window.CONTACT` at the bottom of `js/videos.js`.
- Hero background reel: drop a short muted MP4 at `assets/hero.mp4`. Until then the hero crossfades wedding stills.

## Still needed (copied from the old Carrd site)
These files are referenced but not in the folder yet. They must be downloaded from
`https://manhfilms.carrd.co/<same path>` before the Carrd site is turned off:
- assets/images/image02.jpg (portrait)
- assets/videos/video01, 06, 15, 17, 18, 19, 20, 21, 22, 23, 33 `_thumbnail.jpg`

## Contact form
Opens the visitor's email app (mailto). For a real inbox form, connect Formspree or Netlify Forms later.
