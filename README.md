# Sneaky Linkee

A daily word puzzle. Four clues each lead to a word, and those four words all describe one winning word.

A game starts at 1,000 points. Every second costs 1, and every life lost (a wrong guess or a hint) costs 50. The clock runs only while the puzzle is on screen. A loss scores 0. The rules are in `public/logic.js`.

It is a static site with no build step or dependencies. Everything served is in `public/`.

- **Add puzzles:** append to the list in `public/puzzles.js`. One runs per day; after the last, the list starts over.
- **Run it locally:** `npm run dev`, then open http://localhost:4173
- **Test:** `npm test`
- **Publish:** push to `main`. Vercel updates https://sneakylinkee.com automatically.

Progress and stats are kept in each player's browser.

Visits are counted by Vercel Web Analytics (the `/_vercel/insights/script.js` tag, which only exists on the live site).

## Sharing

- A shared result links to `/c/4-896` (896 points on puzzle 4) or `/c/4` (stumped by puzzle 4). `server/challenge.js` makes that page, and `server/card.js` draws its preview picture, `/card/896.png`.
- If the challenge is for today's puzzle, the friend's result says who won and offers to send their score back.
- In Vercel's Analytics, visits to pages starting with `/c/` are people who tapped a shared link.

## Inviting friends

- Shared links also carry the sender's random invite code (`?f=…`). Once the friend finishes a daily puzzle, win or lose, both players unlock one past puzzle of their choice. Each pair of players counts once.
- `supabase/4-invites.sql` holds the codes, pairs and unlocked puzzles, and does all the counting. Until it is run, the game shows nothing about past puzzles.
- Past games are kept apart in the browser (`S.past`), so they never affect stats, streaks or places.
- Every puzzle is still in the public `public/puzzles.js`, so this is a light lock. Move past puzzles out of it before charging for them.

## Pages for search engines

- `/puzzles/2026-12-24` shows a finished puzzle's clues and answers. It can't be played, and nothing on the site links to it: only `/sitemap.xml` lists it. `server/past.js` makes both, so new pages appear by themselves once a day is over everywhere in the world.
- Today's and future puzzles return "Not found". When a puzzle comes round again, its answers are hidden while it is being played.
- `/daily-word-puzzle` is written for people searching for a daily word game.

## Scores and accounts (Supabase)

- `supabase/schema.sql` is the core of the database: one table of finished games, its access rules, and two functions. Run it once in the Supabase SQL Editor. A database set up before December 25, 2026 needs `supabase/2-time-penalty.sql` and then `supabase/3-simple-scoring.sql` as well; one set up later that day needs only the second.
- `public/cloud.js` is the only file that talks to Supabase. If it can't be reached, the game carries on without it.
- The publishable key in that file is meant to be public. Never put the secret key in this repository.
- Guests need **Allow anonymous sign-ins** and **Allow manual linking** switched on in Supabase. The Google button appears once the Google provider is on.
- `public/vendor/supabase.js` is supabase-js 2.121.0 (MIT), copied in so nothing loads from another site.
- `supabase/5-groups.sql` adds groups: a name, an invite link (`/g/<code>`) and a leaderboard for today, this week and all time. Joining takes an account. The member who has been in a group the longest can remove people. `public/groups.js` runs the page at `/groups`.
- `public/ads.js` shows a full-screen Google ad after Play, at most once a day and never on a first visit or from a friend’s link. It is off. Once AdSense approves the site, `node scripts/ads-on.mjs` switches it on and updates the security settings and privacy page.
- If the scoring changes, change it in both `public/logic.js` and `supabase/schema.sql`.
