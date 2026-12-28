import { experience } from "../data/experience";
import { SectionHeading } from "./Shared";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-y border-line bg-surface">
      <div className="shell section">
        <SectionHeading
          id="experience-title"
          title="Experience"
          lead="Okelcor is my full-time role. The other work runs alongside it and is grouped by type."
        />
        <div className="space-y-12">
          {experience.map((group) => (
            <div key={group.label} className="grid gap-x-12 gap-y-5 border-t border-line pt-6 lg:grid-cols-[13rem_minmax(0,1fr)]">
              <h3 className="text-[0.9375rem] font-medium tracking-normal text-accent">{group.label}</h3>
              <ul className="space-y-10">
                {group.roles.map((r) => (
                  <li key={r.company} className="grid gap-x-10 gap-y-3 md:grid-cols-[minmax(0,1fr)_13rem]">
                    <div>
                      <h4 className="text-xl font-semibold">{r.company}</h4>
                      <p className="mt-1 font-medium">
                        {r.title}
                        {r.type && <span className="text-muted"> · {r.type}</span>}
                      </p>
                      <ul className="mt-3 max-w-[64ch] list-disc space-y-1.5 pl-5 text-muted marker:text-line-strong">
                        {r.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                      {r.href && (
                        <a href={r.href} className="link mt-3 text-[0.9375rem]">
                          See the project<span className="sr-only">: {r.company}</span>
                        </a>
                      )}
                    </div>
                    <p className="text-[0.9375rem] text-muted max-md:order-first md:text-right">
                      <span className="block font-medium text-ink">{r.period}</span>
                      {r.location}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
