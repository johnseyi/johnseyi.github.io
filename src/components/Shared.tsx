import { cv } from "../data/profile";
import type { Access, Shot } from "../data/types";
import Icon from "./Icon";

export function SectionHeading({ title, lead, id }: { title: string; lead: string; id: string }) {
  return (
    <div className="mb-10 max-w-3xl sm:mb-14">
      <h2 id={id} className="text-[clamp(1.875rem,4vw,2.75rem)] font-semibold">
        {title}
      </h2>
      <p className="mt-4 max-w-[60ch] text-lg text-muted">{lead}</p>
    </div>
  );
}

export function CvButton({ className, label = "Download CV" }: { className: string; label?: string }) {
  if (!cv) return null;
  return (
    <a href={cv.href} download={cv.filename} className={className} aria-label="Download CV (PDF)">
      <Icon name="download" />
      {label}
    </a>
  );
}

export function AccessLinks({ access, context }: { access: Access; context: string }) {
  return (
    <div className="space-y-3 text-[0.9375rem]">
      {access.links.length > 0 && (
        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          {access.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="link">
                {l.label}
                <span className="sr-only"> for {context} (opens in a new tab)</span>
                <Icon name="external" size={16} />
              </a>
            </li>
          ))}
        </ul>
      )}
      {access.note && (
        <p className="flex max-w-[58ch] gap-2 text-sm text-muted">
          <Icon name="lock" size={16} className="mt-0.5" />
          {access.note}
        </p>
      )}
    </div>
  );
}

type FrameProps = { shot: Shot; sizes?: string; eager?: boolean; className?: string };

/** A real screenshot inside a plain browser or phone outline. */
export function ScreenshotFrame({ shot, sizes, eager = false, className = "" }: FrameProps) {
  const img = (
    <img
      src={shot.src}
      srcSet={shot.srcSet}
      sizes={shot.srcSet && sizes}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      loading={eager ? "eager" : "lazy"}
      decoding={eager ? "sync" : "async"}
      className="block h-auto w-full"
    />
  );
  if (shot.frame === "phone") {
    return (
      <div className={`overflow-hidden rounded-[1.5rem] border-[5px] border-[#26272b] bg-[#26272b] shadow-lift dark:border-[#3a3b41] ${className}`}>
        <div className="overflow-hidden rounded-[1.15rem]">{img}</div>
      </div>
    );
  }
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-surface shadow-lift ${className}`}>
      <div aria-hidden="true" className="flex h-7 items-center gap-1.5 border-b border-line bg-surface-2 px-3">
        <span className="size-2 rounded-full bg-line-strong/50" />
        <span className="size-2 rounded-full bg-line-strong/50" />
        <span className="size-2 rounded-full bg-line-strong/50" />
      </div>
      {img}
    </div>
  );
}
