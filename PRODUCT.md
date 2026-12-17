# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

A mixed audience, with all three groups confirmed as first-class by the owner:

- **Academic collaborators and researchers** evaluating legged-robot reinforcement-learning work; they arrive to understand the research focus, read publications, watch real-robot demos, and find ways to get in touch.
- **Recruiters and hiring managers** evaluating Yasen Jia for PhD programs, internships, or robotics roles; they want credentials, education, experience, awards, and the strongest work quickly.
- **Peers and students learning robotics**; they read the technical blog and use the open-source projects.

## Product Purpose

Personal academic homepage of Yasen Jia (贾亚森), a graduate student at Beijing Institute of Technology (Intelligent Robot and System, supervised by Prof. Yan Huang) working on robot learning, reinforcement learning, and legged robot control. The site presents biography, news, publications, projects, experience, awards, and technical writing, and hosts the standalone Agile-PF project page.

Success (owner-confirmed) means a first-time visitor can:

- understand the research focus and get in touch;
- evaluate credentials (CV, education, experience, awards, publications);
- explore open-source work (projects, demos, code, papers);
- read technical writing (blog posts).

## Positioning

Owner-operator academic portfolio that also serves as the release home for legged-robot RL research artifacts: peer-reviewed publications, real hardware demos, and open-source frameworks presented together, plus a dedicated paper-grade project subsite for Agile-PF at `/agilepf/`.

## Operating Context

- Static site generated with Hugo (extended) + HugoBlox modules; content authored in Markdown/YAML; Tailwind CSS CLI; Pagefind search index generated after production builds.
- Deployed to GitHub Pages at `https://lupinjia.github.io` by GitHub Actions on push to `main`; a `netlify.toml` is also present for Netlify builds.
- Mixed language: English navigation/UI and many English posts and publications, alongside Chinese technical blog posts and bilingual news entries.
- Large media (videos, paper PDFs) is hosted externally at `https://asset.jiayasen.top`; the repository keeps lightweight posters and figures.
- The Agile-PF subsite is self-contained static HTML/CSS/JS under `static/agilepf/` (relative paths, no external CDN or font dependencies), linked from projects, publications, and the homepage.

## Capabilities and Constraints

- Content types:
  - technical blog articles in `content/blog/`;
  - news/activity updates in `content/post/`;
  - projects in `content/projects/`;
  - publications in `content/publication/`;
  - experience page, search page, author profile in `data/authors/me.yaml`.
- Site features: responsive layout, light/dark/system theme, Pagefind full-text search, math rendering, video embeds, SEO metadata, RSS.
- Legacy `/project/*` URLs redirect via aliases to `/projects/*`; the old Agile-PF project routes redirect to `/agilepf/`.
- Durable scope constraint (owner-confirmed): the personal site and the standalone `/agilepf/` subsite are one product in scope; bilingual English/Chinese content is to be preserved.
- Build/deploy constraints from `AGENTS.md`: Hugo 0.164.0 extended and Node 22 to match CI; `npm ci` before CSS renders; Pagefind runs after the Hugo build; `disableAliases` must stay `false` so legacy `/project/` redirects exist; `baseURL` is a placeholder so validation builds pass an explicit base URL.
- Undecided: anything not stated here; no pricing, no products, no invented claims beyond the published papers and real demos.

## Brand Commitments

- Name: Yasen Jia (贾亚森); site title "Yasen Jia"; site type Person.
- Existing assets: profile photo `assets/media/authors/me.png`, `assets/media/icon.png`, Agile-PF `static/agilepf/favicon.svg` and media under `static/agilepf/assets/`.
- Existing voice: first-person, concise technical academic English with Chinese technical writing; real robot demos, papers, and open-source links used as evidence.

## Evidence on Hand

- Biography, education, experience, skills, awards, links: `data/authors/me.yaml`.
- Publications:
  - `content/publication/agilepf/` — *Design and Learning-based Control of Agile-PF*, Robotics and Autonomous Systems 207 (2027), DOI `10.1016/j.robot.2026.105809`;
  - `content/publication/icarm2026/` — ICARM 2026 Best Conference Paper Finalist;
  - `content/publication/icarm2024/` — ICARM 2024, DOI `10.1109/ICARM62033.2024.10715938`.
- Projects: `content/projects/` (Agile-PF redirect, Humanoid Perceptive Locomotion, Learning Robust Quadrupedal and Bipedal Locomotion on a Quadruped Robot using One Policy, LeggedGym-Ex, music_player_page, Quadruped Robot Parkour, RoboStack).
- News posts: `content/post/20231218/`, `20240703/`, `20250712/`, `20250819/`, `20260724/`.
- Technical blog posts: `content/blog/inference_comparison/`, `locomotion_review/`, `safe_foothold/`.
- Agile-PF standalone page: `static/agilepf/` with figures, demo/failure video posters, Feishu QR, OG image, remote media URLs; documented in `docs/agilepf-website.md`.
- Remote media host: `https://asset.jiayasen.top` for videos and PDFs.
- Project docs: `docs/README.md`, `docs/design.md`, `docs/blog-guide.md`, `docs/agilepf-website.md`; repo guide `AGENTS.md`.
- Absences not to fabricate: no testimonials, no press coverage, no pricing, no benchmarks beyond what the published papers report.

## Product Principles

- **One portfolio, mixed audience**: every surface should serve research understanding, credential evaluation, open-source exploration, and technical reading without forcing a single audience to dominate.
- **Research artifacts lead**: publications, real-robot demos, and open-source repositories are the proof; keep them reachable from every entry point.
- **Bilingual by default**: keep the English UI with Chinese/English content; do not flatten one language for the other.
- **One product, two faces**: the HugoBlox personal site and the Agile-PF subsite stay coherent as one product, with Agile-PF as the paper-grade showcase.
- **Static, self-contained, reproducible**: preserve the Hugo/GitHub Pages pipeline, external heavy media, and working links and redirects.
