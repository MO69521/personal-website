"use client";

import { useEffect, useRef, useState } from "react";

function shanghaiMinutes() {
  const parts = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Shanghai" }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0) % 24;
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return h * 60 + m;
}

const clock = (mins: number) => `${String(Math.floor(mins / 60) % 24).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;

function useShanghaiMinutes() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setNow(shanghaiMinutes());
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);
  return now;
}

const routes = [
  { line: "东复线", a: "东昌路", b: "复兴东路", minutes: 8 },
  { line: "东金线", a: "东昌路", b: "金陵东路", minutes: 10 },
];

export function FerryApp() {
  const now = useShanghaiMinutes();
  const [route, setRoute] = useState(0);
  const [flip, setFlip] = useState(false);
  const [pick, setPick] = useState(0);
  const [paid, setPaid] = useState(false);
  const r = routes[route];
  const from = flip ? r.b : r.a;
  const to = flip ? r.a : r.b;
  let base = now === null ? 20 * 60 + 30 : Math.ceil((now + 1) / 15) * 15;
  const tomorrow = base > 22 * 60 || base < 7 * 60;
  if (tomorrow) base = 7 * 60;
  const times = [0, 1, 2].map((i) => base + i * 15);
  const choose = (fn: () => void) => { fn(); setPaid(false); };

  return (
    <div className="phone">
      <div className="screen ferry">
        <div className="app-top"><b>渡口</b><span>{now === null ? "--:--" : clock(now)}</span></div>
        <div className="seg" role="group" aria-label="选择航线">
          {routes.map((x, i) => (
            <button key={x.line} aria-pressed={route === i} onClick={() => choose(() => setRoute(i))}>{x.line}</button>
          ))}
        </div>
        <div className="ferry-route">
          <div><small>从</small><b>{from}</b></div>
          <button className="swap" onClick={() => choose(() => setFlip((f) => !f))} aria-label="交换起点和终点">⇅</button>
          <div><small>到</small><b>{to}</b></div>
        </div>
        <p className="app-label">{tomorrow ? "今天已停航，明早首班" : "接下来的班次"}</p>
        <div className="chips">
          {times.map((t, i) => (
            <button key={t} aria-pressed={pick === i} onClick={() => choose(() => setPick(i))}>{clock(t)}</button>
          ))}
        </div>
        <div className={`ticket ${paid ? "is-paid" : ""}`}>
          {paid ? (
            <>
              <div className="qr" aria-hidden="true">{Array.from({ length: 49 }, (_, i) => <i key={i} className={(i * 7 + route * 3 + pick) % 3 ? "" : "on"} />)}</div>
              <span>{clock(times[pick])} 开 · 刷码过闸</span>
            </>
          ) : (
            <>
              <span>{r.line} · 约 {r.minutes} 分钟</span>
              <b>¥2.00</b>
            </>
          )}
        </div>
        <button className="app-cta" onClick={() => setPaid((p) => !p)}>{paid ? "退回去重选" : "买这一班"}</button>
      </div>
    </div>
  );
}

const spends = [
  { label: "早餐", amount: 12 },
  { label: "咖啡", amount: 18 },
  { label: "地铁", amount: 4 },
  { label: "午饭", amount: 26 },
];

export function LedgerApp() {
  const [items, setItems] = useState<{ label: string; amount: number; id: number }[]>([{ label: "地铁", amount: 4, id: 0 }]);
  const seq = useRef(1);
  const add = (s: { label: string; amount: number }) => {
    const id = seq.current++;
    setItems((xs) => [{ ...s, id }, ...xs].slice(0, 8));
  };
  const budget = 80;
  const spent = items.reduce((s, x) => s + x.amount, 0);
  const left = budget - spent;
  return (
    <div className="phone">
      <div className={`screen ledger ${left < 0 ? "is-over" : ""}`}>
        <div className="app-top"><b>小满</b><span>今天</span></div>
        <p className="app-label">今天还能花</p>
        <b className="ledger-left">¥{left}</b>
        <div className="meter"><i style={{ width: `${Math.min(spent / budget, 1) * 100}%` }} /></div>
        <p className="ledger-note">{left < 0 ? "超了一点，明天少喝杯咖啡就回来了" : `预算 ¥${budget}，已花 ¥${spent}`}</p>
        <div className="pad">
          {spends.map((s) => (
            <button key={s.label} onClick={() => add(s)}>
              {s.label}<small>¥{s.amount}</small>
            </button>
          ))}
        </div>
        <ul className="ledger-list">
          {items.slice(0, 3).map((x) => <li key={x.id}><span>{x.label}</span><span>−¥{x.amount}</span></li>)}
        </ul>
        <button className="app-cta" onClick={() => setItems((xs) => xs.slice(1))} disabled={!items.length}>撤销上一笔</button>
      </div>
    </div>
  );
}

const meds = [
  { at: "08:00", name: "降压药", dose: "1 片，饭后" },
  { at: "12:30", name: "钙片", dose: "2 片，随餐" },
  { at: "20:00", name: "降糖药", dose: "1 片，饭前" },
];

export function MedsApp() {
  const now = useShanghaiMinutes();
  const [big, setBig] = useState(true);
  const [taken, setTaken] = useState<Record<number, string>>({ 0: "08:06" });
  return (
    <div className="phone">
      <div className={`screen meds ${big ? "is-big" : ""}`}>
        <div className="app-top">
          <b>慢慢</b>
          <button className="toggle" role="switch" aria-checked={big} onClick={() => setBig((b) => !b)}>大字<i /></button>
        </div>
        <ul>
          {meds.map((m, i) => (
            <li key={m.name} className={taken[i] ? "is-done" : ""}>
              <span className="meds-at">{m.at}</span>
              <b>{m.name}</b>
              <span className="meds-dose">{m.dose}</span>
              <button onClick={() => setTaken((t) => {
                const next = { ...t };
                if (next[i]) delete next[i]; else next[i] = now === null ? m.at : clock(now);
                return next;
              })}>
                {taken[i] ? `${taken[i]} 吃过了` : "我吃过了"}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const states = [
  { id: "default", label: "默认" },
  { id: "hover", label: "悬停" },
  { id: "pressed", label: "按下" },
  { id: "focus", label: "键盘聚焦" },
  { id: "loading", label: "加载中" },
  { id: "success", label: "成功" },
  { id: "disabled", label: "不可用" },
  { id: "error", label: "出错" },
];

const stateCopy: Record<string, string> = {
  default: "提交订单",
  hover: "提交订单",
  pressed: "提交订单",
  focus: "提交订单",
  loading: "正在提交",
  success: "已提交",
  disabled: "请先选座位",
  error: "网络断了，再试一次",
};

export function StatesDemo() {
  const [state, setState] = useState("default");
  const [live, setLive] = useState<"idle" | "loading" | "success">("idle");
  const run = () => {
    if (live !== "idle") return;
    setLive("loading");
    window.setTimeout(() => setLive("success"), 1300);
    window.setTimeout(() => setLive("idle"), 2900);
  };
  return (
    <div className="states-demo">
      <div className="state-picker" role="group" aria-label="切换按钮状态">
        {states.map((s) => (
          <button key={s.id} aria-pressed={state === s.id} onClick={() => setState(s.id)}>{s.label}</button>
        ))}
      </div>
      <div className="states-stage">
        <span className="demo-btn" data-state={state}>
          {state === "loading" && <i className="spin" />}
          {stateCopy[state]}
        </span>
        <button className="demo-btn demo-live" data-state={live === "idle" ? "default" : live} onClick={run}>
          {live === "loading" && <i className="spin" />}
          {live === "idle" ? "你来按一下" : live === "loading" ? "正在提交" : "已提交"}
        </button>
      </div>
    </div>
  );
}
