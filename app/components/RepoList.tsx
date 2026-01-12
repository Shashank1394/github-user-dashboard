interface Repository {
  id: number;
  name: string;
  stargazers_count: number;
}

export default async function RepoList({ username }: { username: string }) {
  const repos = await fetch(`https://api.github.com/users/${username}/repos`, {
    cache: "no-store",
  }).then((res) => res.json());

  return (
    <ul className="mt-4 space-y-2">
      {repos.slice(0, 5).map((repo: Repository) => (
        <li
          key={repo.id}
          className="flex justify-between rounded-lg bg-slate-800 px-4 py-2"
        >
          <span className="text-slate-200">{repo.name}</span>
          <span className="text-slate-400">⭐ {repo.stargazers_count}</span>
        </li>
      ))}
    </ul>
  );
}
