# site.twright.net

Personal blog. [Astro](https://astro.build), Tailwind CSS and Markdown, built with [Bun](https://bun.sh) and hosted on Cloudflare Pages.

```sh
bun install
bun run dev      # http://localhost:4321
bun run build    # static site in dist/
bun run preview  # serve dist/
bun run check    # type check
bun run format
```

## Writing a post

Add a Markdown file to `src/content/blog/`:

```md
---
title: My post
description: One sentence for listings and search engines.
pubDatetime: 2026-12-17T09:00:00Z
tags:
  - networking
draft: false
---
```

The filename becomes the URL, or set `slug` to override it. Images can sit next to the post: `![alt](./image.png)_optional caption_`.

Drafts and posts dated in the future show in `bun run dev` but not in a build. A future post needs a new build after its date to appear.

## Deploying

Cloudflare Pages builds with `bun run build` and serves `dist/`. The contact form is a Pages Function (`functions/api/contact.ts`) and needs `DISCORD_WEBHOOK_URL` set in the Pages project. It doesn't run under `bun run dev`.

Pages settings: build command `bun install && bun run build`, output directory `dist`. Keep the `BUN_VERSION` and `NODE_VERSION` variables there in step with `.bun-version` and `.node-version`, which CI uses.

## Dependency updates

Dependabot opens one pull request a week for minor and patch updates. CI merges it if the build passes, which deploys it. Major updates wait for a manual merge. A weekly `bun audit` run fails on high or critical vulnerabilities.
