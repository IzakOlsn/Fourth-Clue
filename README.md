# Sneaky Linkee

A daily word puzzle. Four clues each lead to a word, and those four words all describe one winning word.

A win scores 500 points, plus 100 for each remaining life and 50 for each unanswered clue (1,000 at most). Time takes points off: one a second for the first 4 minutes, then one every 8 seconds. The clock runs only while the puzzle is on screen. A loss scores 0. The rules are in `public/logic.js`.

It is a static site with no build step or dependencies. Everything served is in `public/`.

- **Add puzzles:** append to the list in `public/puzzles.js`. One runs per day; after the last, the list starts over.
- **Run it locally:** `npm run dev`, then open http://localhost:4173
- **Test:** `npm test`
- **Publish:** push to `main`. Vercel updates https://sneakylinkee.com automatically.

Progress and stats are kept in each player's browser.

Visits are counted by Vercel Web Analytics (the `/_vercel/insights/script.js` tag, which only exists on the live site).

## Pages for search engines

- `/puzzles/2026-12-24` shows a finished puzzle's clues and answers. It can't be played, and nothing on the site links to it: only `/sitemap.xml` lists it. `server/past.js` makes both, so new pages appear by themselves once a day is over everywhere in the world.
- Today's and future puzzles return "Not found". When a puzzle comes round again, its answers are hidden while it is being played.
- `/daily-word-puzzle` is written for people searching for a daily word game.

## Scores and accounts (Supabase)

- `supabase/schema.sql` is the whole database: one table of finished games, its access rules, and two functions. Run it once in the Supabase SQL Editor. A database set up before December 25, 2026 needs `supabase/2-time-penalty.sql` as well.
- `public/cloud.js` is the only file that talks to Supabase. If it can't be reached, the game carries on without it.
- The publishable key in that file is meant to be public. Never put the secret key in this repository.
- Guests need **Allow anonymous sign-ins** and **Allow manual linking** switched on in Supabase. The Google button appears once the Google provider is on.
- `public/vendor/supabase.js` is supabase-js 2.121.0 (MIT), copied in so nothing loads from another site.
- If the scoring changes, change it in both `public/logic.js` and `supabase/schema.sql`.
