import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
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

/** Single-page portfolio: every section lives here so in-page anchors and scroll spy work. */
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
  constructor() {
    inject(SeoService).apply();
  }
}
