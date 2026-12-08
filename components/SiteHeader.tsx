"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { scrollToId } from "@/components/scroll";
import { nav, profile } from "@/content/profile";

export function SiteHeader() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const close = () => setOpenOn(null);
  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpenOn(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-bar ${open ? "is-open" : ""}`}>
      <Link className="wordmark" href="/" onClick={close}>
        {profile.name}<span>{profile.latin}</span>
      </Link>
      <nav id="site-nav" aria-label="主导航">
        {nav.map((link) => (
          <Link key={link.href} href={link.href} aria-current={isCurrent(link.href) ? "page" : undefined} onClick={close}>
            {link.label}
          </Link>
        ))}
      </nav>
      <a
        className="pill pill-primary bar-cta"
        href="#contact"
        onClick={(e) => { e.preventDefault(); close(); scrollToId("contact"); }}
      >
        联系我
      </a>
      <button
        className="menu-btn"
        type="button"
        aria-expanded={open}
        aria-controls="site-nav"
        aria-label={open ? "关闭菜单" : "打开菜单"}
        onClick={() => setOpenOn(open ? null : pathname)}
      >
        <i /><i />
      </button>
    </header>
  );
}
