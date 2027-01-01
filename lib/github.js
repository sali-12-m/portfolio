export async function getLatestRepos(limit = 6) {
  const username = process.env.GITHUB_USERNAME?.trim();
  if (!username) return [];

  const headers = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (process.env.GITHUB_TOKEN?.trim()) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN.trim()}`;
  }

  const response = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=${Math.min(limit, 20)}`,
    {
      headers,
      next: { revalidate: 3600 },
    }
  );

  if (!response.ok) {
    throw new Error(`GitHub API responded with ${response.status}`);
  }

  const repos = await response.json();

  return repos
    .filter((repo) => !repo.fork)
    .slice(0, limit)
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description || "",
      url: repo.html_url,
      homepage: repo.homepage || null,
      language: repo.language || null,
      stars: repo.stargazers_count ?? 0,
      updatedAt: repo.updated_at,
    }));
}
