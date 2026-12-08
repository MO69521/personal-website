import Link from "next/link";
import { FerryApp, LedgerApp, MedsApp } from "@/components/prototypes";
import { experiments } from "@/content/lab";

const apps = { ferry: FerryApp, ledger: LedgerApp, meds: MedsApp };

export function LabPreview() {
  return (
    <div className="lab-cards">
      {experiments.map((x) => {
        if (x.id === "states") return null;
        const App = apps[x.id];
        return (
          <article key={x.id} className="lab-card" data-warp>
            <div className="lab-card-text">
              <h3><Link href={`/lab#${x.id}`}>{x.short}</Link></h3>
              <p>{x.teaser}</p>
            </div>
            <div className="lab-thumb" aria-hidden="true" inert>
              <App />
            </div>
          </article>
        );
      })}
    </div>
  );
}
