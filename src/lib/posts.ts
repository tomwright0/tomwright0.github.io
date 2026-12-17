import { type CollectionEntry, getCollection } from "astro:content";
import { SITE } from "@/site";

export type Post = CollectionEntry<"blog">;

/** Published posts, newest first. Drafts and future posts only show in dev. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection(
    "blog",
    ({ data }) =>
      import.meta.env.DEV ||
      (!data.draft && data.pubDatetime.getTime() <= Date.now()),
  );
  return posts.sort(
    (a, b) => b.data.pubDatetime.getTime() - a.data.pubDatetime.getTime(),
  );
}

export const tagSlug = (tag: string) =>
  tag
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Every tag with its posts, alphabetical. */
export function groupByTag(posts: Post[]) {
  const tags = new Map<string, { name: string; posts: Post[] }>();
  for (const post of posts) {
    for (const name of post.data.tags) {
      const slug = tagSlug(name);
      const entry = tags.get(slug) ?? { name, posts: [] };
      entry.posts.push(post);
      tags.set(slug, entry);
    }
  }
  return [...tags]
    .map(([slug, entry]) => ({ slug, ...entry }))
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

export const readingTime = (body = "") =>
  `${Math.max(1, Math.round(body.trim().split(/\s+/).length / 200))} min read`;

export const formatDate = (date: Date) =>
  date.toLocaleDateString(SITE.lang, {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: SITE.timeZone,
  });
