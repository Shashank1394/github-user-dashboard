import GitHubProfile from "../components/GithubProfile";

export default function GitHubPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="mb-6 text-2xl font-bold text-white">
        SSR + Suspense + CSR (Real API)
      </h1>

      <GitHubProfile username="vercel" />
    </main>
  );
}
