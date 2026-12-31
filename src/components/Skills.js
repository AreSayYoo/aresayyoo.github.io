import { skillGroups } from "../data/skills";

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="section__heading">
        <p className="eyebrow">What I do</p>
        <h2 id="skills-title">Skills</h2>
        <p>
          These are the AI practices I use now, plus the languages, frameworks,
          and tools that show up in my GitHub projects.
        </p>
      </div>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article key={group.id} className="skill-card">
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
