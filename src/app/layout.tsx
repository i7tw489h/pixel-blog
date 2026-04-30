import type { Metadata } from "next";
import { Noto_Sans_SC, Press_Start_2P } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";

const bodyFont = Noto_Sans_SC({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const pixelFont = Press_Start_2P({
  variable: "--font-pixel",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: "像素漫画风个人博客",
    template: "%s · 像素漫画风个人博客",
  },
  description: "像素漫画风极简自留地：算法、科研、日记与成长轨迹。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${bodyFont.variable} ${pixelFont.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-paper text-ink"
        suppressHydrationWarning
      >
        <SiteHeader />
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
