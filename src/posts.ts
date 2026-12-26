import { getCollection } from 'astro:content';

/** Semua tulisan yang sudah terbit, terbaru di atas. */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
