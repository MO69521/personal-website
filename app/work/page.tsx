import type { Metadata } from "next";
import { WorkGrid } from "@/components/WorkGrid";

export const metadata: Metadata = {
  title: "作品",
  description: "陈蓝翔近几年的设计项目：阅读 App 主题实验、AI 短剧创作工具、教育智能体、汽车榜单视觉体系和 AI Coding 动效。",
};

export default function WorkPage() {
  return (
    <>
      <section className="page-head" aria-labelledby="work-title">
        <h1 id="work-title">作品</h1>
        <p>这几年做过的项目，从近到远排。点开每一个，可以看背景、我做了什么和结果。</p>
      </section>
      <WorkGrid />
    </>
  );
}
