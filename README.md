# Sneaky Linkee

A daily word puzzle. Four clues each lead to a word, and those four words all describe one winning word.

A win scores 500 points, plus 100 for each remaining life and 50 for each unanswered clue (1,000 at most). A loss scores 0. The rules are in `public/logic.js`.

It is a static site with no build step or dependencies. Everything served is in `public/`.

- **Add puzzles:** append to the list in `public/puzzles.js`. One runs per day; after the last, the list starts over.
- **Run it locally:** `npm run dev`, then open http://localhost:4173
- **Test:** `npm test`
- **Publish:** push to `main`. Vercel updates https://sneakylinkee.com automatically.

Progress and stats are kept in each player's browser.

Visits are counted by Vercel Web Analytics (the `/_vercel/insights/script.js` tag, which only exists on the live site).
