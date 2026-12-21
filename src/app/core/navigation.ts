export interface NavItem {
  /** Id of the section element in the page. */
  readonly id: string;
  readonly label: string;
  /** Route path of the section ('' for the home section). Keep in sync with scripts/generate-config.mjs. */
  readonly path: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'inicio', label: 'Inicio', path: '' },
  { id: 'sobre-mi', label: 'Sobre mí', path: 'sobre-mi' },
  { id: 'skills', label: 'Tecnologías', path: 'tecnologias' },
  { id: 'proyectos', label: 'Proyectos', path: 'proyectos' },
  { id: 'experiencia', label: 'Experiencia', path: 'experiencia' },
  { id: 'formacion', label: 'Formación', path: 'formacion' },
  { id: 'cursos', label: 'Cursos', path: 'cursos' },
  { id: 'contacto', label: 'Contacto', path: 'contacto' },
];

/**
 * Links shown in the navigation bar. Sections not listed are reached from a related link:
 * the logo goes home, "Cursos" belongs to "Formación" and "Contacto" is a separate button.
 */
export const MENU_ITEMS: readonly NavItem[] = NAV_ITEMS.filter((item) =>
  ['sobre-mi', 'skills', 'proyectos', 'experiencia', 'formacion'].includes(item.id),
);

/** Menu entry highlighted while a section is on screen (e.g. "cursos" highlights "formacion"). */
export const MENU_PARENT: Readonly<Record<string, string>> = { cursos: 'formacion' };

/** Clean URL of a section, e.g. `/proyectos`. Unknown ids fall back to the home page. */
export function sectionUrl(id: string): string {
  return `/${NAV_ITEMS.find((item) => item.id === id)?.path ?? ''}`;
}
