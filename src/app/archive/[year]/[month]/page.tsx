import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { PostCard } from "@/components/PostCard";
import { getAllPosts, getArchiveIndex } from "@/lib/content";

export function generateStaticParams() {
  const idx = getArchiveIndex(getAllPosts());
  const out: Array<{ year: string; month: string }> = [];
  for (const [y, months] of idx.entries()) {
    for (const [m] of months.entries()) out.push({ year: y, month: m });
  }
  return out;
}

export default async function ArchiveMonthPage({
  params,
}: {
  params: Promise<{ year: string; month: string }>;
}) {
  const { year, month } = await params;
  const idx = getArchiveIndex(getAllPosts());
  const yearMap = idx.get(year);
  const posts = yearMap?.get(month);
  if (!posts) notFound();

  return (
    <div className="paper-grid">
      <Container className="py-10 sm:py-14">
        <div className="flex items-end justify-between gap-6">
          <div>
            <div className="pixel text-sm text-ink/70">ARCHIVE</div>
            <h1 className="mt-2 text-2xl font-semibold">
              {year}-{month}
            </h1>
            <p className="mt-2 text-sm text-ink/70">共 {posts.length} 篇</p>
          </div>
          <Link href="/archive" className="text-sm text-ink/70 hover:underline">
            返回归档
          </Link>
        </div>

        <div className="mt-8 grid gap-4">
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </Container>
    </div>
  );
}

