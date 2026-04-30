import { Container } from "@/components/Container";
import { getAllPosts } from "@/lib/content";
import { SearchClient } from "@/app/search/search-client";

export const metadata = {
  title: "全站搜索",
};

export default function SearchPage() {
  const posts = getAllPosts().map((p) => ({
    slug: p.slug,
    title: p.title,
    date: p.date,
    type: p.type,
    tags: p.tags ?? [],
    summary: p.summary ?? "",
    body: p.body,
  }));

  return (
    <div className="paper-grid">
      <Container className="py-10 sm:py-14">
        <div className="pixel text-sm text-ink/70">SEARCH</div>
        <h1 className="mt-2 text-2xl font-semibold">全站搜索</h1>
        <p className="mt-2 text-sm text-ink/70">
          支持关键词搜索算法笔记、科研记录、日记内容（标题/摘要/正文/标签）。
        </p>

        <div className="mt-8">
          <SearchClient posts={posts} />
        </div>
      </Container>
    </div>
  );
}

