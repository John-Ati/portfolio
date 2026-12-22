/** Content models: the shape of `content/portfolio.json`, which the admin panel edits. */

export interface Profile {
  readonly fullName: string;
  readonly firstNames: string;
  readonly lastNames: string;
  readonly title: string;
  readonly location: string;
  readonly headline: string;
  /** Short positioning line shown at the top of the About section. */
  readonly tagline: string;
  readonly heroRoles: readonly string[];
  readonly about: readonly string[];
  readonly pillars: readonly Pillar[];
  /** Lines of the profile tab of the terminal, between the role and the location. */
  readonly facts: readonly Fact[];
  /** Lines of the technologies tab of the terminal. */
  readonly technologies: readonly Fact[];
}

export interface Fact {
  readonly key: string;
  readonly value: string;
}

export interface Pillar {
  readonly code: string;
  readonly title: string;
  readonly description: string;
}

/** How a technology is backed by evidence. No proficiency levels are shown. */
export type SkillEvidence = 'professional' | 'academic';

export interface Skill {
  readonly name: string;
  /** Key in the icon registry. Missing icons render as a monogram. */
  readonly icon?: string;
  readonly evidence: SkillEvidence;
  /** Shown in the sphere (hero) when true. */
  readonly sphere?: boolean;
}

export interface SkillCategory {
  readonly id: string;
  readonly label: string;
  readonly command: string;
  readonly description: string;
  readonly skills: readonly Skill[];
}

export type ProjectCategory = 'backend' | 'frontend' | 'ai' | 'integration';

export interface Project {
  readonly id: string;
  readonly name: string;
  readonly client: string;
  readonly context: string;
  readonly period: string | null;
  readonly categories: readonly ProjectCategory[];
  /** Marks verified proofs of concept. Other delivery states are not claimed. */
  readonly proofOfConcept?: boolean;
  readonly summary: string;
  /** What the project is for (not a claim about the previous situation). */
  readonly goal: string;
  readonly role: string;
  readonly highlights: readonly string[];
  /** Ordered architecture flow, shown as a pipeline. */
  readonly flow: readonly string[];
  readonly stack: readonly string[];
  /** Public resources of the project, in display order. Empty when there is nothing public. */
  readonly links: readonly ProjectLink[];
}

/**
 * Kind of public resource. It sets the icon and the default label; add a kind here (and its
 * label and icon in project-detail.ts) to support a new type of link.
 */
export type ProjectLinkKind = 'repository' | 'demo' | 'docs';

/** Plain data (JSON-friendly) so an external admin panel can provide it as is. */
export interface ProjectLink {
  readonly kind: ProjectLinkKind;
  /** https only. */
  readonly url: string;
  /** Overrides the default label, e.g. "Código del backend" when a project has several repos. */
  readonly label?: string;
}

export interface Experience {
  readonly id: string;
  readonly company: string;
  /** Assignment or kind of work during this stage, shown under the company. */
  readonly context?: string;
  readonly role: string;
  readonly start: string;
  readonly end: string;
  readonly location: string;
  readonly current: boolean;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly tags: readonly string[];
}

export interface Education {
  readonly id: string;
  readonly institution: string;
  readonly degree: string;
  readonly status: string;
  readonly inProgress: boolean;
  /** Academic level shown as a label, e.g. "Pregrado". */
  readonly level: string;
  /** Short institution name used as its monogram. */
  readonly acronym: string;
  /** Without it, the approved modules are shown. */
  readonly detail?: string;
  /** Approved and total modules, for programs in progress. */
  readonly progress?: { readonly done: number; readonly total: number };
}

export type CourseArea = 'frontend' | 'backend' | 'ai' | 'tools';

export interface Course {
  /** Also the expected certificate file name in `public/assets/certificates`. */
  readonly id: string;
  readonly name: string;
  readonly provider: string | null;
  readonly date: string;
  readonly area: CourseArea;
  readonly topics: readonly string[];
}
