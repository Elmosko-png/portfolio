import { useId } from 'react';
import type { CommitSummary } from '../lib/githubCommits.ts';
import { useRecentCommits } from '../hooks/useRecentCommits.ts';

type RecentCommitsProps = {
  repository: string;
};

export function RecentCommits({ repository }: RecentCommitsProps) {
  const headingId = useId();
  const { state, reload } = useRecentCommits(repository);
  const showAction = state.status !== 'loading';

  return (
    <div className="commits" aria-busy={state.status === 'loading'}>
      <div className="commits-header">
        <h4 id={headingId}>Recent commits</h4>
        {showAction ? (
          <button type="button" className="text-button" onClick={reload}>
            {state.status === 'error' ? 'Try again' : 'Refresh'}
          </button>
        ) : null}
      </div>
      <div aria-live="polite" aria-labelledby={headingId}>
        {state.status === 'loading' ? <LoadingCommits /> : null}
        {state.status === 'error' ? <CommitError message={state.message} /> : null}
        {state.status === 'empty' ? (
          <p className="commits-status">No commits to show yet.</p>
        ) : null}
        {state.status === 'ready' ? <CommitList commits={state.commits} /> : null}
      </div>
    </div>
  );
}

function LoadingCommits() {
  return (
    <>
      <div className="skeleton" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p className="commits-status">Loading recent commits…</p>
    </>
  );
}

function CommitError({ message }: { message: string }) {
  return (
    <p className="commits-status commits-status--error" role="alert">
      Couldn&apos;t load commits right now. {withPeriod(message)}
    </p>
  );
}

function CommitList({ commits }: { commits: readonly CommitSummary[] }) {
  return (
    <ol className="commit-list">
      {commits.map((commit) => {
        const dateLabel = formatCommitDate(commit.date);
        return (
          <li key={commit.sha}>
            <a href={commit.url} target="_blank" rel="noreferrer">
              {commit.message}
            </a>
            <p className="commit-meta">
              <span>{commit.sha.slice(0, 7)}</span>
              {dateLabel ? <time dateTime={commit.date}>{dateLabel}</time> : null}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

function formatCommitDate(iso: string): string {
  if (iso.length === 0) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

function withPeriod(message: string): string {
  const trimmed = message.trim();
  if (trimmed.length === 0) return '';
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}
