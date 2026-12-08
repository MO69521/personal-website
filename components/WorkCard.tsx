import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/content/works";

export function WorkCard({ work, wide = false, priority = false }: { work: Work; wide?: boolean; priority?: boolean }) {
  return (
    <Link className={`work-card ${wide ? "is-wide" : ""}`} href={`/work/${work.slug}`} data-warp>
      <div className="work-cover">
        <Image
          src={work.cover}
          alt={work.coverAlt}
          fill
          unoptimized
          priority={priority}
          sizes={wide ? "(max-width: 760px) 100vw, 60vw" : "(max-width: 760px) 100vw, 50vw"}
        />
      </div>
      <div className="work-info">
        <p className="work-kind">{work.kind}</p>
        <h3>{work.title}</h3>
        {wide ? <p className="work-summary">{work.summary}</p> : null}
        <p className="work-highlight">{work.highlight}</p>
        <p className="work-meta">{work.client} · {work.period}</p>
      </div>
    </Link>
  );
}
