"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/Container";
import { cn } from "@/lib/cn";

const nav = [
  { href: "/", label: "首页" },
  { href: "/bookroom", label: "书房" },
  { href: "/ai", label: "AI 对话" },
  { href: "/about", label: "关于我" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur">
      <Container className="h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="pixel text-sm tracking-tight">ASYNC · AREA</span>
          <span className="hidden sm:inline text-sm text-ink/70">
            像素漫画风自留地
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm transition",
                  active
                    ? "bg-ink text-paper"
                    : "text-ink/80 hover:bg-ink/5"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </Container>
    </header>
  );
}

