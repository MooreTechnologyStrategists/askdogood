import type { BlogPost } from "./blogTypes";
import { withEditorialRevision } from "./articleRevisions";
import archiveIndex from "./articleRevisions/archive-index.json";

export type { BlogPost } from "./blogTypes";
export const safeBlogPosts: BlogPost[] = archiveIndex.map(withEditorialRevision);
export const blogPosts = safeBlogPosts;

export function getPostBySlug(slug: string): BlogPost | undefined {
  return safeBlogPosts.find(post => post.id === slug);
}

export function getFeaturedPosts(): BlogPost[] {
  return safeBlogPosts.filter(post => post.featured);
}

export function getPostsByTag(tag: string): BlogPost[] {
  return safeBlogPosts.filter(post => post.tags.includes(tag));
}
