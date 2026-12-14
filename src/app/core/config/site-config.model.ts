/** Public site configuration. Generated from `.env` by `scripts/generate-config.mjs`. */
export interface SiteConfig {
  readonly siteUrl: string | null;
  readonly contactEmail: string | null;
  readonly githubUrl: string | null;
  readonly linkedinUrl: string | null;
  readonly currentRole: string;
  readonly currentRoleStart: string;
  readonly assets: SiteAssets;
}

/** Optional files detected in `public/assets` at build time. */
export interface SiteAssets {
  readonly profilePhoto: string | null;
  readonly cv: string | null;
  /** Certificate path by course id (file basename). */
  readonly certificates: Readonly<Record<string, string>>;
  /** Screenshot path by project id (file basename). */
  readonly projectImages: Readonly<Record<string, string>>;
  /** Institution logo path by education id, e.g. "ug" or "unemi" (file basename). */
  readonly institutionLogos: Readonly<Record<string, string>>;
}
