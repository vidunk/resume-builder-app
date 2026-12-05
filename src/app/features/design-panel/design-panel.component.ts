import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ResumeStateService } from '../../core/services/resume-state.service';
import {
  ACCENT_COLORS, FONTS, TEMPLATES, TEMPLATE_CATEGORIES, suggestCategory
} from '../../core/data/design-options';

@Component({
  selector: 'app-design-panel',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './design-panel.component.html',
  styleUrl: './design-panel.component.css'
})
export class DesignPanelComponent {
  protected state = inject(ResumeStateService);
  protected fonts = FONTS;
  protected colors = ACCENT_COLORS;
  protected categories: string[] = ['All', ...TEMPLATE_CATEGORIES];
  protected filter = signal<string>('All');

  protected visible = computed(() =>
    this.filter() === 'All' ? TEMPLATES : TEMPLATES.filter((t) => t.category === this.filter())
  );

  protected suggestion = computed(() => suggestCategory(this.state.targetRole()));
}
