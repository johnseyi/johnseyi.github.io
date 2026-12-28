import { facts, profile } from "../data/profile";
import { shots } from "../data/projects";
import Icon from "./Icon";
import { CvButton, ScreenshotFrame } from "./Shared";

const contacts = [
  { icon: "mail", label: "Email me", href: `mailto:${profile.email}`, external: false },
  { icon: "github", label: "GitHub", href: profile.github, external: true },
  { icon: "linkedin", label: "LinkedIn", href: profile.linkedin, external: true },
] as const;

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="shell pt-10 pb-4 sm:pt-16 lg:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
        <div>
          <p className="flex gap-2 text-[0.9375rem] text-muted">
            <Icon name="pin" className="mt-0.5 text-accent" />
            <span>
              <span className="block">{profile.location}</span>
              <span className="block">{profile.availability}</span>
            </span>
          </p>

          <h1 id="hero-title" className="mt-6">
            <span className="block text-[clamp(2.625rem,6.4vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.045em]">
              {profile.name}
            </span>{" "}
            <span className="mt-3 block text-[clamp(1.25rem,2.6vw,1.75rem)] font-medium text-accent">{profile.role}</span>
          </h1>

          <p className="mt-6 max-w-[52ch] text-lg text-muted">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="btn btn-primary max-xs:grow max-xs:px-3.5">
              View selected work
              <Icon name="arrowDown" className="max-xs:hidden" />
            </a>
            <CvButton className="btn btn-secondary max-xs:grow max-xs:px-3.5" />
          </div>

          <ul className="mt-5 -ml-2 flex flex-wrap gap-x-2">
            {contacts.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="flex min-h-11 items-center gap-2 rounded-lg px-2 text-[0.9375rem] font-medium hover:text-accent"
                >
                  <Icon name={c.icon} />
                  {c.label}
                  {c.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <figure>
          <div className="relative pb-[12%]">
            <ScreenshotFrame shot={shots.okelcorHome} eager sizes="(min-width: 75rem) 530px, (min-width: 64rem) 44vw, 84vw" className="mr-[9%]" />
            <div className="absolute right-0 bottom-0 w-[25%]">
              <ScreenshotFrame shot={shots.partner} eager />
            </div>
          </div>
          <figcaption className="mt-4 text-sm text-muted">
            Okelcor's storefront and partner sales app. I'm the sole engineer on both.
          </figcaption>
        </figure>
      </div>

      <dl className="mt-14 grid gap-x-10 gap-y-6 border-t border-line pt-7 md:grid-cols-3">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="text-sm text-muted">{f.label}</dt>
            <dd className="mt-1 max-w-[42ch] font-medium">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
