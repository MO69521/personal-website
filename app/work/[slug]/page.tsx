import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWork, works } from "@/content/works";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const work = getWork((await params).slug);
  return work ? { title: work.title, description: work.summary } : {};
}

export default async function WorkDetail({ params }: Props) {
  const work = getWork((await params).slug);
  if (!work) notFound();

  const index = works.indexOf(work);
  const prev = works[(index - 1 + works.length) % works.length];
  const next = works[(index + 1) % works.length];

  return (
    <article className="detail">
      <nav className="crumbs" aria-label="位置">
        <Link href="/work">作品</Link>
        <span aria-hidden="true">/</span>
        <span>{work.client}</span>
      </nav>

      <header className="detail-head">
        <h1>{work.title}</h1>
        <p className="detail-summary">{work.summary}</p>
        <dl className="detail-meta">
          <div><dt>公司</dt><dd>{work.client}</dd></div>
          <div><dt>时间</dt><dd>{work.period}</dd></div>
          <div><dt>角色</dt><dd>{work.role}</dd></div>
          <div><dt>类型</dt><dd>{work.kind}</dd></div>
        </dl>
      </header>

      <div className="detail-cover">
        <Image src={work.cover} alt={work.coverAlt} fill unoptimized priority sizes="100vw" />
      </div>

      <ul className="detail-results" aria-label="结果">
        {work.results.map((r) => (
          <li key={r.label} data-warp>
            <b>{r.value}</b>
            <span>{r.label}</span>
          </li>
        ))}
      </ul>

      {work.sections.map((section) => (
        <section key={section.title} className="detail-section" aria-label={section.title}>
          <h2 data-warp>{section.title}</h2>
          <div className="detail-body" data-warp>
            {section.body.map((p) => <p key={p}>{p}</p>)}
          </div>
          {section.image ? (
            <figure className="detail-figure" data-warp>
              <div className="detail-figure-img">
                <Image src={section.image.src} alt={section.image.alt} fill unoptimized sizes="(max-width: 1100px) 100vw, 66vw" />
              </div>
              <figcaption>{section.image.caption}</figcaption>
            </figure>
          ) : null}
        </section>
      ))}

      <nav className="detail-pager" aria-label="更多作品">
        {[{ work: prev, label: "上一个" }, { work: next, label: "下一个" }].map(({ work: w, label }) => (
          <Link key={label} className={`pager-card ${label === "下一个" ? "is-next" : ""}`} href={`/work/${w.slug}`} data-warp>
            <span className="pager-thumb">
              <Image src={w.cover} alt="" fill unoptimized sizes="160px" />
            </span>
            <span className="pager-text">
              <small>{label}</small>
              <b>{w.title}</b>
            </span>
          </Link>
        ))}
      </nav>
      <p className="detail-back"><Link className="text-link" href="/work">回到全部作品</Link></p>
    </article>
  );
}
