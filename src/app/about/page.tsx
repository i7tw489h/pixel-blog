import Link from "next/link";
import { Container } from "@/components/Container";

export const metadata = {
  title: "关于我",
};

export default function AboutPage() {
  return (
    <div className="paper-grid">
      <Container className="py-10 sm:py-14">
        <div className="pixel text-sm text-ink/70">ABOUT</div>
        <h1 className="mt-2 text-2xl font-semibold">关于我</h1>
        <p className="mt-2 text-sm text-ink/70">
          个人基础简介、学习路线、科研兴趣方向，以及技能栈与经历的自留展示。
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <section className="lg:col-span-7 rounded-3xl border border-cardBorder bg-card p-6 sm:p-8">
            <h2 className="text-base font-semibold">简介</h2>
            <p className="mt-3 text-sm text-ink/75 leading-7">
              这里写一段你自己的自我介绍：你在做什么、对什么感兴趣、希望这个博客记录什么。
              你可以把它当成一张“安静的线上名片”。
            </p>

            <h2 className="mt-7 text-base font-semibold">学习路线</h2>
            <ul className="mt-3 list-disc pl-5 text-sm text-ink/75 leading-7">
              <li>算法：刷题/竞赛复盘/模板整理</li>
              <li>科研：论文阅读/实验踩坑/进度日志</li>
              <li>写作：用漫画分镜和终端交互把知识讲清楚</li>
            </ul>

            <h2 className="mt-7 text-base font-semibold">链接</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href="https://github.com/"
                className="rounded-full border border-cardBorder bg-paper/40 px-3 py-1.5 text-sm hover:bg-ink/5"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                href="https://www.zhihu.com/"
                className="rounded-full border border-cardBorder bg-paper/40 px-3 py-1.5 text-sm hover:bg-ink/5"
                target="_blank"
                rel="noreferrer"
              >
                其他主页
              </a>
              <Link
                href="/bookroom"
                className="rounded-full border border-cardBorder bg-paper/40 px-3 py-1.5 text-sm hover:bg-ink/5"
              >
                书房
              </Link>
            </div>
          </section>

          <aside className="lg:col-span-5 rounded-3xl border border-cardBorder bg-card p-6 sm:p-8">
            <h2 className="text-base font-semibold">技能栈</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "Python",
                "C++",
                "PyTorch",
                "医学图像",
                "大模型",
                "Next.js",
                "TypeScript",
              ].map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-cardBorder bg-paper/40 px-3 py-1.5 text-sm"
                >
                  {s}
                </span>
              ))}
            </div>

            <h2 className="mt-7 text-base font-semibold">经历</h2>
            <div className="mt-3 space-y-3 text-sm text-ink/75 leading-7">
              <div className="rounded-2xl border border-cardBorder bg-paper/40 p-4">
                <div className="font-medium">竞赛 / 项目</div>
                <div className="text-ink/60">在这里写一句话摘要。</div>
              </div>
              <div className="rounded-2xl border border-cardBorder bg-paper/40 p-4">
                <div className="font-medium">科研方向</div>
                <div className="text-ink/60">在这里写你关注的课题与方法。</div>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}

