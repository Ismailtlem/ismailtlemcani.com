# Repository Guidelines

## About This Project

This is a personal Next.js blog based on the
[Tailwind Next.js Starter Blog](https://github.com/timlrx/tailwind-nextjs-starter-blog). It uses
TypeScript, Tailwind CSS, Contentlayer, and MDX.

## Project Structure

- `app/`: Next.js pages, routes, and site metadata.
- `components/`: reusable React components.
- `layouts/`: layouts for posts, lists, authors, and the resume.
- `data/blog/`: blog posts written as `.mdx` files.
- `data/`: site settings, navigation, authors, projects, and resume content.
- `public/static/images/`: images used by the site and blog posts.
- `css/`: global Tailwind and code-highlighting styles.

Post front matter `images` supplies list thumbnails and social/SEO metadata. The default
`layouts/PostLayout.tsx` does not display that image in the article header.

Inline code styling in `tailwind.config.js` hides Typography's decorative backticks;
keep Markdown backticks in post sources to preserve code formatting.

Name new blog files with lowercase kebab-case, for example
`data/blog/my-new-article.mdx`. Follow the front matter used by existing posts, including
`title`, `date`, `tags`, `draft`, `summary`, and `images`.

## Homepage Identity

The homepage is server-rendered in `app/Main.tsx`; its original Moroccan house illustration is
`components/home/MoroccanHouse.tsx`. Keep the seasonal paper/ink/scene tokens and responsive styles
in `css/home.css`, scoped to `.seasonal-home`. The full-page canvas shares those tokens through
`body:has(.seasonal-home)` so the header, footer, and gutters have no white surround; article pages
must retain their own backgrounds. The homepage introduction presents the author as a software developer
and AI engineer based in Paris, interested in practical AI integration. Do not add
“More about me” / “Say hello” CTAs. The house replaced the initial writer’s-window direction at the
user’s request.

`components/home/season.ts` shares the Northern Hemisphere local-month mapping and pre-paint
bootstrap. `SeasonControl.tsx` is the small client boundary for the accessible selector, local
preference, and visibility/reduced-motion handling. Preserve server-rendered article content and
stable SVG dimensions when changing the scene.

RSS feeds are intentionally disabled. Do not restore `feed.xml` generation or RSS alternate links;
search, sitemap, tags, and article metadata remain supported.

## Development Commands

- `npm install`: install dependencies.
- `npm run dev`: start the local site at `http://localhost:3000`.

## Coding Style

Follow the style of nearby files. Use TypeScript for React code, PascalCase for component files,
camelCase for variables and functions, and the existing `@/` import aliases where useful.

Formatting is handled by Prettier: two-space indentation, single quotes, semicolons, a
100-character line width, and trailing commas where supported. Keep Tailwind classes consistent
with existing components.

## Checks and Contributions

There is no automated test suite.
Use short, clear commit messages such as `add kubernetes article` or `fix post image`. Pull
requests should briefly explain the change and include screenshots when the UI changes.

## Progress Tracking

For long-running tasks:

1. Read `PROGRESS.md` at the start of every session.
2. Update its **Done**, **In progress**, and **Blocked** sections before ending the session.

## AGENTS.md Maintenance

After completing an implementation plan:

1. Review the changes made during the implementation.
2. Determine whether they introduce durable project knowledge that future agents should know.
3. If yes, update the relevant AGENTS.md file before considering the task complete.
