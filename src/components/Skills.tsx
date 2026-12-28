import { skills } from "../data/skills";
import { SectionHeading } from "./Shared";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="shell section">
      <span id="stack" />
      <SectionHeading id="skills-title" title="Technical skills" lead="What I work with, and where I've used it." />
      <ul>
        {skills.map((g) => (
          <li key={g.title} className="grid gap-x-10 gap-y-2 border-t border-line py-6 md:grid-cols-[13rem_minmax(0,1.3fr)_minmax(0,1fr)]">
            <h3 className="text-lg font-semibold">{g.title}</h3>
            <p>{g.items.join(", ")}</p>
            <p className="text-[0.9375rem] text-muted">{g.usedIn}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
