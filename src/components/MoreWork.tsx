import { additionalProjects } from "../data/projects";
import { AccessLinks, SectionHeading } from "./Shared";

export default function MoreWork() {
  const pictured = additionalProjects.filter((p) => p.image);
  const listed = additionalProjects.filter((p) => !p.image);
  return (
    <section id="more-work" aria-labelledby="more-work-title" className="border-t border-line">
      <div className="shell section">
        <SectionHeading id="more-work-title" title="More projects" lead="Client, nonprofit and hackathon work, labelled by type." />
        <ul className="grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {pictured.map((p) => (
            <li key={p.name}>
              <img
                src={p.image}
                alt={`${p.name} home screen`}
                width={720}
                height={450}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-lg border border-line"
              />
              <p className="mt-5 text-sm text-accent">{p.kind}</p>
              <h3 className="mt-1 text-xl font-semibold">{p.name}</h3>
              <p className="mt-2 text-muted">{p.what}</p>
              <p className="mt-3 mb-2 font-mono text-[0.8125rem] text-muted">{p.stack}</p>
              <AccessLinks access={p.access} context={p.name} />
            </li>
          ))}
        </ul>
        <ul className="mt-16">
          {listed.map((p) => (
            <li key={p.name} className="grid gap-x-10 gap-y-2 border-t border-line py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_11rem]">
              <div>
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-0.5 text-sm text-accent">{p.kind}</p>
              </div>
              <div>
                <p className="max-w-[60ch] text-muted">{p.what}</p>
                <p className="mt-2 font-mono text-[0.8125rem] text-muted">{p.stack}</p>
              </div>
              <AccessLinks access={p.access} context={p.name} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
