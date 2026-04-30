import { Container } from "@/components/Container";
import { getAllPosts } from "@/lib/content";
import { AiClient } from "@/app/ai/ai-client";

export const metadata = {
  title: "AI 对话",
};

export default function AiPage() {
  const posts = getAllPosts().map((p) => ({
    slug: p.slug,
    title: p.title,
    summary: p.summary ?? "",
    body: p.body,
    tags: p.tags ?? [],
  }));

  return (
    <div className="paper-grid">
      <Container className="py-10 sm:py-14">
        <div className="pixel text-sm text-ink/70">AI</div>
        <h1 className="mt-2 text-2xl font-semibold">AI 对话</h1>
        <p className="mt-2 text-sm text-ink/70">
          轻量聊天 + 私人知识库检索（当前为离线示例：根据你的输入从本站内容里找相关笔记）。
        </p>

        <div className="mt-8">
          <AiClient posts={posts} />
        </div>
      </Container>
    </div>
  );
}

