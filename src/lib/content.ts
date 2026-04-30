import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

export type PostType = "algorithm" | "research" | "diary";

export type PostFrontmatter = {
  title: string;
  date: string; // ISO date
  type: PostType;
  tags?: string[];
  summary?: string;
};

export type Post = PostFrontmatter & {
  slug: string;
  body: string;
  readingTimeText: string;
};

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

function normalizeDate(input: unknown): string | null {
  if (typeof input === "string") return input;
  if (input instanceof Date && !Number.isNaN(input.getTime())) {
    return input.toISOString().slice(0, 10);
  }
  return null;
}

function assertPostFrontmatter(data: unknown, file: string): PostFrontmatter {
  const obj = data as Partial<PostFrontmatter> | null | undefined;
  if (!obj || typeof obj !== "object") {
    throw new Error(`Invalid frontmatter in ${file}`);
  }
  if (!obj.title || typeof obj.title !== "string") {
    throw new Error(`Missing 'title' in ${file}`);
  }
  const date = normalizeDate((obj as { date?: unknown }).date);
  if (!date) {
    throw new Error(`Missing 'date' in ${file}`);
  }
  if (!obj.type || typeof obj.type !== "string") {
    throw new Error(`Missing 'type' in ${file}`);
  }
  const type = obj.type as PostType;
  if (!["algorithm", "research", "diary"].includes(type)) {
    throw new Error(`Invalid 'type' in ${file}: ${obj.type}`);
  }
  const tags = Array.isArray(obj.tags)
    ? obj.tags.filter((t): t is string => typeof t === "string")
    : undefined;
  return {
    title: obj.title,
    date,
    type,
    tags,
    summary: typeof obj.summary === "string" ? obj.summary : undefined,
  };
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

  const posts = files.map((file) => {
    const full = path.join(POSTS_DIR, file);
    const raw = fs.readFileSync(full, "utf8");
    const { content, data } = matter(raw);
    const fm = assertPostFrontmatter(data, file);
    const slug = file.replace(/\.(mdx|md)$/, "");
    return {
      ...fm,
      slug,
      body: content,
      readingTimeText: readingTime(content).text,
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | null {
  const posts = getAllPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}

export function getPostsByType(type: PostType): Post[] {
  return getAllPosts().filter((p) => p.type === type);
}

export function getTagIndex(posts = getAllPosts()) {
  const map = new Map<string, Post[]>();
  for (const p of posts) {
    for (const t of p.tags ?? []) {
      const key = t.trim();
      if (!key) continue;
      map.set(key, [...(map.get(key) ?? []), p]);
    }
  }
  return map;
}

export function getArchiveIndex(posts = getAllPosts()) {
  // year -> month -> posts
  const index = new Map<string, Map<string, Post[]>>();
  for (const p of posts) {
    const [y, m] = p.date.split("-"); // yyyy-mm-dd
    if (!y || !m) continue;
    if (!index.has(y)) index.set(y, new Map());
    const year = index.get(y)!;
    if (!year.has(m)) year.set(m, []);
    year.get(m)!.push(p);
  }
  return index;
}

export type TimelineItem = {
  date: string;
  title: string;
  href: string;
  type: PostType;
};

export function getTimeline(posts = getAllPosts()): TimelineItem[] {
  return posts.map((p) => ({
    date: p.date,
    title: p.title,
    href: `/post/${p.slug}`,
    type: p.type,
  }));
}

