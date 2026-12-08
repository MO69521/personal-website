import type { Metadata } from "next";
import { Unbounded } from "next/font/google";
import { headers } from "next/headers";
import { Aurora } from "@/components/Aurora";
import { ScrollWarp } from "@/components/ScrollWarp";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const display = Unbounded({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const title = "陈蓝翔 — UI/UX 设计师";
  const description = "陈蓝翔，UI/UX 设计师，7 年界面设计经验，做过教育、汽车、AI 工具和阅读 App。这里有作品、经历和几个能直接点的交互小实验。";

  return {
    title: { default: title, template: "%s — 陈蓝翔" },
    description,
    icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
    openGraph: { title, description, type: "website", images: [{ url: `${origin}/og.png`, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: [`${origin}/og.png`] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className={display.variable} id="top">
        <Aurora />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <ScrollWarp />
      </body>
    </html>
  );
}
