"use client";

import { useEffect, useRef, useState } from "react";

const projects = [
  { no: "01", title: "MOTION / LAB", type: "INTERACTIVE WEB", color: "acid" },
  { no: "02", title: "SIGNAL / 24", type: "DIGITAL EXPERIENCE", color: "orange" },
  { no: "03", title: "SLOW / FORM", type: "CREATIVE DIRECTION", color: "violet" },
];

export default function Home() {
  const [time, setTime] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateTime = () =>
      setTime(
        new Intl.DateTimeFormat("zh-CN", {
          timeZone: "Asia/Shanghai",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    updateTime();
    const timer = window.setInterval(updateTime, 30_000);
    const move = (event: PointerEvent) => {
      if (cursor.current) {
        cursor.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      }
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <main>
      <div className="cursor" ref={cursor} aria-hidden="true" />
      <header className="nav">
        <a className="brand" href="#top" aria-label="MO 首页">
          MO<span className="brand-dot">●</span>
        </a>
        <div className="nav-center">独立创意开发者 · 上海 {time}</div>
        <button
          className="menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label="切换菜单"
        >
          <span>{menuOpen ? "关闭" : "菜单"}</span>
          <span className="menu-icon">{menuOpen ? "×" : "↗"}</span>
        </button>
      </header>

      <div className={`menu-panel ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <nav>
          <a href="#work" onClick={() => setMenuOpen(false)}>01 / 作品</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>02 / 关于</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>03 / 联系</a>
        </nav>
      </div>

      <section className="hero" id="top">
        <p className="eyebrow reveal">DESIGN × CODE × MOTION</p>
        <h1 className="hero-title" aria-label="让想法动起来">
          <span className="line"><span>让想法</span></span>
          <span className="line line-offset"><span>动<span className="spark">✦</span>起来</span></span>
        </h1>
        <div className="hero-bottom reveal delay-2">
          <p>我为有野心的品牌与产品，打造<br />有性格、能生长的数字体验。</p>
          <a className="round-link" href="#work" aria-label="查看精选作品">向下<br />探索 <span>↓</span></a>
        </div>
        <div className="orb orb-one" aria-hidden="true"><span>PLAY</span></div>
        <div className="orbit-line" aria-hidden="true" />
      </section>

      <section className="ticker" aria-label="服务范围">
        <div className="ticker-track">
          <span>CREATIVE DEVELOPMENT</span><i>✦</i><span>INTERACTION DESIGN</span><i>✦</i>
          <span>DIGITAL EXPERIENCES</span><i>✦</i><span>CREATIVE DEVELOPMENT</span><i>✦</i>
        </div>
      </section>

      <section className="manifesto" id="about">
        <div className="section-index">01 — PHILOSOPHY</div>
        <p className="manifesto-copy">
          不只把页面<span className="word-pill">做出来</span>，更让每一次滚动、悬停和点击都成为品牌叙事的一部分。
        </p>
        <div className="manifesto-note">
          <span>从策略到上线</span>
          <p>视觉、交互与技术在同一个节奏里发生。少一点模板感，多一点让人记住的瞬间。</p>
        </div>
      </section>

      <section className="work" id="work">
        <div className="work-heading">
          <div className="section-index">02 — SELECTED WORK</div>
          <h2>精选<span>作品</span></h2>
          <p>一些关于品牌、界面与动态叙事的实验。</p>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <a className={`project-card ${project.color}`} href="#contact" key={project.no}>
              <div className="project-meta"><span>{project.no}</span><span>{project.type}</span></div>
              <div className="project-art" aria-hidden="true">
                <span className="shape shape-a" />
                <span className="shape shape-b" />
                <span className="shape shape-c" />
              </div>
              <h3>{project.title}</h3>
              <span className="project-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="services">
        <div className="section-index">03 — WHAT I DO</div>
        <div className="service-list">
          <div><span>01</span><h3>创意开发</h3><p>把大胆的视觉概念变成流畅、可靠的线上体验。</p></div>
          <div><span>02</span><h3>交互设计</h3><p>为复杂信息建立直觉清晰，又充满细节的交互系统。</p></div>
          <div><span>03</span><h3>数字叙事</h3><p>用排版、节奏与动效，让品牌故事自然地向前推进。</p></div>
        </div>
      </section>

      <footer id="contact">
        <div className="footer-kicker">有个有趣的想法？</div>
        <h2>LET&apos;S MAKE<br /><span>IT MOVE.</span></h2>
        <a className="contact-button" href="mailto:hello@example.com">开始聊聊 <span>↗</span></a>
        <div className="footer-bottom">
          <span>© 2026 MO STUDIO</span>
          <span>SHANGHAI · AVAILABLE WORLDWIDE</span>
          <a href="#top">回到顶部 ↑</a>
        </div>
      </footer>
    </main>
  );
}
