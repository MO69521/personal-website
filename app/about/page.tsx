import type { Metadata } from "next";
import Image from "next/image";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "关于",
  description: "陈蓝翔，UI/UX 设计师：工作经历、做设计的方式、擅长的方向和常用工具。",
};

export default function AboutPage() {
  const { education } = profile;
  return (
    <>
      <section className="about-head" aria-labelledby="about-title">
        <figure className="about-portrait">
          <div className="portrait-frame">
            <Image src={profile.portrait} alt={profile.portraitAlt} fill unoptimized priority sizes="(max-width: 760px) 100vw, 40vw" />
          </div>
        </figure>
        <div className="about-intro">
          <h1 id="about-title">关于我</h1>
          {profile.bio.map((p) => <p key={p}>{p}</p>)}
          <dl className="about-facts">
            <div><dt>经验</dt><dd>7 年 UI/UE 设计</dd></div>
            <div><dt>专业</dt><dd>{education.major}</dd></div>
            <div><dt>现在</dt><dd>{profile.now}</dd></div>
          </dl>
        </div>
      </section>

      <section className="section" id="career" aria-labelledby="career-title">
        <h2 className="section-title" id="career-title" data-warp>工作经历</h2>
        <ol className="career-list">
          {profile.experience.map((e) => (
            <li key={e.company} data-warp>
              <div className="career-head">
                <h3>{e.company}</h3>
                <p className="career-when">{e.period}</p>
                <p className="career-role">{e.role}</p>
              </div>
              <ul>
                {e.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="process-title">
        <h2 className="section-title" id="process-title" data-warp>我怎么做设计</h2>
        <ol className="process-steps">
          {profile.process.map((step) => (
            <li key={step.title} data-warp>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="skills-title">
        <h2 className="section-title" id="skills-title" data-warp>擅长与工具</h2>
        <div className="skills-grid">
          <ul className="skill-list">
            {profile.strengths.map((s) => (
              <li key={s.title} data-warp>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ul>
          <div className="skills-side" data-warp>
            <h3>常用工具</h3>
            <ul className="tool-chips">
              {profile.tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
            <h3>教育</h3>
            <p>{education.school}<br />{education.major} · {education.degree}<br />{education.period}</p>
          </div>
        </div>
      </section>
    </>
  );
}
