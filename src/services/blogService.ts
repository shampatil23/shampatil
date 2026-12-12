import { DEFAULT_BLOGS } from '../data/portfolioData';
import { DB_PATHS } from '../lib/firebase';
import type { BlogArticle } from '../types/portfolio';
import { fetchRtdbValue } from './rtdbHelper';

export async function getAllBlogs() {
  return fetchRtdbValue<BlogArticle[]>(DB_PATHS.blogs, DEFAULT_BLOGS, true);
}

export async function getLatestBlogs(limit = 3) {
  const result = await getAllBlogs();
  const published = result.data.filter((article) => article.status === 'published');
  const ordered = published.length > 0 ? published : result.data;
  return {
    ...result,
    data: ordered.slice(0, limit),
    hasPublishedArticles: published.length > 0,
  };
}

export async function getBlogBySlug(slug: string) {
  const result = await getAllBlogs();
  const article = result.data.find((item) => item.slug === slug) ?? null;
  const related = result.data
    .filter((item) => item.slug !== slug)
    .slice(0, 3);
  return {
    data: article,
    related,
    source: result.source,
    error: result.error,
  };
}
