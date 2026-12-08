"use client";

import { useEffect, useRef, useState } from "react";
import { scrollToId } from "@/components/scroll";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("复制这个邮箱地址", email);
    }
  };

  return (
    <button className={`pill pill-soft ${copied ? "is-done" : ""}`} type="button" onClick={copy}>
      <span aria-live="polite">{copied ? "已复制" : "复制邮箱"}</span>
    </button>
  );
}

export function BackToTop() {
  return (
    <a href="#top" onClick={(e) => { e.preventDefault(); scrollToId("top"); }}>
      回到顶部
    </a>
  );
}
