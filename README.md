# danhtran2mind.github.io

A personal portfolio and GitHub Pages site built with [Astro](https://astro.build). The layouts are based on the seven Figma templates in `figma_template/` — About, Blog, CV, Resume, Projects, Certificates, and Certifications — restyled after the Free Portfolio landing template in `figma_template/others/`.

Content is real: Tran Pham Cong Danh (DanhTran2Mind), AI engineer, M.D. and M.Eng., with 20 repositories and 61 certificates imported from the al-folio site in `data/danhtran2mind.github.io/`.

## Visual system

The style is near-black violet gradients, oversized centered display type, thin hairline rules, small uppercase labels, and image-led cards. Corners stay close to square (`2px`–`6px`), not pill-shaped.

| Role | Light | Dark |
| --- | --- | --- |
| Background | `#FAF9FC` | `#181024` |
| Surface / Cards | `#FFFFFF` | `#241734` |
| Primary Accent | `#6D28D9` | `#BB86FC` |
| Secondary Accent | `#DDD6FE` | `#3B2A4F` |
| Primary Text | `#2E1065` | `#F3F0F7` |
| Secondary Text | `#6B5B85` | `#A396B6` |
| Borders / Dividers | `#EDE9FE` | `#352647` |

Typography is **Syne** for headings and **Rubik** for body copy, loaded from Google Fonts in `src/layouts/Layout.astro`.

The same system lives in Figma: [Dan Tran Portfolio — Design System](https://www.figma.com/design/mlOVrrBJkLuXVxZ3iPkxY4) has a `Palette` variable collection, the Syne/Rubik text styles, a style guide frame (`01 · Style Guide`), and a dark home page frame (`02 · Home`).

All tokens live in `src/styles/global.css`. The theme follows the visitor's system preference on first visit, can be toggled in the header, and is remembered in `localStorage`. Append `?theme=dark` or `?theme=light` to any URL to force a theme.

## Search

The header has a site search palette. Open it with the search button, `Ctrl K` (`⌘ K` on macOS), or `/`, then filter pages, writing, projects, credentials, and links by keyword. Use the arrow keys to move, `Enter` to open a result, and `Esc` to close. The index is defined in `src/data/search.ts` and the interface lives in `src/components/SearchDialog.astro`.

## Pages

| Route | Page |
| --- | --- |
| `/` | Landing page (hero, about preview, featured projects, recent notes) |
| `/about` | About |
| `/blog` | Blog index |
| `/blog/[slug]` | Article layout |
| `/cv` | Curriculum vitae |
| `/resume` | Resume |
| `/projects` | Projects |
| `/certificates` | Certificates |
| `/certifications` | Certifications |
| `/documentations` | Documentation index |
| `/podcasts` | Podcast archive |
| `/videos` | Video and audio archive |

## Commands

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # preview the production build
```

## Editing content

Every route's copy lives in a Markdown/MDX content entry. Structured data stays in YAML, so the layouts only handle markup and behavior.

### Pages — `src/content/pages/`

Each file uses YAML frontmatter for structured data and a Markdown body for prose. Paragraphs can use normal Markdown (emphasis, links, lists) without touching the page template.

- `home.md` — landing page copy (hero, stats, about preview, work/notes sections, principles). The Markdown body is the long “about” paragraph.
- `about.md` — page title, currently panel, principles, and the Markdown body holds the intro paragraphs.
- `cv.md` — CV title, side panel, and section data in frontmatter; the Markdown body holds the Profile paragraphs.
- `resume.md` — toolbar and resume sections in frontmatter; the Markdown body holds the “Certificates & training” summary.
- `notfound.md` — 404 copy and quick links.
- `blog.md` — blog index title, lede, labels, rail copy, and article labels.
- `projects.md` — projects page title, lede, section note, and closing call-to-action.
- `certificates.md` — certificates page title, lede, section note, labels, and learning band.
- `certifications.md` — certifications page title, lede, section note, labels, and closing band.
- `documentations.md` — docs index copy plus the section list, documents, quick specs, resources table, and user-guide variants.
- `podcasts.md` — podcast page copy, bar labels, and empty-state steps.
- `videos.md` — video page copy, filter labels, and empty-state copy.

The `pages` collection is declared in `src/content.config.ts` and read with `getEntry()` / `render()` from `astro:content`. Astro scoped styles use `:global()` for elements that come from the Markdown body.

### Page shell — `src/layouts/PageLayout.astro`

Pages inherit one shell instead of repeating `<Layout>`, `<PageHero>`, and the section/container wrappers:

- `PageLayout` wraps `Layout`, renders the shared `PageHero` from `title`/`heroTitle`, `lede`, `eyebrow`, `note`, and `facts`, and exposes a `hero-actions` slot. Pass `hero={false}` when a page draws its own hero (home, resume, 404, article).
- `PageSection` renders `<section><div class="container">` with an optional `eyebrow`/`note` section head. It accepts `id`, `ariaLabel`, `sectionClass`, `containerClass`, and `headClass`.

```astro
---
import PageLayout from '../layouts/PageLayout.astro';
import PageSection from '../components/PageSection.astro';
import { site } from '../data/site';
import { getEntry } from 'astro:content';

const { title, lede, eyebrow, section } = (await getEntry('pages', 'projects'))!.data as any;
---

<PageLayout
  title={`Projects — ${site.name}`}
  path="/projects"
  heroTitle={title}
  lede={lede}
  eyebrow={eyebrow}
>
  <PageSection eyebrow={section.eyebrow} note={section.note}>
    <!-- page-specific markup only -->
  </PageSection>
</PageLayout>
```

Because the `<section>` and container `<div>` now live inside `PageSection`, page styles that target those classes use `:global(...)` (for example `:global(.about-grid)`).

### Articles — `src/content/blog/`

One MDX file per post. Frontmatter holds `category`, `title`, `read`, `date`, `excerpt`, and `order`; add `theme: command-line` for the deep-dive reading style. The body is normal Markdown, with the existing formula, table, chart, note, and media components imported from `src/components/blog/` and `src/components/media/` when a post needs them. MDX support comes from `@astrojs/mdx` in `astro.config.mjs`.

Code samples are plain fenced blocks. Add `filename` and/or `caption` after the language to get the themed filename bar and caption; line numbers are on by default, and `numbers=false` turns them off:

````mdx
---
category: Programming
title: One record, three formats
read: 5 min read
date: December 2026
excerpt: The same reading-list entry written as JSON, YAML, and SQL.
order: 1
---

Intro paragraph.

## The record

```json filename="reading.json" caption="Braces, commas, and quoted keys."
{
  "id": 8,
  "title": "The Pragmatic Programmer"
}
```
````

`src/lib/rehype-code-block.mjs` turns those fences into the same figure markup the old `CodeBlock` component produced, and `src/lib/highlight.mjs` is the shared build-time highlighter.

### Shared data — `src/config/`

Lists and values that drive many pages still live in YAML:

- `site.yaml` — name, alias, domain, email, navigation, social links, and footer labels (`eyebrow`, `note`, `linksLabel`, `contactLabel`). Nav entries can be plain links (`href`) or dropdown groups (`children`).
- `projects.yaml` — the project cards and the `labels.scope` / `labels.stack` card labels.
- `certificates.yaml` — credential groups keyed by `provider`, with a `note` per group.
- `certifications.yaml` — assessed badges and career tracks.

`src/data/config.ts` parses the YAML and `src/data/site.ts` re-exports it, so pages and the search index keep importing from one place. `site.ts` also flattens the certificate groups for the search index. Blog search entries are built from the `blog` collection in `src/components/SearchDialog.astro`.

- Search index and keywords: `src/data/search.ts`.
- Shared layout, theme toggle, and print behavior: `src/layouts/Layout.astro`.
- Header, search palette, and footer: `src/components/Header.astro`, `src/components/SearchDialog.astro`, `src/components/Footer.astro`.
- Project cards: `src/components/ProjectCard.astro` (gradient art panels, no stock photos).
- Per-page styles: `src/pages/` and `src/styles/global.css`.

The "Download full CV" and "Download resume" buttons open the browser print dialog, so the pages can be saved as a PDF without maintaining a separate file. Print styles are included in `src/styles/global.css` and each page.

## Deployment

The site is configured for GitHub Pages in `astro.config.mjs` with the `https://danhtran2mind.github.io` site URL and a `/` base path, and deployed by `.github/workflows/deploy.yml` (GitHub Actions → Pages) on every push to `main`.

Two things must stay in sync:

- `site` in `astro.config.mjs` and `domain` in `src/config/site.yaml` — together they drive canonical URLs and the breadcrumb labels (`danhtran2mind.github.io/cv`).
- The domain and the repository name. `base: '/'` and user-site URLs only work when the repository is named exactly `danhtran2mind.github.io`. If this repo keeps deploying under its current name (`danhtran8989.github.io`), either rename the repository, or set `base: '/<repo-name>'` and change both `site` and `domain` to match.
