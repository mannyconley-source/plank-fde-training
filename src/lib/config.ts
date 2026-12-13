// The only module that reads process.env. Import values from here instead.

/** Vercel deployment environment: "production", "preview" or "development". */
export const environment = process.env.VERCEL_ENV ?? "development";

/** Short SHA of the deployed commit, or "local" outside Vercel. */
export const commit = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local";
