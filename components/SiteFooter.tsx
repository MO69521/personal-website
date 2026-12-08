import Link from "next/link";
import { BackToTop, CopyEmail } from "@/components/FooterActions";
import { mailHref, nav, profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="site-foot">
      <section className="contact-panel" id="contact" aria-labelledby="contact-title" data-warp>
        <div className="contact-text">
          <h2 id="contact-title">一起做点什么</h2>
          <p>工作机会、项目合作，或者只是想聊聊设计和 AI，都可以写信给我。</p>
        </div>
        <div className="contact-actions">
          <a className="contact-mail" href={mailHref}>{profile.email}</a>
          <div className="contact-buttons">
            <a className="pill pill-primary" href={mailHref}>写邮件给我</a>
            <CopyEmail email={profile.email} />
          </div>
        </div>
      </section>
      <div className="foot-row">
        <span>© 2026 {profile.name} · {profile.latin}</span>
        <nav aria-label="页脚导航">
          {nav.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <BackToTop />
      </div>
    </footer>
  );
}
