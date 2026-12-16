# Codex brief 2: two bug fixes and a light/dark theme toggle

Same guardrails as `design/codex-brief.md` (read it again, and `AGENTS.md`): work only in this repo and branch, **never commit or change git state**, no new dependencies, no animation libraries, do not edit `AGENTS.md`, `.github/` or `design/`, no deploy. Finish with `npm run format:astro`, `npm run check` and `npm run build`, and report results honestly.

## Bug 1: pixel avatar is cropped and stretched (About card)
`src/pages/index.astro`, the `.bento-card.me` image (`/images/pixel-character.png`, real size **1247x1261**) renders as a huge stretched head. Cause: the `<img>` carries `width="1024" height="1024"` attributes, which act as presentational hints, while CSS sets only `width: 74%`, so the height stays 1024px and the card clips it. Fix:
- Use the true dimensions in the attributes (1247 and 1261).
- Add `height: auto` (and `max-width: 100%`) in the CSS for that image so the whole avatar shows at its natural aspect ratio, centred in the upper part of the card with the name and role text below it and not overlapping the face. Keep `image-rendering: pixelated`.
- Check every other `<img>` that has width/height attributes and a percentage or `auto` CSS width (hero phones, card screenshots, case reels, walk figures, logo, avatars in the chat) for the same distortion bug and fix it the same way. Do not change `object-fit` thumbnails that are meant to crop.

## Bug 2: stack chips ("pills") are stretched tall (case studies, and About "Stack")
The `.stack-chips span` / `.chips span` pills become tall blobs because the flex container stretches its rows (it sits in a grid cell, e.g. `.built-grid`, and has `flex-wrap: wrap` with default `align-content: stretch`). Fix on both `.chips` and `.stack-chips`: `align-content: flex-start; align-items: flex-start;` and make the grid cell `align-self: start`. Pills must be compact (about 40px tall) in the Galen and Tripmor "How it's built" sections and in the About card.

## Feature: light / dark theme toggle
Light stays the default and must look exactly as it does now. Add a dark theme and a toggle.

- **Toggle UI:** a round 44px icon button in the header (right of the nav pill; on mobile it stays visible next to the logo) showing a sun or moon SVG, `type="button"`, accessible name "Switch to dark theme" / "Switch to light theme" that updates, `aria-pressed` reflecting dark. Keyboard and touch operable, visible focus ring. Also keep the toggle reachable on the project pages when visited directly (header is shown there). Inside the expanded project panel, the header is hidden, which is fine.
- **Mechanism:** `data-theme="dark"` on `<html>`. Default is light regardless of the system setting (do not auto-follow `prefers-color-scheme`). Persist the choice in `localStorage` (guard for failure). Add a tiny inline `<script is:inline>` in the `<head>` of `src/layouts/Layout.astro` that applies the saved theme before first paint so there is no flash. Update `<meta name="theme-color">` and set `color-scheme` (`light` / `dark`) so native form controls and scrollbars match.
- **Tokens (dark, warm charcoal, not blue/purple):**
  - `--bg #0f0e0c`, `--card #1b1915`, `--ink #f1ece1`, `--muted #a39c8e`, `--line rgba(241,236,225,.12)`, `--accent #ff7a4d`, deeper shadows (rgba(0,0,0,.5)).
  - Nav pill / glass surfaces: `rgba(27,25,21,.7)`; chips and small fills that use `--bg` or `rgba(255,255,255,…)` in light must become tokens that flip properly (no white blobs on dark).
  - Home project cards, dark variants of `--bgc / --ic / --ac`: Hubtel `#2a1114 / #ffe9eb / #ff4a5a`; Sika `#2a2210 / #fbefc9 / #e8b84a`; Galen Pulse `#0d2623 / #d9f5f0 / #2dd4bf`; Tripmor `#2a2118 / #f1e6d3 / #e08b73`.
  - Project page and panel themes (`--pb / --pi / --pa`) use the same four dark sets. The status card (inverted block) stays high contrast: in dark it should use `--pi` as background with `--pb` text just like light.
  - About bento "me" card: light `#dff3ea`, dark `#16322a`. The `.pcard` translucent cards flip to `rgba(255,255,255,.06)` in dark. Chat: incoming bubble `#2a2823`, outgoing bubble keeps the blue gradient; chat container uses `--card`.
  - Phone frames in the hero and reels stay black bezels. Design-preview images and screenshots are unchanged.
  - The hero toast, cursor dot (`--ink` background, so it inverts), spotlight glow and gradient headline stay readable; the headline gradient colours may be lightened a bit in dark for contrast.
- Search the stylesheet and components for hard-coded light-only colours (`#fff`, `#ffffff`, `rgba(255,255,255,…)`, `#f5f2ea`, `#dff3ea`, `#ecebe6`, etc.) and convert them to tokens so nothing looks wrong in dark. All text must keep WCAG AA contrast (4.5:1 body, 3:1 large) in both themes.
- Calm mode: theme change should be instant there (no transition); otherwise a short 0.3s colour transition on background and text is fine.

## Definition of done
- Avatar fully visible and undistorted; pills compact; no other distorted images.
- Toggle works on `/`, `/work/*/`, 404, persists across reloads and navigation, no flash of the wrong theme.
- Light theme visually unchanged. Dark theme consistent on home, each project page and the expanded panel.
- `npm run format:astro`, `npm run check` (0 errors) and `npm run build` pass.
- Report files changed and anything you could not do.
