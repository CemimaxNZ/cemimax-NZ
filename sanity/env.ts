export const requiredSanityEnvVars = [
  "NEXT_PUBLIC_SANITY_PROJECT_ID",
  "NEXT_PUBLIC_SANITY_DATASET"
] as const;

export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION?.trim() || "2026-07-03";

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "production";

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() || "";

export const studioTitle =
  process.env.NEXT_PUBLIC_SANITY_STUDIO_TITLE?.trim() || "Cemimax Content Studio";

export const hasSanityWriteToken = Boolean(
  process.env.SANITY_API_WRITE_TOKEN?.trim()
);

export const isSanityConfigured = Boolean(projectId);
