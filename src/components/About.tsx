import { about, education, profile } from "../data/profile";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line bg-surface">
      <div className="shell section grid gap-x-16 gap-y-10 md:grid-cols-[14rem_minmax(0,1fr)]">
        <img
          src="/images/john-oluwaseyi.webp"
          alt={`Portrait of ${profile.name}`}
          width={460}
          height={460}
          loading="lazy"
          decoding="async"
          className="h-auto w-44 rounded-xl md:w-56"
        />
        <div>
          <h2 id="about-title" className="text-[clamp(1.875rem,4vw,2.75rem)] font-semibold">
            About me
          </h2>
          <div className="mt-6 max-w-[64ch] space-y-4 text-lg text-muted">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <h3 className="mt-12 text-xl font-semibold">Education</h3>
          <ul className="mt-4 max-w-3xl">
            {education.map((e) => (
              <li key={e.award} className="flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-line py-4">
                <div>
                  <p className="font-medium">{e.award}</p>
                  <p className="text-muted">{e.school}</p>
                </div>
                <p className="text-muted">{e.period}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
