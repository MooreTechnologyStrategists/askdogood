import type { BlogPost } from "../blogTypes";

type Revision = Pick<BlogPost, "title" | "excerpt" | "content">;
const archiveDate = "2026-12-07";
const revisionBatches = import.meta.glob<Record<string, Revision>>("./copy-*.json", {
  eager: true,
  import: "default",
});
const revisions: Record<string, Revision> = Object.assign({}, ...Object.values(revisionBatches));

export function withEditorialRevision<T extends Omit<BlogPost,"title"|"excerpt"|"content"|"readTime">>(post: T): T & BlogPost {
  const revision = revisions[post.id];
  if (!revision) throw new Error(`Missing reviewed article: ${post.id}`);
  const wordCount = revision.content.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(wordCount / 215));
  return {
    ...post,
    ...revision,
    modifiedDate: archiveDate,
    readTime: `${minutes} min read`,
  };
}
