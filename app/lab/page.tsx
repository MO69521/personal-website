import type { Metadata } from "next";
import { FerryApp, LedgerApp, MedsApp, StatesDemo } from "@/components/prototypes";
import { experiments } from "@/content/lab";

export const metadata: Metadata = {
  title: "小实验",
  description: "陈蓝翔工作之外用代码做的几个交互小样：轮渡买票、记账、吃药提醒和按钮的八种状态，都能直接点。",
};

const demos = { ferry: FerryApp, ledger: LedgerApp, meds: MedsApp, states: StatesDemo };

export default function LabPage() {
  return (
    <>
      <section className="page-head" aria-labelledby="lab-title">
        <h1 id="lab-title">小实验</h1>
        <p>工作之外，用代码做的几个交互小样。它们不是商业项目，每一个都可以直接点。</p>
      </section>
      {experiments.map((x, i) => {
        const Demo = demos[x.id];
        return (
          <section key={x.id} id={x.id} className={`lab-row ${i % 2 ? "is-flipped" : ""}`} aria-labelledby={`${x.id}-title`}>
            <div className={`lab-stage ${x.id === "states" ? "is-states" : ""}`} data-warp>
              <Demo />
            </div>
            <div className="lab-text" data-warp>
              <h2 id={`${x.id}-title`}>{x.title}</h2>
              <p className="lab-lead">{x.line}</p>
              <dl>
                <dt>想试什么</dt><dd>{x.idea}</dd>
                <dt>怎么玩</dt><dd>{x.play}</dd>
              </dl>
            </div>
          </section>
        );
      })}
    </>
  );
}
