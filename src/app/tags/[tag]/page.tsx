import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { PostCard } from "@/components/PostCard";
import { getAllPosts, getTagIndex } from "@/lib/content";

export function generateStaticParams() {
  const tags = getTagIndex(getAllPosts());
  return Array.from(tags.keys()).map((tag) => ({ tag: encodeURIComponent(tag) }));
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  const decoded = decodeURIComponent(tag);
  const tags = getTagIndex(getAllPosts());
  const posts = tags.get(decoded);
  if (!posts) notFound();

  return (
    <div className="paper-grid">
      <Container className="py-10 sm:py-14">
        <div className="flex items-end justify-between gap-6">
          <div>
            <div className="pixel text-sm text-ink/70">TAG</div>
            <h1 className="mt-2 text-2xl font-semibold">#{decoded}</h1>
            <p className="mt-2 text-sm text-ink/70">共 {posts.length} 篇文章</p>
          </div>
          <Link href="/tags" className="text-sm text-ink/70 hover:underline">
            返回标签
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

