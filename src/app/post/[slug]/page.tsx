import Link from "next/link";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { Container } from "@/components/Container";
import { mdxComponents } from "@/components/mdx-components";
import { getAllPosts, getPostBySlug } from "@/lib/content";

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary ?? "",
  };
}

const typeLabel: Record<string, string> = {
  algorithm: "算法专区",
  research: "科研专区",
  diary: "日记专区",
};

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { content } = await compileMDX({
    source: post.body,
    options: {
      parseFrontmatter: false,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [
            rehypeAutolinkHeadings,
            {
              behavior: "wrap",
              properties: {
                className: ["no-underline"],
              },
            },
          ],
        ],
      },
    },
    components: mdxComponents,
  });

  return (
    <div className="paper-grid">
      <Container className="py-10 sm:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-ink/70">
            <Link href="/bookroom" className="hover:underline">
              书房
            </Link>
            <span aria-hidden="true">/</span>
            <span>{typeLabel[post.type] ?? post.type}</span>
          </div>
          <Link href="/search" className="text-sm text-ink/70 hover:underline">
            搜索
          </Link>
        </div>

        <article className="mt-6 rounded-3xl border border-cardBorder bg-card px-6 py-8 sm:px-10 sm:py-10">
          <header className="border-b border-cardBorder pb-6">
            <div className="pixel text-sm text-ink/60">POST</div>
            <h1 className="mt-2 text-2xl font-semibold leading-snug">
              {post.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-ink/60">
              <span>{post.date}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readingTimeText}</span>
              {post.tags?.length ? (
                <>
                  <span aria-hidden="true">·</span>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((t) => (
                      <Link
                        key={t}
                        href={`/tags/${encodeURIComponent(t)}`}
                        className="rounded-full border border-cardBorder bg-paper/50 px-2.5 py-1 text-xs hover:bg-ink/5"
                      >
                        #{t}
                      </Link>
                    ))}
                  </div>
                </>
              ) : null}
            </div>
            {post.summary ? (
              <p className="mt-5 text-sm text-ink/70">{post.summary}</p>
            ) : null}
          </header>

          <div className="prose-ish mt-6 text-[15px] leading-7 text-ink">
            {content}
          </div>
        </article>
      </Container>
    </div>
  );
}

