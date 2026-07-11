# Global Connect AI4All — React version

This is the React (Vite) conversion of the original single-file HTML/CSS/JS site.

## Structure

- `src/main.jsx` — React entry point
- `src/App.jsx` — top-level app, page routing, auth gate
- `src/pages/` — one component per page (Login, Home, Courses, Videos, Simulations, Games, Code Lab, Dashboard, About)
- `src/components/` — reusable pieces (Header, NeuralNetLab, PromptBuilder, PixelVision)
- `src/data/sessions.js` — all session/course/game/template data
- `src/styles.css` — original stylesheet, unchanged
- `public/images/` — the 10 course thumbnail images (extracted from the old base64 blobs into real PNG files)
- `public/games/` — the 10 embedded mini-games/quizzes (extracted from base64 into real standalone HTML files, loaded via `<iframe>` exactly like before)

## Why games/quizzes are still iframes

The mini-games (Prompt Detective, Train the Robot, HTML Debugger, quizzes, etc.) were already self-contained
HTML/CSS/JS documents in the original site, sandboxed in iframes with `postMessage` height syncing. That
architecture is kept as-is — it's the correct pattern for embedding fully independent widgets, and rewriting
each one as deeply nested React internals would add risk without benefit. Everything else (login, navigation,
courses, videos, the Neural Network Lab, Prompt Builder, Pixel Vision, Code Lab, Dashboard) is real React with
hooks and state, ported 1:1 from the original vanilla JS logic.

## Setup

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
```

## Notes

- Student profile and progress are still stored in `localStorage` under the same keys as before, so no data model changed.
- School sign-up passwords live in `src/data/sessions.js` (`schoolPasswords`) — same caveat as before: this is a client-side gate, not real security, since there's no backend.
