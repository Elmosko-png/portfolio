import { profile } from '../data/profile.ts';
import { ExternalLink } from './ExternalLink.tsx';

const year = new Date().getFullYear();

export function Footer() {

  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p>
          © {year} {profile.name}
        </p>
        <ul className="footer-links">
          <li>
            <a href={`mailto:${profile.email}`}>Email</a>
          </li>
          <li>
            <ExternalLink href={profile.githubUrl}>GitHub</ExternalLink>
          </li>
          {profile.linkedInUrl ? (
            <li>
              <ExternalLink href={profile.linkedInUrl}>LinkedIn</ExternalLink>
            </li>
          ) : null}
          {profile.resumeUrl ? (
            <li>
              <ExternalLink href={profile.resumeUrl}>Resume</ExternalLink>
            </li>
          ) : null}
        </ul>
      </div>
    </footer>
  );
}
