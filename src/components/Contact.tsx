import { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile";
import Icon from "./Icon";
import { CvButton } from "./Shared";

function CopyEmail() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setState("copied");
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 4000);
  };

  return (
    <>
      <button type="button" className="btn btn-secondary" onClick={copy}>
        <Icon name={state === "copied" ? "check" : "copy"} />
        {state === "copied" ? "Copied" : "Copy email"}
      </button>
      <span role="status" className={state === "failed" ? "self-center text-sm text-muted" : "sr-only"}>
        {state === "copied" && "Email address copied"}
        {state === "failed" && "Couldn't copy. Please select the address above."}
      </span>
    </>
  );
}

const profiles = [
  { icon: "linkedin", label: "LinkedIn", href: profile.linkedin },
  { icon: "github", label: "GitHub", href: profile.github },
] as const;

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line">
      <div className="shell section">
        <h2 id="contact-title" className="text-[clamp(2.25rem,6vw,4rem)] font-semibold tracking-[-0.04em]">
          Let's work together.
        </h2>
        <p className="mt-5 max-w-[56ch] text-lg text-muted">
          I'm open to full-stack, backend and mobile engineering roles with international teams, including remote
          opportunities and relocation.
        </p>
        <p className="mt-10 text-[clamp(1.125rem,3.6vw,1.75rem)] font-medium break-words">{profile.email}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">
            <Icon name="mail" />
            Email me
          </a>
          <CopyEmail />
          <CvButton className="btn btn-secondary" />
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-8">
          {profiles.map((p) => (
            <li key={p.label}>
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 font-medium hover:text-accent">
                <Icon name={p.icon} />
                {p.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
