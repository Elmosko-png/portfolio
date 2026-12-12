import { profile } from '../data/profile.ts';
import { ExternalLink } from './ExternalLink.tsx';
import { Section } from './Section.tsx';

export function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's talk about your project" intro={profile.contactIntro}>
      <div className="contact-grid">
        <div className="panel contact-channels">
          <h3>Email</h3>
          <a className="contact-address" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>

          <h3>GitHub</h3>
          <p>{profile.githubBlurb}</p>
          <ExternalLink href={profile.githubUrl}>github.com/{profile.githubHandle}</ExternalLink>

          {profile.linkedInUrl ? (
            <>
              <h3>LinkedIn</h3>
              <ExternalLink href={profile.linkedInUrl}>LinkedIn profile</ExternalLink>
            </>
          ) : null}

          {profile.resumeUrl ? (
            <>
              <h3>Resume</h3>
              <ExternalLink href={profile.resumeUrl}>Download resume</ExternalLink>
            </>
          ) : null}
        </div>

        <div className="panel">
          <h3>Helpful to include</h3>
          <ul className="plain-list">
            {profile.contactPrompts.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
