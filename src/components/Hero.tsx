import { profile } from '../data/profile.ts';
import { ExternalLink } from './ExternalLink.tsx';

export function Hero() {
  const role = profile.experience[0];

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Backend & cloud</p>
        <h1 id="hero-title">{profile.name}</h1>
        <p className="hero-role">
          {profile.role} <span className="hero-focus">({profile.focus})</span>
        </p>
        <ul className="meta-list" aria-label="Work details">
          <li>{profile.citizenship}</li>
          <li>{profile.workStyle}</li>
        </ul>
        <p className="lede">{profile.summary}</p>
        <div className="actions">
          <a className="button" href="#contact">
            Let&apos;s talk
          </a>
          <ExternalLink className="button button-secondary" href={profile.githubUrl}>
            GitHub
          </ExternalLink>
        </div>
      </div>

      <aside className="spec-card" aria-label="At a glance">
        {role ? (
          <>
            <p className="spec-kicker">Now</p>
            <p className="spec-org">{role.organization}</p>
            <p className="spec-title">{role.title}</p>
            <p className="spec-context">{role.context}</p>
          </>
        ) : null}
        <p className="spec-kicker">Focus</p>
        <ul className="spec-points">
          {profile.skillGroups.map((group) => (
            <li key={group.id}>{group.title}</li>
          ))}
        </ul>
      </aside>
    </section>
  );
}
