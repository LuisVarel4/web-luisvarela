import { getCollection, type CollectionEntry } from 'astro:content';
import { languages, type Lang } from '../i18n/ui';
import { topicIds, type Topic } from './topics';

export type { Topic };

export type Post = CollectionEntry<'blog'>;

const langOf = (post: Post) => post.id.split('/')[0] as Lang;
export const slugOf = (post: Post) => post.id.split('/')[1];

const visible = () => getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);

/** Articles in one language, newest first. */
export async function getPosts(lang: Lang): Promise<Post[]> {
  return (await visible()).filter((p) => langOf(p) === lang).sort((a, b) => +b.data.date - +a.data.date);
}

/** Languages an article is written in. */
export async function postLangs(slug: string): Promise<Lang[]> {
  const posts = await visible();
  return (Object.keys(languages) as Lang[]).filter((l) => posts.some((p) => p.id === `${l}/${slug}`));
}

/** Paths for the [slug].astro pages. */
export const postPaths = async (lang: Lang) =>
  (await getPosts(lang)).map((post) => ({ params: { slug: slugOf(post) }, props: { post } }));

export const readingMinutes = (post: Post) => Math.max(1, Math.round((post.body ?? '').split(/\s+/).length / 220));

/** Topics that have at least one of these articles. */
export const topicsOf = (posts: Post[]): Topic[] => topicIds.filter((t) => posts.some((p) => p.data.topics.includes(t)));

/** What the search box looks through: title, description, tags and section titles. */
export const searchText = ({ data, body = '' }: Post) =>
  [data.title, data.description, ...data.tags, ...[...body.matchAll(/^#{2,3} (.+)$/gm)].map((m) => m[1])].join(' ');

/** Dates are written without a time, so they are read as UTC: any other zone could show the day before. */
export const formatDate = (date: Date, lang: Lang) =>
  date.toLocaleDateString(lang === 'es' ? 'es-CO' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
