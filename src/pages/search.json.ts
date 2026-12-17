import { getPosts } from "@/lib/posts";

/** Index fetched by the search page. */
export async function GET() {
  const posts = await getPosts();
  return Response.json(
    posts.map(({ id, data, body }) => ({
      url: `/posts/${id}/`,
      title: data.title,
      description: data.description,
      text: [data.title, data.description, ...data.tags, body]
        .join(" ")
        .toLowerCase(),
    })),
  );
}
