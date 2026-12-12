/** One public commit, trimmed to what the portfolio renders. */
export type CommitSummary = {
  sha: string;
  /** First line of the commit message. */
  message: string;
  url: string;
  /** ISO timestamp from GitHub, or "" when the payload has no author date. */
  date: string;
};

const COMMIT_LIMIT = 5;

/**
 * Build the public GitHub commits URL for "owner/name".
 * Throws if `repository` is not exactly two path segments.
 */
export function githubCommitsUrl(repository: string, limit = COMMIT_LIMIT): string {
  const parts = repository.split('/');
  const owner = parts[0];
  const repo = parts[1];
  if (!owner || !repo || parts.length !== 2) {
    throw new Error('Repository must look like owner/name.');
  }

  const params = new URLSearchParams({ per_page: String(limit) });
  return `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/commits?${params.toString()}`;
}

/**
 * Turn a GitHub commits JSON payload into a short list.
 * Entries that are missing a sha, URL, or message are skipped.
 * A non-array payload, or an array we cannot read at all, throws.
 */
export function parseCommits(payload: unknown, limit = COMMIT_LIMIT): CommitSummary[] {
  if (!Array.isArray(payload)) {
    throw new Error('GitHub returned an unexpected response.');
  }

  const commits: CommitSummary[] = [];
  for (const entry of payload) {
    const commit = readCommit(entry);
    if (commit) commits.push(commit);
    if (commits.length >= limit) break;
  }

  if (payload.length > 0 && commits.length === 0) {
    throw new Error('GitHub returned commits in an unexpected shape.');
  }

  return commits;
}

function readCommit(value: unknown): CommitSummary | null {
  if (!isRecord(value)) return null;

  const sha = value.sha;
  const url = value.html_url;
  const commit = value.commit;
  if (typeof sha !== 'string' || typeof url !== 'string' || !isRecord(commit)) return null;

  const message = commit.message;
  if (typeof message !== 'string' || message.trim().length === 0) return null;

  const author = commit.author;
  const date = isRecord(author) && typeof author.date === 'string' ? author.date : '';
  const firstLine = message.split('\n').find((line) => line.trim().length > 0);

  return {
    sha,
    url,
    message: (firstLine ?? message).trim(),
    date,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
