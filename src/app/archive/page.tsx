import Link from "next/link";
import { Container } from "@/components/Container";
import { getAllPosts, getArchiveIndex } from "@/lib/content";

export const metadata = {
  title: "归档",
};

export default function ArchiveIndexPage() {
  const all = getAllPosts();
  const index = getArchiveIndex(all);
  const years = Array.from(index.entries()).sort(([a], [b]) => (a < b ? 1 : -1));

  return (
    <div className="paper-grid">
      <Container className="py-10 sm:py-14">
        <div className="pixel text-sm text-ink/70">ARCHIVE</div>
        <h1 className="mt-2 text-2xl font-semibold">归档</h1>
        <p className="mt-2 text-sm text-ink/70">按年 / 月自动归档文章。</p>

        <div className="mt-8 rounded-3xl border border-cardBorder bg-card p-6 sm:p-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {years.map(([y, months]) => {
              const ms = Array.from(months.entries()).sort(([a], [b]) =>
                a < b ? 1 : -1
              );
              const count = ms.reduce((acc, [, ps]) => acc + ps.length, 0);
              return (
                <div key={y} className="rounded-2xl border border-cardBorder bg-paper/40 p-5">
                  <div className="flex items-baseline justify-between">
                    <div className="text-lg font-semibold">{y}</div>
                    <div className="text-xs text-ink/60">{count} 篇</div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {ms.map(([m, ps]) => (
                      <Link
                        key={`${y}-${m}`}
                        href={`/archive/${y}/${m}`}
                        className="rounded-full border border-cardBorder bg-card px-3 py-1 text-sm hover:bg-ink/5"
                      >
                        {m} <span className="text-ink/50">({ps.length})</span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </div>
  );
}

