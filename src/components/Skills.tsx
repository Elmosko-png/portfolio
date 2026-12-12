import { profile } from '../data/profile.ts';
import { Section } from './Section.tsx';

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Tools I use">
      <div className="skill-grid">
        {profile.skillGroups.map((group) => (
          <article className="panel skill-card" key={group.id}>
            <h3>{group.title}</h3>
            <ul className="tags" aria-label={group.title}>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
