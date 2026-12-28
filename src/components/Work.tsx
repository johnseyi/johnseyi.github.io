import { projects } from "../data/projects";
import type { CaseStudy, Project } from "../data/types";
import Diagram from "./Diagrams";
import Icon from "./Icon";
import { AccessLinks, ScreenshotFrame, SectionHeading } from "./Shared";

const caseStudyParts: [keyof CaseStudy, string][] = [
  ["problem", "Business problem"],
  ["constraints", "Constraints"],
  ["responsibility", "My responsibility"],
  ["decision", "Engineering decision"],
  ["implementation", "Implementation"],
  ["tradeOffs", "Trade-offs"],
  ["evidence", "Evidence"],
];

function CaseStudyDetails({ project }: { project: Project }) {
  return (
    <details className="group mt-10 border-y border-line">
      <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-3 font-medium hover:text-accent">
        <span>
          Read the case study<span className="sr-only">: {project.name}</span>
        </span>
        <Icon name="plus" size={20} className="transition-transform duration-200 group-open:rotate-45" />
      </summary>
      <div className="pt-4 pb-10">
        <dl className="gap-x-14 md:columns-2">
          {caseStudyParts.map(([key, label]) => {
            const value = project.caseStudy[key];
            return (
              <div key={key} className={`mb-8 break-inside-avoid ${key === "decision" ? "border-l-2 border-accent pl-5" : ""}`}>
                <dt className="font-semibold">{label}</dt>
                <dd className="mt-2 max-w-[60ch] text-muted">
                  {typeof value === "string" ? (
                    value
                  ) : (
                    <ul className="list-disc space-y-2 pl-5 marker:text-accent">
                      {value.map((v) => (
                        <li key={v}>{v}</li>
                      ))}
                    </ul>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
        {project.shot && project.diagram && <Diagram id={project.diagram} className="mt-4" />}
      </div>
    </details>
  );
}

function Entry({ project }: { project: Project }) {
  const phone = project.shot?.frame === "phone";
  return (
    <article id={project.id} aria-labelledby={`${project.id}-title`} className="border-t border-line-strong pt-8 sm:pt-10">
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
        <div>
          <p className="text-[0.9375rem] text-muted">{project.category}</p>
          <h3 id={`${project.id}-title`} className="mt-1 text-[clamp(1.625rem,3.2vw,2.25rem)] font-semibold">
            {project.name}
          </h3>
        </div>
        <p className="flex items-center gap-2 text-sm font-medium">
          <span aria-hidden="true" className="size-2 flex-none rounded-full bg-accent" />
          <span className="sr-only">Status: </span>
          {project.status}
        </p>
      </div>

      <div className={`mt-8 grid gap-10 lg:gap-14 ${phone ? "md:grid-cols-[minmax(0,1fr)_19rem]" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]"}`}>
        <div>
          <p className="max-w-[46ch] text-xl leading-snug font-medium">{project.summary}</p>
          <p className="mt-4 text-[0.9375rem] text-muted">
            <span className="block font-medium text-ink">{project.role}</span>
            <span className="block">{project.engagement}</span>
            <span className="block">{project.period}</span>
          </p>

          <h4 className="mt-7 font-semibold">The challenge</h4>
          <p className="mt-1.5 max-w-[58ch] text-muted">{project.challenge}</p>

          <h4 className="mt-6 font-semibold">What I did</h4>
          <ul className="mt-1.5 max-w-[58ch] list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
            {project.contribution.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>

          <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4">
            {project.evidence.map((e) => (
              <div key={e.label} className="flex flex-col-reverse justify-end">
                <dt className="text-sm text-muted">{e.label}</dt>
                <dd className="text-xl font-semibold tracking-tight">{e.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {project.shot ? (
          <figure className={phone ? "mx-auto w-full max-w-56 md:max-w-60" : ""}>
            <ScreenshotFrame shot={project.shot} sizes="(min-width: 75rem) 580px, 92vw" />
            <figcaption className="mt-4 text-sm text-muted">{project.shot.caption}</figcaption>
          </figure>
        ) : (
          project.diagram && <Diagram id={project.diagram} className="self-start" />
        )}
      </div>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-2 lg:gap-14">
        <p className="font-mono text-[0.8125rem] leading-relaxed text-muted">
          <span className="sr-only">Technologies: </span>
          {project.stack.join(", ")}
        </p>
        <AccessLinks access={project.access} context={project.name} />
      </div>

      <CaseStudyDetails project={project} />
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="shell section">
      <SectionHeading
        id="work-title"
        title="Selected work"
        lead="Four systems I've built or am building now. Each has a short summary, with the full case study underneath."
      />
      <div className="space-y-20 sm:space-y-28">
        {projects.map((p) => (
          <Entry key={p.id} project={p} />
        ))}
      </div>
    </section>
  );
}
