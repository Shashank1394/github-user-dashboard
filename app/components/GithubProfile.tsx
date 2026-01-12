import { Suspense } from "react";
import RepoList from "./RepoList";
import RepoSection from "./RepoSection.client";

export default async function GitHubProfile({
  username,
}: {
  username: string;
}) {
  const user = await fetch(`https://api.github.com/users/${username}`, {
    cache: "no-store",
  }).then((res) => res.json());

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-xl font-semibold text-white">GitHub Profile</h2>

      <p className="mt-2 text-slate-300">
        <span className="font-medium text-white">{user.name}</span>{" "}
        <span className="text-slate-400">(@{user.login})</span>
      </p>

      <p className="text-slate-400 text-sm">Followers: {user.followers}</p>

      <Suspense
        fallback={
          <p className="mt-4 animate-pulse text-slate-500">
            Loading repositories…
          </p>
        }
      >
        <RepoSection>
          <RepoList username={username} />
        </RepoSection>
      </Suspense>
    </section>
  );
}
