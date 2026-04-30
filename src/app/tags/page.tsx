import Link from "next/link";
import { Container } from "@/components/Container";
import { getAllPosts, getTagIndex } from "@/lib/content";

export const metadata = {
  title: "标签",
};

export default function TagsPage() {
  const all = getAllPosts();
  const tags = getTagIndex(all);
  const entries = Array.from(tags.entries()).sort(([a], [b]) => a.localeCompare(b));

  return (
    <div className="paper-grid">
      <Container className="py-10 sm:py-14">
        <div className="pixel text-sm text-ink/70">TAGS</div>
        <h1 className="mt-2 text-2xl font-semibold">标签</h1>
        <p className="mt-2 text-sm text-ink/70">
          给每篇笔记/日记打标签，方便归类检索。
        </p>

        <div className="mt-8 rounded-3xl border border-cardBorder bg-card p-6 sm:p-8">
          <div className="flex flex-wrap gap-2">
            {entries.map(([t, posts]) => (
              <Link
                key={t}
                href={`/tags/${encodeURIComponent(t)}`}
                className="rounded-full border border-cardBorder bg-paper/40 px-3 py-1.5 text-sm hover:bg-ink/5"
              >
                {t} <span className="text-ink/50">({posts.length})</span>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

