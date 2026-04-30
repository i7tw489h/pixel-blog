import Link from "next/link";
import { Container } from "@/components/Container";
import { PostCard } from "@/components/PostCard";
import { getAllPosts, getArchiveIndex, getTagIndex, PostType } from "@/lib/content";
import { cn } from "@/lib/cn";

const tabs: Array<{ key: PostType; label: string }> = [
  { key: "algorithm", label: "算法专区" },
  { key: "research", label: "科研专区" },
  { key: "diary", label: "日记专区" },
];

export default function BookroomPage({
  searchParams,
}: {
  searchParams?: { tab?: string };
}) {
  const active = (searchParams?.tab as PostType) || "algorithm";
  const all = getAllPosts();
  const posts = all.filter((p) => p.type === active);
  const tags = getTagIndex(all);
  const archive = getArchiveIndex(all);

  return (
    <div className="paper-grid">
      <Container className="py-10 sm:py-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
          <main className="flex-1">
            <div className="flex flex-col gap-2">
              <div className="pixel text-sm text-ink/70">BOOKROOM</div>
              <h1 className="text-2xl font-semibold">书房</h1>
              <p className="text-sm text-ink/70">
                算法笔记、科研记录、日记碎碎念，都在这里按专区收纳。
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {tabs.map((t) => {
                const isActive = t.key === active;
                return (
                  <Link
                    key={t.key}
                    href={`/bookroom?tab=${t.key}`}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm transition",
                      isActive
                        ? "bg-ink text-paper"
                        : "border border-cardBorder bg-card hover:bg-ink/5"
                    )}
                  >
                    {t.label}
                  </Link>
                );
              })}
            </div>

            <div className="mt-6 grid gap-4">
              {posts.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
              {posts.length === 0 ? (
                <div className="rounded-2xl border border-cardBorder bg-card p-6 text-sm text-ink/70">
                  这里还没有内容。把文章放到 `content/posts` 里就会自动出现。
                </div>
              ) : null}
            </div>
          </main>

          <aside className="w-full lg:w-[320px]">
            <div className="rounded-2xl border border-cardBorder bg-card p-5">
              <div className="flex items-end justify-between gap-3">
                <h2 className="text-sm font-semibold">快速入口</h2>
              </div>
              <div className="mt-3 grid gap-2">
                <Link
                  href="/timeline"
                  className="rounded-xl border border-cardBorder bg-paper/50 px-4 py-3 text-sm hover:bg-ink/5"
                >
                  成长时间线
                </Link>
                <Link
                  href="/search"
                  className="rounded-xl border border-cardBorder bg-paper/50 px-4 py-3 text-sm hover:bg-ink/5"
                >
                  全站搜索
                </Link>
                <Link
                  href="/archive"
                  className="rounded-xl border border-cardBorder bg-paper/50 px-4 py-3 text-sm hover:bg-ink/5"
                >
                  归档
                </Link>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-cardBorder bg-card p-5">
              <h2 className="text-sm font-semibold">标签</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {Array.from(tags.keys())
                  .sort((a, b) => a.localeCompare(b))
                  .slice(0, 24)
                  .map((t) => (
                    <Link
                      key={t}
                      href={`/tags/${encodeURIComponent(t)}`}
                      className="rounded-full border border-cardBorder px-3 py-1 text-xs hover:bg-ink/5"
                    >
                      {t}{" "}
                      <span className="text-ink/50">({tags.get(t)?.length ?? 0})</span>
                    </Link>
                  ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-cardBorder bg-card p-5">
              <h2 className="text-sm font-semibold">最近归档</h2>
              <div className="mt-3 grid gap-2 text-sm">
                {Array.from(archive.entries())
                  .sort(([a], [b]) => (a < b ? 1 : -1))
                  .slice(0, 3)
                  .flatMap(([y, months]) =>
                    Array.from(months.entries())
                      .sort(([a], [b]) => (a < b ? 1 : -1))
                      .slice(0, 4)
                      .map(([m, ps]) => ({ y, m, count: ps.length }))
                  )
                  .slice(0, 6)
                  .map((it) => (
                    <Link
                      key={`${it.y}-${it.m}`}
                      href={`/archive/${it.y}/${it.m}`}
                      className="rounded-xl border border-cardBorder bg-paper/50 px-4 py-3 hover:bg-ink/5"
                    >
                      {it.y}-{it.m}{" "}
                      <span className="text-ink/50">({it.count})</span>
                    </Link>
                  ))}
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}

