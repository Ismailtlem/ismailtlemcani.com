# Progress

Use this file to track state for long-running tasks.

## Session workflow

- Read this file at the start of each session.
- Update it before each session ends.
- Keep entries concise and include relevant file paths or commands when useful.
- Move completed work to **Done** and record anything preventing progress under **Blocked**.

## Done

- Revised the homepage per visual feedback: removed the white surround with a homepage-only
  full-page seasonal canvas, restored the exact original introduction/contact wording, removed
  “More about me” / “Say hello” CTAs and extra masthead/colophon copy, and retained the Moroccan house.
  Changes: `app/Main.tsx`, `css/home.css`, and homepage guidance in `AGENTS.md`.
  Lint, types, production build, formatting, and diff checks passed. Chrome verified exact wording,
  CTA removal, all eight palettes at 1440/768/390/320px without overflow, unchanged article backgrounds,
  persisted season/Auto, focus, reduced motion, and no browser/hydration errors. Screenshots reviewed;
  task-owned temporary browser files removed. Other browsers/screen readers not tested.

- Redesigned the homepage in `app/Main.tsx`, `components/home/`, and `css/home.css`
  with server-rendered recent writing, topic discovery, and an original Moroccan house SVG
  (replacing the initial writer’s-window direction at the user’s request). All four seasons
  have light/dark tokens, a persisted accessible selector, local-month Auto, and restrained
  animation with reduced-motion/offscreen/hidden-tab handling.
- Removed all 26 generated `feed.xml` files, RSS alternate metadata, and the RSS build scripts
  at the user’s explicit request. Builds no longer recreate feeds; feed routes return 404.
- Final Prettier, read-only Next lint, `tsc --noEmit`, production build, and diff checks passed.
  Chrome checks covered all eight palettes, 320/390/768px layouts, 12 automatic month mappings,
  manual persistence/cross-tab sync/blocked storage, keyboard focus, motion controls, search,
  article/tag/archive routes, and server-rendered content without JavaScript. No hydration errors.
  Parallel reviews completed; scoped CSS and enlarged article-arrow targets following review.
  Screenshot review completed; temporary captures/tooling/scripts/cache were removed as requested.
  Other browsers and screen-reader testing were not performed. No commit, push, or deployment.

- Removed decorative backticks around inline code through `tailwind.config.js`.
  Lint and production build passed; verified article rendering on desktop in light
  theme and mobile in dark theme, including computed pseudo-element styles.

- Extended `data/blog/notions-about-harness-engineering.mdx` with Darindex agency flow,
  test coverage limits, and linked harness engineering sources. Read-only site lint,
  Prettier check, `npm run build` including postbuild, `git diff --check`, and browser
  review passed. No application code changed; no commit or push was made.

- Removed the thumbnail image from default article headers in `layouts/PostLayout.tsx`,
  keeping `/blog` list icons and SEO images. Lint and production build passed; verified
  the article on desktop/mobile in light/dark themes and the `/blog` icon in the browser.
- Created persistent progress tracking for long-running tasks.
- Restyled the `/blog` and `/tags/*` tag sidebar with a minimalist, luxury-inspired
  navigation treatment in `layouts/ListLayoutWithTags.tsx`.
- Verified the sidebar change with `npm run lint` and `npx tsc --noEmit`.

## In progress

- Nothing currently in progress.

## Blocked

- No implementation blockers. A local verification server on port 3100 (PID 33707) was left
  untouched after process-stop permission was blocked; the user requested clarification, not
  approval to stop it. Final browser verification used port 3105 and stopped its own server.
