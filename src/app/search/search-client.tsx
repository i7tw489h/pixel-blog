"use client";

import { useMemo, useState } from "react";
import Fuse from "fuse.js";
import Link from "next/link";
import { cn } from "@/lib/cn";

type SearchPost = {
  slug: string;
  title: string;
  date: string;
  type: "algorithm" | "research" | "diary";
  tags: string[];
  summary: string;
  body: string;
};

const typeLabel: Record<SearchPost["type"], string> = {
  algorithm: "算法",
  research: "科研",
  diary: "日记",
};

const typeTone: Record<SearchPost["type"], string> = {
  algorithm: "bg-emerald-50 text-emerald-800 border-emerald-200",
  research: "bg-indigo-50 text-indigo-800 border-indigo-200",
  diary: "bg-amber-50 text-amber-800 border-amber-200",
};

export function SearchClient({ posts }: { posts: SearchPost[] }) {
  const [q, setQ] = useState("");

  const fuse = useMemo(() => {
    return new Fuse(posts, {
      includeScore: true,
      threshold: 0.35,
      keys: [
        { name: "title", weight: 3 },
        { name: "summary", weight: 2 },
        { name: "tags", weight: 2 },
        { name: "body", weight: 1 },
      ],
    });
  }, [posts]);

  const results = useMemo(() => {
    const query = q.trim();
    if (!query) return posts.slice(0, 20).map((p) => ({ item: p, score: 0 }));
    return fuse.search(query).slice(0, 30);
  }, [q, posts, fuse]);

  return (
    <div className="rounded-3xl border border-cardBorder bg-card p-6 sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="输入关键词，比如：二分 / 论文 / 心态"
          className="w-full rounded-2xl border border-cardBorder bg-paper/40 px-4 py-3 text-sm outline-none focus:border-ink/30"
        />
        <div className="text-xs text-ink/60">
          {q.trim() ? `命中 ${results.length} 条` : "展示最近 20 条"}
        </div>
      </div>

      <div className="mt-6 grid gap-4">
        {results.map((r) => (
          <Link
            key={r.item.slug}
            href={`/post/${r.item.slug}`}
            className="block rounded-2xl border border-cardBorder bg-paper/30 p-5 hover:bg-ink/5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="truncate text-base font-semibold">{r.item.title}</div>
                <div className="mt-2 line-clamp-2 text-sm text-ink/70">
                  {r.item.summary}
                </div>
              </div>
              <span
                className={cn(
                  "shrink-0 rounded-full border px-2.5 py-1 text-xs",
                  typeTone[r.item.type]
                )}
              >
                {typeLabel[r.item.type]}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink/60">
              <span>{r.item.date}</span>
              {r.item.tags.length ? (
                <span className="truncate">
                  {r.item.tags.slice(0, 6).join(" / ")}
                  {r.item.tags.length > 6 ? " …" : ""}
                </span>
              ) : null}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

