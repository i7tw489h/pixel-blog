"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useEffect, useState } from "react";

type Point = {
  month: string; // YYYY-MM
  posts: number;
  cumulative: number;
  algorithm: number;
  research: number;
  diary: number;
};

function tooltipFormatter(value: unknown, name?: string | number) {
  const labelMap: Record<string, string> = {
    posts: "当月发文",
    cumulative: "累计发文",
    algorithm: "算法",
    research: "科研",
    diary: "日记",
  };
  const key = String(name ?? "");
  return [value as number, labelMap[key] ?? key] as const;
}

export function TimelineChart({ data }: { data: Point[] }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="rounded-3xl border border-cardBorder bg-card px-4 py-5 sm:px-6 sm:py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <div className="pixel text-xs text-ink/60">GROWTH CURVE</div>
          <div className="mt-1 text-sm text-ink/70">
            按月统计发文量（含累计曲线）
          </div>
        </div>
        <div className="text-xs text-ink/50">可在下方列表查看每篇具体内容</div>
      </div>

      <div className="mt-5 h-[260px] w-full">
        {!mounted ? (
          <div className="h-full w-full rounded-2xl border border-cardBorder bg-paper/40" />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 18, left: 6, bottom: 6 }}>
            <CartesianGrid stroke="rgba(27,27,27,0.10)" strokeDasharray="4 6" />
            <XAxis
              dataKey="month"
              tick={{ fill: "rgba(27,27,27,0.65)", fontSize: 12 }}
              axisLine={{ stroke: "rgba(27,27,27,0.18)" }}
              tickLine={{ stroke: "rgba(27,27,27,0.18)" }}
            />
            <YAxis
              tick={{ fill: "rgba(27,27,27,0.65)", fontSize: 12 }}
              axisLine={{ stroke: "rgba(27,27,27,0.18)" }}
              tickLine={{ stroke: "rgba(27,27,27,0.18)" }}
              allowDecimals={false}
            />
            <Tooltip
              formatter={tooltipFormatter}
              contentStyle={{
                borderRadius: 16,
                border: "1px solid rgba(27,27,27,0.12)",
                background: "rgba(255,255,255,0.92)",
                boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
              }}
              labelStyle={{ color: "rgba(27,27,27,0.75)", fontSize: 12 }}
              itemStyle={{ color: "rgba(27,27,27,0.75)", fontSize: 12 }}
            />
            <Legend />

            <Line
              type="monotone"
              dataKey="cumulative"
              name="累计发文"
              stroke="#111827"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="posts"
              name="当月发文"
              stroke="#2563eb"
              strokeWidth={2}
              dot={{ r: 3 }}
            />

            <Line type="monotone" dataKey="algorithm" name="算法" stroke="#059669" dot={false} />
            <Line type="monotone" dataKey="research" name="科研" stroke="#6366f1" dot={false} />
            <Line type="monotone" dataKey="diary" name="日记" stroke="#d97706" dot={false} />
          </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

