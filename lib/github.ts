const GITHUB_API_BASE = 'https://api.github.com';
const HEADERS: Record<string, string> = {
  Accept: 'application/vnd.github.v3+json',
};

if (process.env.GITHUB_TOKEN) {
  HEADERS['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN}`;
}

export interface GitHubData {
  repo: any;
  languages: Record<string, number>;
  issues: any[];
  contributors: any[];
  readme: string | null;
  contents: any[];
}

async function fetchGitHub(path: string) {
  const res = await fetch(`${GITHUB_API_BASE}${path}`, { headers: HEADERS });
  if (!res.ok) {
    if (res.status === 404) throw new Error('Repository or resource not found.');
    if (res.status === 403) throw new Error('GitHub API rate limit exceeded. Please add a GITHUB_TOKEN.');
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function fetchRepoData(owner: string, repo: string): Promise<GitHubData> {
  const [repoInfo, languages, issuesRaw, contributors, readmeRes, contents] = await Promise.all([
    fetchGitHub(`/repos/${owner}/${repo}`),
    fetchGitHub(`/repos/${owner}/${repo}/languages`),
    fetchGitHub(`/repos/${owner}/${repo}/issues?state=open&per_page=50`),
    fetchGitHub(`/repos/${owner}/${repo}/contributors?per_page=10`).catch(() => []),
    fetch(`${GITHUB_API_BASE}/repos/${owner}/${repo}/contents/README.md`, { headers: HEADERS }),
    fetchGitHub(`/repos/${owner}/${repo}/contents/`).catch(() => []),
  ]);

  let readme = null;
  if (readmeRes.ok) {
    const readmeJson = await readmeRes.json();
    if (readmeJson.content) {
      readme = Buffer.from(readmeJson.content, 'base64').toString('utf-8');
    }
  }

  const issues = (issuesRaw || []).filter((issue: any) => !issue.pull_request);

  return {
    repo: repoInfo,
    languages,
    issues,
    contributors: contributors || [],
    readme,
    contents: contents || [],
  };
}
