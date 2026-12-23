// Combined rich article bodies for seeded blogs.
// The detail page prefers DB content when present; these long-form articles
// are used when the DB content is thin or missing (seed blogs).
// Every slug is defined exactly once across the parts below.

import { BLOG_ARTICLES_PART1, type BlogArticle, type ArticleSection } from "./blog-articles-1";
import { BLOG_ARTICLES_PART2 } from "./blog-articles-2";
import { BLOG_ARTICLES_PART3 } from "./blog-articles-3";
import { BLOG_ARTICLES_PART5 } from "./blog-articles-5";

export type { BlogArticle, ArticleSection };

export const BLOG_ARTICLES: Record<string, BlogArticle> = {
  ...BLOG_ARTICLES_PART1,
  ...BLOG_ARTICLES_PART2,
  ...BLOG_ARTICLES_PART3,
  // Batch 1 (query-facing blogs: SAP cluster + analytics) — humanized first
  ...BLOG_ARTICLES_PART5,
};
