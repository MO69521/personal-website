"use client";

import { useEffect, useState } from "react";

const projects = [
  { id: "01", title: "BLUE HOUR", category: "品牌视觉 · 2026", className: "project-blue" },
  { id: "02", title: "OBJECT / 07", category: "编辑设计 · 2025", className: "project-silver" },
  { id: "03", title: "TIDAL TYPE", category: "数字体验 · 2025", className: "project-cyan" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat("zh-CN", {
      hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Shanghai",
    }).format(new Date()));
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main id="top">
      <header className="site-header">
        <a href="#top" className="wordmark" aria-label="CHEN MO 首页">CHEN MO<sup>®</sup></a>
        <div className="header-meta">独立视觉设计师<br />上海 · {time}</div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>
          {menuOpen ? "关闭" : "导航"}<span>{menuOpen ? "×" : "+"}</span>
        </button>
      </header>

      <aside className={`menu-drawer ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <nav>
          <a href="#work" onClick={() => setMenuOpen(false)}><span>01</span>作品</a>
          <a href="#about" onClick={() => setMenuOpen(false)}><span>02</span>关于</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}><span>03</span>联系</a>
        </nav>
        <p>CHEN MO / 陈蓝翔<br />Visual Designer</p>
      </aside>

      <section className="hero">
        <div className="hero-label">PORTFOLIO / 2026</div>
        <div className="hero-name">
          <span>CHEN</span>
          <span>MO</span>
        </div>
        <div className="hero-info">
          <p className="cn-name">陈蓝翔</p>
          <p>以视觉系统、品牌设计与数字体验，<br />建立清晰而持久的品牌表达。</p>
        </div>
        <div className="blue-object" aria-hidden="true">
          <div className="blue-object-core" />
          <span>CM</span>
        </div>
        <a href="#work" className="scroll-hint">SCROLL TO VIEW <span>↓</span></a>
      </section>

      <section className="statement" id="about">
        <div className="section-no">01 / ABOUT</div>
        <p className="statement-lead">
          我是陈蓝翔，以 <em>CHEN MO</em> 的名字进行设计实践。
        </p>
        <div className="statement-detail">
          <p>关注品牌在不同媒介中的一致性，也在意每个细节传递出的情绪。我的工作横跨视觉识别、编辑设计与数字界面。</p>
          <div className="capabilities"><span>视觉识别</span><span>品牌策略</span><span>数字设计</span><span>艺术指导</span></div>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="work-intro">
          <div className="section-no">02 / SELECTED WORK</div>
          <h2>精选项目</h2>
          <span>2024 — 2026</span>
        </div>
        <div className="projects">
          {projects.map((project) => (
            <a href="#contact" className="project" key={project.id}>
              <div className={`project-visual ${project.className}`}>
                <span className="project-mark">{project.id}</span>
                <div className="art-circle" />
                <div className="art-type">CM</div>
              </div>
              <div className="project-caption">
                <h3>{project.title}</h3>
                <span>{project.category}</span>
                <b>↗</b>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="approach">
        <div className="section-no">03 / APPROACH</div>
        <div className="approach-grid">
          <p>好的设计不是装饰，<br />而是一套准确的秩序。</p>
          <ol>
            <li><span>01</span><b>理解</b><small>从品牌目标与真实语境出发</small></li>
            <li><span>02</span><b>构建</b><small>把策略转化成可延展的视觉系统</small></li>
            <li><span>03</span><b>落地</b><small>让每个接触点保持一致与清晰</small></li>
          </ol>
        </div>
      </section>

      <footer id="contact">
        <div className="footer-top">
          <span>04 / CONTACT</span>
          <span>接受 2026 年新项目</span>
        </div>
        <p>一起创造<br /><strong>清晰而难忘</strong><br />的设计。</p>
        <a href="mailto:hello@example.com" className="email-link">HELLO@EXAMPLE.COM <span>↗</span></a>
        <div className="footer-bottom">
          <span>CHEN MO / 陈蓝翔</span>
          <span>© 2026 ALL RIGHTS RESERVED</span>
          <a href="#top">TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}
