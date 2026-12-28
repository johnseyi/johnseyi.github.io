import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-8 text-sm text-muted">
        <p>
          {profile.name} · {profile.role} · Kampala, Uganda
        </p>
        <a href="#top" className="flex min-h-11 items-center font-medium text-ink hover:text-accent">
          Back to top
        </a>
      </div>
    </footer>
  );
}
