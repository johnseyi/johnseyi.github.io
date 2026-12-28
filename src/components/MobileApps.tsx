import { mobileApps } from "../data/projects";
import { DiagramPreview } from "./Diagrams";
import Icon from "./Icon";
import { ScreenshotFrame, SectionHeading } from "./Shared";

export default function MobileApps() {
  return (
    <section id="apps" aria-labelledby="apps-title" className="shell section">
      <SectionHeading
        id="apps-title"
        title="Mobile applications"
        lead="Three apps for three kinds of user, built for the phones and networks they really have."
      />
      <ul className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
        {mobileApps.map((app) => (
          <li key={app.name}>
            <div className={`flex items-start justify-center overflow-hidden rounded-xl border border-line bg-surface-2 ${
                app.shot ? "h-88 px-6 pt-10" : app.diagram ? "h-88 p-5" : "h-48 px-6 pt-10 md:h-88"
              }`}>
              {app.shot ? (
                <ScreenshotFrame shot={app.shot} className="w-52" />
              ) : app.diagram ? (
                <DiagramPreview id={app.diagram} />
              ) : (
                <p className="flex max-w-[24ch] flex-col items-center gap-3 self-center pb-10 text-center text-[0.9375rem] text-muted">
                  <Icon name="lock" size={28} className="text-accent" />
                  Internal app. I can walk through it in an interview.
                </p>
              )}
            </div>
            <h3 className="mt-6 text-xl font-semibold">{app.name}</h3>
            <p className="mt-1 text-[0.9375rem] text-muted">{app.platform}</p>
            <dl className="mt-5 space-y-3 text-[0.9375rem]">
              {[
                ["What I built", app.built],
                [app.detail.label, app.detail.text],
                ["Key decision", app.decision],
                ["Availability", app.availability],
              ].map(([label, text]) => (
                <div key={label}>
                  <dt className="font-medium">{label}</dt>
                  <dd className="text-muted">{text}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
}
