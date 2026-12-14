import type { Project } from '../data/profile.ts';
import { profile } from '../data/profile.ts';
import { ExternalLink } from './ExternalLink.tsx';
import { RecentCommits } from './RecentCommits.tsx';
import { Section } from './Section.tsx';

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      intro="A local AI agent, a multi-tenant SaaS learning platform, and a security outreach tool. TenantForge loads its latest public commits from GitHub."
    >
      <div className="project-list">
        {profile.projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const repository = project.repository.trim();
  const href = project.href.trim();
  const live = repository.length > 0;

  return (
    <article className={live ? 'project-card project-card--live' : 'project-card'}>
      <div className="project-copy">
        <div className="project-title-row">
          <h3>{project.name}</h3>
          {project.status ? <span className="status">{project.status}</span> : null}
        </div>
        <p>{project.summary}</p>
        {project.details.length > 0 ? (
          <ul className="project-points">
            {project.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        ) : null}
        {project.note.trim() ? <p className="project-note">{project.note}</p> : null}
        {live ? <TagList tags={project.tags} /> : null}
        {href ? (
          <ExternalLink className="text-link" href={href}>
            {href.includes('github.com') ? 'View on GitHub' : 'View project'}
          </ExternalLink>
        ) : null}
      </div>
      {live ? <RecentCommits repository={repository} /> : <TagList tags={project.tags} />}
    </article>
  );
}

function TagList({ tags }: { tags: readonly string[] }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}
