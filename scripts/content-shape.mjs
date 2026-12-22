// The shape of `content/portfolio.json`: the same as `PortfolioContent` in `src/app`, plus `contact`.
const text = (value) => typeof value === 'string' && value.trim() !== '';
const flag = (value) => typeof value === 'boolean';
const count = (value) => Number.isInteger(value) && value >= 0;
const https = (value) => text(value) && URL.canParse(value) && new URL(value).protocol === 'https:';
const id = (value) => text(value) && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value);
/** Approved and total modules: at least one module, never more approved than exist. */
const modules = (value) =>
  typeof value === 'object' &&
  value !== null &&
  count(value.done) &&
  Number.isInteger(value.total) &&
  value.total > 0 &&
  value.done <= value.total;
const oneOf =
  (...values) =>
  (value) =>
    values.includes(value);
const optional = (shape) => ({ optional: shape });
const nullable = (shape) => ({ nullable: shape });

const FACT = { key: text, value: text };
const SHAPE = {
  profile: {
    fullName: text,
    firstNames: text,
    lastNames: text,
    title: text,
    location: text,
    headline: text,
    tagline: text,
    heroRoles: [text],
    about: [text],
    pillars: [{ code: text, title: text, description: text }],
    facts: [FACT],
    technologies: [FACT],
  },
  contact: {
    email: nullable(text),
    githubUrl: nullable(https),
    linkedinUrl: nullable(https),
    currentRole: nullable(text),
  },
  skills: [
    {
      id,
      label: text,
      command: text,
      description: text,
      skills: [
        {
          name: text,
          icon: optional(text),
          evidence: oneOf('professional', 'academic'),
          sphere: optional(flag),
        },
      ],
    },
  ],
  projects: [
    {
      id,
      name: text,
      client: text,
      context: text,
      period: nullable(text),
      categories: [oneOf('backend', 'frontend', 'ai', 'integration')],
      proofOfConcept: optional(flag),
      summary: text,
      goal: text,
      role: text,
      highlights: [text],
      flow: [text],
      stack: [text],
      links: [{ kind: oneOf('repository', 'demo', 'docs'), url: https, label: optional(text) }],
    },
  ],
  experience: [
    {
      id,
      company: text,
      context: optional((value) => typeof value === 'string'),
      role: text,
      start: text,
      end: text,
      location: text,
      current: flag,
      summary: text,
      highlights: [text],
      tags: [text],
    },
  ],
  education: [
    {
      id,
      institution: text,
      degree: text,
      status: text,
      inProgress: flag,
      level: text,
      acronym: text,
      detail: optional((value) => typeof value === 'string'),
      progress: optional(modules),
    },
  ],
  courses: [
    {
      id,
      name: text,
      provider: nullable(text),
      date: text,
      area: oneOf('frontend', 'backend', 'ai', 'tools'),
      topics: [text],
    },
  ],
};

/** Every problem of the content, with its place. None when it can be built. */
export function checkContent(value, shape = SHAPE, at = 'content') {
  if (typeof shape === 'function') return shape(value) ? [] : [`${at}: wrong value`];
  if (shape.optional) return value === undefined ? [] : checkContent(value, shape.optional, at);
  if (shape.nullable) return value === null ? [] : checkContent(value, shape.nullable, at);
  if (Array.isArray(shape)) {
    if (!Array.isArray(value)) return [`${at}: it must be a list`];
    const ids = value.map((item) => item?.id).filter((item) => item !== undefined);
    const repeated = ids.filter((item, index) => ids.indexOf(item) !== index);
    return [
      ...repeated.map((item) => `${at}: repeated id ${item}`),
      ...value.flatMap((item, index) => checkContent(item, shape[0], `${at}[${index}]`)),
    ];
  }
  if (typeof value !== 'object' || value === null) return [`${at}: it must be an object`];
  return Object.entries(shape).flatMap(([key, inner]) =>
    checkContent(value[key], inner, `${at}.${key}`),
  );
}
