# The Little Lost Post — a 404 page

A letter arrived at the wrong address. This is its little post office.

**The Little Lost Post** is a single-page 404 experience built for the
haX.baby 404 Hackathon (theme: *Cute — "The Little Lost Post"*). The page a
visitor lands on treats their missing URL as a mis-delivered letter: the
address they asked for is printed on the envelope, the office makes its best
guess at where the letter was really going, and the counter staff — a ticket
dispenser, a service bell, and a set of labelled shelves — help them on their
way home.

The whole experience is **one self-contained `404.html`** (all CSS, JS and
SVG inline, zero external requests, no frameworks, no webfonts), plus a
small service worker for the offline side quest. Open the file and it works.

## How the real 404 works

On GitHub Pages (and on Cloudflare Pages / Netlify the same way), a file
named `404.html` at the root of the publishing source is served
automatically as the response body for **any path that does not exist**,
with a real **HTTP 404 status** — no redirect, no SPA fallback trick.

- This repo ships **no `index.html`**, so even the site root falls through
  to the lost post office, and an empty **`.nojekyll`** stops Jekyll from
  rendering this README as a 200 home page.
- The URL you submit is a deliberately non-existent path on the site, e.g.
  `https://<host>/<repo>/the-page-you-were-looking-for` — check it with
  `curl -sI` and you will see `404`, with this page as the body.
- Never submit `/404.html` itself: requested directly it exists, so it
  answers `200`.
- Because the same file is served at *any* missing depth (`/x`, `/x/y/z`),
  it references **no relative assets at all** — everything is inline.

## What's inside

- **The letter** — the requested path is echoed on the envelope; lift the
  flap to read it. The office's best guess ("this letter was probably meant
  for…") is computed from the path by keyword matching.
- **The counter** — *Take a Ticket* prints a claim ticket with the lost
  address on it; *Ring the Bell* summons the clerk, who gives the single
  most helpful next step. **Claim Your Way Home** triggers the signature
  moment: the letter is stamped **"FOUND — RETURN TO SENDER"** and the way
  home appears.
- **Search the Shelves** — keyword search over the site's real destinations
  (home, about, contact, blog, pricing, login, help), plus a lost-property
  shelf of props (an umbrella, a left shoe, a missing semicolon…), each with
  its own tag.
- **Three windows** — always-visible way-home links: Home, Help & answers,
  Write to us.
- **The control bar** — language (EN / हिंदी), sound, the counter lamp
  (Day shift / Night shift), Official mode (strips every joke into a plain,
  maximally helpful 404), and Print This Form.

## Side quests — how to test each one

1. **Offline mode** — load any missing URL once while online (the service
   worker installs and caches the page via its own `404.html` URL), then go
   offline (DevTools → Network → Offline) and reload, or open a *different*
   missing path: the post office still opens. Honest limit: a first-ever
   visit made while already offline cannot work — nothing is cached yet.
2. **Konami code** — on the page (not while typing in the search box), press
   **↑ ↑ ↓ ↓ ← → ← → B A**. The staff-only back drawer opens. There is a
   pencil note on the page that hints at it.
3. **Multi-language** — the **हिंदी** button in the control bar re-labels
   the entire page (headings, buttons, placeholder, clerk, tickets, dynamic
   messages) and switches `<html lang>` to `hi`. Press again for English.
4. **Sound** — off by default. Turn **Sound: ON** in the control bar, then
   ring the bell (a two-tone ding) or claim your way home (a stamp thud).
   All sounds are WebAudio oscillators — there are no audio files.

## Accessibility & performance

- Semantic landmarks, a skip link straight to the way home, real
  `<button>`/`<a>`/`<input>` controls, visible stamp-red focus outlines,
  and an `aria-live` region that announces tickets, stamps, language
  changes and the secret drawer.
- Body-text contrast ≥ 4.5:1; `prefers-reduced-motion` disables the
  stamp-drop, print-out and shake animations; the page works at 200% zoom.
- One document request plus `sw.js`; total page weight well under 100 KB;
  animations use `transform`/`opacity` only.

## Run it locally

Any static server works, or just open `404.html` in a browser:

```bash
python3 -m http.server 8000
# then visit a made-up path, e.g. http://localhost:8000/nope
```

Note: the *real-404 behaviour* (status + this page for missing paths) is a
property of the host — a plain local server will show its own default 404.
GitHub Pages is the reference host.

## Build window

Created inside the event window for the haX.baby 404 Hackathon — built
29–30 November 2026, after the 17:17 IST kickoff on 29 November 2026.

## AI use

**AI use.** This entry was built with AI assistance. I (M S Abhishek)
directed the concept, structure and decisions; an AI assistant (Muse)
helped write the code and draft the copy, which I reviewed and tested.
Everything in this repository was created inside the event window (after
the 29 November 2026, 17:17 IST kickoff). No part of any other project was
copied into it. The page runs entirely on hand-written HTML, CSS and
JavaScript with no frameworks and no external assets.

## Licence

MIT — see [LICENSE](LICENSE). © 2026 M S Abhishek.
