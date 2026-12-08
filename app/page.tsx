import Image from "next/image";
import Link from "next/link";
import { LabPreview } from "@/components/LabPreview";
import { WorkCard } from "@/components/WorkCard";
import { profile } from "@/content/profile";
import { featuredWorks, works } from "@/content/works";

export default function Home() {
  return (
    <>
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="hero-text">
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-lead">{profile.tagline}</p>
          <div className="hero-actions">
            <Link className="pill pill-primary" href="/work">看作品</Link>
            <Link className="pill pill-soft" href="/about">关于我</Link>
          </div>
        </div>
        <dl className="hero-facts">
          {profile.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <figure className="hero-portrait">
          <div className="portrait-frame">
            <Image src={profile.portrait} alt={profile.portraitAlt} fill unoptimized priority sizes="(max-width: 760px) 100vw, 34vw" />
          </div>
          <figcaption><b>现在</b>{profile.now}</figcaption>
        </figure>
      </section>

      <section className="home-intro section" aria-labelledby="intro-title">
        <h2 id="intro-title" data-warp>个人简介</h2>
        <div className="intro-body" data-warp>
          <p className="intro-lead">{profile.intro}</p>
          <Link className="text-link" href="/about">更多关于我</Link>
        </div>
        <ul className="strengths">
          {profile.strengths.map((s) => (
            <li key={s.title} data-warp>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="featured-title">
        <div className="section-head" data-warp>
          <h2 id="featured-title">作品推荐</h2>
          <Link className="text-link" href="/work">全部 {works.length} 个作品</Link>
        </div>
        <div className="featured-grid">
          {featuredWorks.map((work) => <WorkCard key={work.slug} work={work} />)}
        </div>
      </section>

      <section className="section" aria-labelledby="career-title">
        <div className="section-head" data-warp>
          <h2 id="career-title">工作经历</h2>
          <Link className="text-link" href="/about#career">详细经历</Link>
        </div>
        <ol className="timeline" data-warp>
          {profile.experience.map((e, i) => (
            <li key={e.company} className={i === 0 ? "is-now" : undefined}>
              <span className="timeline-dot" aria-hidden="true" />
              <p className="timeline-when">{e.period}</p>
              <h3>{e.company}</h3>
              <p className="timeline-role">{e.role}</p>
              <p className="timeline-summary">{e.summary}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="lab-title">
        <div className="section-head" data-warp>
          <div>
            <h2 id="lab-title">小实验</h2>
            <p>工作之外用代码做的交互小样，每一个都能直接点。</p>
          </div>
          <Link className="text-link" href="/lab">去玩一下</Link>
        </div>
        <LabPreview />
      </section>
    </>
  );
}
