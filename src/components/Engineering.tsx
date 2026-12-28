import { decisions, practices } from "../data/engineering";
import Diagram from "./Diagrams";
import { SectionHeading } from "./Shared";

// The id "how" is kept from the previous site, so older links still work. The same goes for "stack" in Skills.
export default function Engineering() {
  return (
    <section id="how" aria-labelledby="how-title" className="border-y border-line bg-surface">
      <div className="shell section">
        <SectionHeading
          id="how-title"
          title="Engineering decisions"
          lead="Three problems from my work, the choice I made for each, and what that choice costs."
        />
        <div className="space-y-20">
          {decisions.map((d) => (
            <article key={d.title}>
              <div className="grid gap-x-14 gap-y-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <div>
                  <h3 className="text-[clamp(1.375rem,2.4vw,1.75rem)] font-semibold">{d.title}</h3>
                  <p className="mt-2 text-[0.9375rem] text-muted">{d.project}</p>
                </div>
                <div className="max-w-[62ch]">
                  <p>{d.body}</p>
                  <p className="mt-3 text-muted">
                    <span className="font-medium text-ink">The cost: </span>
                    {d.tradeOff}
                  </p>
                </div>
              </div>
              <Diagram id={d.diagram} className="mt-7" />
            </article>
          ))}
        </div>
        <ul className="mt-20 grid gap-10 border-t border-line pt-10 md:grid-cols-3">
          {practices.map((p) => (
            <li key={p.title}>
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
