import rss from "@astrojs/rss";
import { getPosts } from "@/lib/posts";
import { SITE } from "@/site";

export async function GET() {
  const posts = await getPosts();
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: SITE.url,
    items: posts.map(({ id, data }) => ({
      link: `/posts/${id}/`,
      title: data.title,
      description: data.description,
      pubDate: data.pubDatetime,
      categories: data.tags,
    })),
  });
}
