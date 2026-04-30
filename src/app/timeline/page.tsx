import Link from "next/link";
import { Container } from "@/components/Container";
import { getAllPosts } from "@/lib/content";
import { TimelineChart } from "@/app/timeline/timeline-chart";

export const metadata = {
  title: "成长时间线",
};

const typeLabel: Record<string, string> = {
  algorithm: "算法",
  research: "科研",
  diary: "日记",
};

export default function TimelinePage() {
  const posts = getAllPosts();
  const asc = [...posts].sort((a, b) => (a.date > b.date ? 1 : -1));
  const monthMap = new Map<
    string,
    { posts: number; algorithm: number; research: number; diary: number }
  >();
  for (const p of asc) {
    const month = p.date.slice(0, 7); // YYYY-MM
    const cur = monthMap.get(month) ?? {
      posts: 0,
      algorithm: 0,
      research: 0,
      diary: 0,
    };
    cur.posts += 1;
    cur[p.type] += 1;
    monthMap.set(month, cur);
  }
  let cumulative = 0;
  const chartData = Array.from(monthMap.entries())
    .sort(([a], [b]) => (a > b ? 1 : -1))
    .map(([month, v]) => {
      cumulative += v.posts;
      return { month, cumulative, ...v };
    });

  return (
    <div className="paper-grid">
      <Container className="py-10 sm:py-14">
        <div className="flex items-baseline justify-between gap-6">
          <div>
            <div className="pixel text-sm text-ink/70">TIMELINE</div>
            <h1 className="mt-2 text-2xl font-semibold">成长时间线</h1>
            <p className="mt-2 text-sm text-ink/70">
              自动按时间收录书房与日记，形成可视化成长轨迹。
            </p>
          </div>
          <Link href="/bookroom" className="text-sm text-ink/70 hover:underline">
            返回书房
          </Link>
        </div>

        <div className="mt-8">
          <TimelineChart data={chartData} />
        </div>

        <div className="mt-8 rounded-3xl border border-cardBorder bg-card">
          <ol className="divide-y divide-cardBorder">
            {posts.map((p) => (
              <li key={p.slug} className="px-6 py-5 sm:px-8">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-ink/60">{p.date}</span>
                    <span className="rounded-full border border-cardBorder bg-paper/60 px-2.5 py-1 text-xs text-ink/70">
                      {typeLabel[p.type]}
                    </span>
                  </div>
                  <span className="text-xs text-ink/50">{p.readingTimeText}</span>
                </div>
                <Link
                  href={`/post/${p.slug}`}
                  className="mt-2 block text-base font-semibold hover:underline"
                >
                  {p.title}
                </Link>
                {p.summary ? (
                  <p className="mt-2 text-sm text-ink/70">{p.summary}</p>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </div>
  );
}

