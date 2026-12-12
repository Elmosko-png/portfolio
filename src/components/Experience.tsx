import { profile } from '../data/profile.ts';
import { Section } from './Section.tsx';

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Backend and cloud engineering"
      intro="Observability, APIs, data cost, and billing for a remote startup."
    >
      <div className="stack">
        {profile.experience.map((role) => (
          <article className="panel" key={`${role.organization}-${role.title}`}>
            <header className="role-header">
              <div>
                <h3>{role.organization}</h3>
                <p className="role-title">{role.title}</p>
              </div>
              <p className="role-context">{role.context}</p>
            </header>
            <p>{role.summary}</p>
            <ul className="highlight-list">
              {role.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
