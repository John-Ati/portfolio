/** Public site configuration: `.env` (`scripts/generate-config.mjs`) with what the content has over it (`siteConfigOf`). */
export interface SiteConfig {
  readonly siteUrl: string | null;
  readonly contactEmail: string | null;
  readonly githubUrl: string | null;
  readonly linkedinUrl: string | null;
  readonly currentRole: string;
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
  /** Icon path by the `icon` of a skill (file basename), for those uploaded from the admin panel. */
  readonly skillIcons: Readonly<Record<string, string>>;
}
