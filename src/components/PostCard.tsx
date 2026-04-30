import Link from "next/link";
import { Post } from "@/lib/content";
import { cn } from "@/lib/cn";

const typeLabel: Record<Post["type"], string> = {
  algorithm: "算法",
  research: "科研",
  diary: "日记",
};

const typeTone: Record<Post["type"], string> = {
  algorithm: "bg-emerald-50 text-emerald-800 border-emerald-200",
  research: "bg-indigo-50 text-indigo-800 border-indigo-200",
  diary: "bg-amber-50 text-amber-800 border-amber-200",
};

export function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/post/${post.slug}`}
      className="group block rounded-2xl border border-cardBorder bg-card p-5 transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(0,0,0,0.06)]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-ink group-hover:underline">
            {post.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-ink/70">
            {post.summary ?? ""}
          </p>
        </div>
        <span
          className={cn(
            "shrink-0 rounded-full border px-2.5 py-1 text-xs",
            typeTone[post.type]
          )}
        >
          {typeLabel[post.type]}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-ink/60">
        <span>{post.date}</span>
        <span aria-hidden="true">·</span>
        <span>{post.readingTimeText}</span>
        {(post.tags?.length ?? 0) > 0 ? (
          <>
            <span aria-hidden="true">·</span>
            <span className="truncate">
              {post.tags?.slice(0, 3).join(" / ")}
              {(post.tags?.length ?? 0) > 3 ? " …" : ""}
            </span>
          </>
        ) : null}
      </div>
    </Link>
  );
}

