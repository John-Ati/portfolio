import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE_CONFIG } from '../../core/config/site-config';
import { NAV_ITEMS, sectionUrl } from '../../core/navigation';
import { ScrollService } from '../../core/services/scroll.service';
import { PROFILE } from '../../data/profile.data';
import { UiIcon } from '../../shared/ui/ui-icon';

@Component({
  selector: 'app-footer',
  imports: [UiIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly config = inject(SITE_CONFIG);
  private readonly scroll = inject(ScrollService);
  protected readonly profile = PROFILE;
  protected readonly items = NAV_ITEMS;
  protected readonly year = new Date().getFullYear();
  protected readonly urlOf = sectionUrl;

  protected navigate(event: Event, id: string): void {
    event.preventDefault();
    this.scroll.scrollToSection(id);
  }
}
