"use client";

import { useMemo, useRef, useState } from "react";
import Fuse from "fuse.js";
import Link from "next/link";

type KBPost = {
  slug: string;
  title: string;
  summary: string;
  body: string;
  tags: string[];
};

type Msg = { role: "user" | "assistant"; text: string };

export function AiClient({ posts }: { posts: KBPost[] }) {
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "assistant",
      text: "你好。你可以随便聊，也可以输入关键词，我会从本站内容里给你找相关笔记（离线检索示例）。",
    },
  ]);
  const [q, setQ] = useState("");
  const [useKb, setUseKb] = useState(true);
  const endRef = useRef<HTMLDivElement | null>(null);

  const fuse = useMemo(() => {
    return new Fuse(posts, {
      includeScore: true,
      threshold: 0.35,
      keys: [
        { name: "title", weight: 3 },
        { name: "summary", weight: 2 },
        { name: "tags", weight: 2 },
        { name: "body", weight: 1 },
      ],
    });
  }, [posts]);

  function reply(input: string) {
    if (!useKb) {
      return `我听到了：${input}\n\n（这里将来可以接入真实模型接口，比如 OpenAI/通义/Claude 等。）`;
    }
    const hits = fuse.search(input).slice(0, 5);
    if (!hits.length) {
      return `我在本站内容里暂时没找到很相关的笔记。\n\n你可以换个关键词，或者先去“全站搜索”看看。`;
    }
    const lines = hits.map((h, i) => {
      return `${i + 1}. ${h.item.title}（/post/${h.item.slug}）`;
    });
    return `我从你的博客里找到了这些可能相关的内容：\n\n${lines.join("\n")}\n\n你想我先帮你总结哪一篇？`;
  }

  function onSend() {
    const input = q.trim();
    if (!input) return;
    setQ("");
    setMsgs((m) => [...m, { role: "user", text: input }]);
    const text = reply(input);
    setTimeout(() => {
      setMsgs((m) => [...m, { role: "assistant", text }]);
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 0);
    }, 120);
  }

  return (
    <div className="rounded-3xl border border-cardBorder bg-card">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cardBorder px-6 py-4 sm:px-8">
        <div className="text-sm text-ink/70">
          模式：{useKb ? "检索本站内容（离线）" : "纯聊天（占位）"}
        </div>
        <div className="flex items-center gap-3 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={useKb}
              onChange={(e) => setUseKb(e.target.checked)}
            />
            <span>启用知识库检索</span>
          </label>
          <Link href="/search" className="text-ink/70 hover:underline">
            去全站搜索
          </Link>
        </div>
      </div>

      <div className="h-[420px] overflow-y-auto px-6 py-5 sm:px-8">
        <div className="space-y-4">
          {msgs.map((m, idx) => (
            <div
              key={idx}
              className={
                m.role === "user"
                  ? "ml-auto max-w-[85%] rounded-2xl bg-ink px-4 py-3 text-sm text-paper whitespace-pre-wrap"
                  : "mr-auto max-w-[85%] rounded-2xl border border-cardBorder bg-paper/40 px-4 py-3 text-sm text-ink whitespace-pre-wrap"
              }
            >
              {m.text}
            </div>
          ))}
          <div ref={endRef} />
        </div>
      </div>

      <div className="border-t border-cardBorder px-6 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") onSend();
            }}
            placeholder="输入一句话…（比如：二分答案怎么写）"
            className="w-full rounded-2xl border border-cardBorder bg-paper/40 px-4 py-3 text-sm outline-none focus:border-ink/30"
          />
          <button
            onClick={onSend}
            className="rounded-2xl bg-ink px-4 py-3 text-sm text-paper hover:opacity-90"
          >
            发送
          </button>
        </div>
        <div className="mt-2 text-xs text-ink/60">
          当前为前端离线示例：不上传你的内容，不调用外部模型接口。
        </div>
      </div>
    </div>
  );
}

