import Link from "next/link";
import { Container } from "@/components/Container";
import { PostCard } from "@/components/PostCard";
import { WindowFrame } from "@/components/WindowFrame";
import { getAllPosts, getPostsByType, getTimeline } from "@/lib/content";

export default function Home() {
  const all = getAllPosts();
  const latestDiary = getPostsByType("diary").slice(0, 3);
  const latestStudy = all.filter((p) => p.type !== "diary").slice(0, 6);
  const timeline = getTimeline(all).slice(0, 10);

  return (
    <div className="paper-grid">
      <Container className="py-10 sm:py-14">
        <WindowFrame title="async-area.com · inspired">
          <div className="border-b border-cardBorder px-6 py-5 sm:px-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl border border-cardBorder bg-amber-50" />
                <div>
                  <div className="pixel text-sm">Async Area</div>
                  <div className="mt-1 text-sm text-ink/70">
                    简约干净 · 留白充足 · 文艺安静自留地
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link
                  href="/bookroom"
                  className="rounded-full bg-ink px-4 py-2 text-sm text-paper hover:opacity-90"
                >
                  进入书房
                </Link>
                <Link
                  href="/timeline"
                  className="rounded-full border border-cardBorder px-4 py-2 text-sm hover:bg-ink/5"
                >
                  成长时间线
                </Link>
                <Link
                  href="/search"
                  className="rounded-full border border-cardBorder px-4 py-2 text-sm hover:bg-ink/5"
                >
                  全站搜索
                </Link>
              </div>
            </div>
          </div>

          <div className="grid gap-10 px-6 py-8 sm:px-8 lg:grid-cols-12">
            <section className="lg:col-span-7">
              <div className="flex items-end justify-between gap-4">
                <h2 className="text-base font-semibold">最新书房内容</h2>
                <Link href="/bookroom" className="text-sm text-ink/70 hover:underline">
                  查看全部
                </Link>
              </div>
              <div className="mt-4 grid gap-4">
                {latestStudy.map((p) => (
                  <PostCard key={p.slug} post={p} />
                ))}
              </div>
            </section>

            <aside className="lg:col-span-5">
              <div className="rounded-2xl border border-cardBorder bg-paper/60 p-5">
                <div className="flex items-end justify-between gap-4">
                  <h2 className="text-base font-semibold">最新日记</h2>
                  <Link href="/bookroom?tab=diary" className="text-sm text-ink/70 hover:underline">
                    去日记区
                  </Link>
                </div>
                <div className="mt-4 grid gap-4">
                  {latestDiary.map((p) => (
                    <PostCard key={p.slug} post={p} />
                  ))}
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-cardBorder bg-card p-5">
                <div className="flex items-end justify-between gap-4">
                  <h2 className="text-base font-semibold">成长动态</h2>
                  <Link href="/timeline" className="text-sm text-ink/70 hover:underline">
                    完整时间线
                  </Link>
                </div>
                <ol className="mt-4 space-y-3">
                  {timeline.map((it) => (
                    <li key={it.href} className="flex gap-3 text-sm">
                      <span className="shrink-0 text-ink/50">{it.date}</span>
                      <Link href={it.href} className="min-w-0 truncate hover:underline">
                        {it.title}
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>
        </WindowFrame>

        <div className="mt-10 text-center text-sm text-ink/60">
          这是一个自用成长记录站：算法 / 科研 / 日记。未来将加入终端式检索与漫画分镜阅读模式。
        </div>
      </Container>
    </div>
  );
}
