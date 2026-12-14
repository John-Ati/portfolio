import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  afterNextRender,
  inject,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NAV_ITEMS } from '../../core/navigation';
import { ScrollService } from '../../core/services/scroll.service';
import { SeoService } from '../../core/services/seo.service';
import { About } from '../about/about';
import { Certifications } from '../certifications/certifications';
import { Contact } from '../contact/contact';
import { EducationSection } from '../education/education';
import { ExperienceSection } from '../experience/experience';
import { Footer } from '../footer/footer';
import { Hero } from '../hero/hero';
import { Navbar } from '../navbar/navbar';
import { Projects } from '../projects/projects';
import { Skills } from '../skills/skills';

/**
 * One-page portfolio, lazy loaded by every section route (/, /proyectos, /contacto, ...).
 * The route decides which section is shown first; scrolling keeps the URL in sync.
 */
@Component({
  selector: 'app-home-page',
  imports: [
    Navbar,
    Hero,
    About,
    Skills,
    Projects,
    ExperienceSection,
    EducationSection,
    Certifications,
    Contact,
    Footer,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home-page.html',
})
export class HomePage {
  private readonly document = inject(DOCUMENT);
  private readonly scroll = inject(ScrollService);

  constructor() {
    const sectionId: string = inject(ActivatedRoute).snapshot.data['section'] ?? NAV_ITEMS[0].id;
    const section = NAV_ITEMS.find((item) => item.id === sectionId) ?? NAV_ITEMS[0];
    inject(SeoService).apply(section);

    if (section.path) {
      afterNextRender(() =>
        this.scroll.scrollToSection(section.id, { smooth: false, focus: false }),
      );
    }
  }

  /** Skip link: moves focus to the main content without adding a fragment to the URL. */
  protected skipToContent(event: Event): void {
    event.preventDefault();
    const main = this.document.getElementById('contenido');
    main?.focus();
    main?.scrollIntoView();
  }
}
