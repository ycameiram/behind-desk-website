/**
 * Names the release a response came from, so the check after a deployment
 * (.github/workflows/live-site.yml) knows it is testing the new version and
 * not the previous one. The commit is public anyway: so is the repository.
 *
 * Dependency-free (no `@/` imports): next.config.ts imports it at build time.
 */

type Env = Readonly<Record<string, string | undefined>>;
type HeaderRule = { source: string; headers: { key: string; value: string }[] };

export const RELEASE_HEADER = "X-Release";

/** next.config.ts headers(): the commit on every response, on Vercel only. */
export function releaseHeaders(env: Env = process.env): HeaderRule[] {
  const commit = env.VERCEL_GIT_COMMIT_SHA;
  return commit ? [{ source: "/:path*", headers: [{ key: RELEASE_HEADER, value: commit }] }] : [];
}
