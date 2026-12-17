# CLAUDE.md

See README.md for commands, writing posts and deployment.

- `src/site.ts`: title, nav, social links
- `src/lib/posts.ts`: post loading, sorting, tags and date formatting. Always use `getPosts()`, which hides drafts and future posts in builds
- `src/styles/global.css`: Tailwind setup and the `article` styles for rendered Markdown
- `functions/api/contact.ts`: Cloudflare Pages Function, not part of the Astro build
- Navigation uses full page loads (no `ClientRouter`), so page scripts run once and need no re-init hooks
- TypeScript stays on 6 until `@astrojs/check` supports 7
