import { useCallback, useEffect, useState } from 'react';
import { githubCommitsUrl, parseCommits, type CommitSummary } from '../lib/githubCommits.ts';

/**
 * Recent public commits for one GitHub repository.
 *
 * `loading` — the request is in flight
 * `ready`   — GitHub returned one or more commits
 * `empty`   — GitHub returned an empty list
 * `error`   — the request failed or the JSON was not a commit list
 */
export type RecentCommitsState =
  | { status: 'loading' }
  | { status: 'ready'; commits: CommitSummary[] }
  | { status: 'empty' }
  | { status: 'error'; message: string };

type UseRecentCommits = {
  state: RecentCommitsState;
  reload: () => void;
};

export function useRecentCommits(repository: string): UseRecentCommits {
  const [requestId, setRequestId] = useState(0);
  const [state, setState] = useState<RecentCommitsState>({ status: 'loading' });

  const reload = useCallback(() => {
    setRequestId((current) => current + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function load(): Promise<void> {
      setState({ status: 'loading' });

      try {
        const response = await fetch(githubCommitsUrl(repository), {
          headers: { Accept: 'application/vnd.github+json' },
          cache: 'no-store',
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`GitHub replied ${response.status}`);
        }

        const payload: unknown = await response.json();
        const commits = parseCommits(payload);
        setState(commits.length === 0 ? { status: 'empty' } : { status: 'ready', commits });
      } catch (error) {
        if (isAbortError(error)) return;
        const message = error instanceof Error ? error.message : 'Something went wrong.';
        setState({ status: 'error', message });
      }
    }

    void load();
    return () => controller.abort();
  }, [repository, requestId]);

  return { state, reload };
}

function isAbortError(error: unknown): boolean {
  return error instanceof Error && error.name === 'AbortError';
}
