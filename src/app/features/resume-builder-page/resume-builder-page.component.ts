import { Component, computed, inject, signal } from '@angular/core';
import { ExportService } from '../../core/services/export.service';
import { ResumeStateService } from '../../core/services/resume-state.service';
import { AtsPanelComponent } from '../ats-panel/ats-panel.component';
import { DesignPanelComponent } from '../design-panel/design-panel.component';
import { EducationStepComponent } from '../resume-form/education-step/education-step.component';
import { ExperienceStepComponent } from '../resume-form/experience-step/experience-step.component';
import { PersonalInfoStepComponent } from '../resume-form/personal-info-step/personal-info-step.component';
import { ProjectsStepComponent } from '../resume-form/projects-step/projects-step.component';
import { SkillsStepComponent } from '../resume-form/skills-step/skills-step.component';
import { ResumePreviewComponent } from '../resume-preview/resume-preview.component';

const TAB_NAMES = ['Personal', 'Experience', 'Projects', 'Education', 'Skills', 'Design', 'ATS Check'];

@Component({
  selector: 'app-resume-builder-page',
  standalone: true,
  imports: [
    PersonalInfoStepComponent, ExperienceStepComponent, ProjectsStepComponent,
    EducationStepComponent, SkillsStepComponent, DesignPanelComponent,
    AtsPanelComponent, ResumePreviewComponent
  ],
  templateUrl: './resume-builder-page.component.html',
  styleUrl: './resume-builder-page.component.css'
})
export class ResumeBuilderPageComponent {
  protected state = inject(ResumeStateService);
  private exporter = inject(ExportService);

  protected tabNames = TAB_NAMES;
  protected activeTab = signal(0);
  protected justCopied = signal(false);

  // Names for the Back / Next buttons (null when there is nowhere to go)
  protected prevName = computed(() => TAB_NAMES[this.activeTab() - 1] ?? null);
  protected nextName = computed(() => TAB_NAMES[this.activeTab() + 1] ?? null);

  goBack(): void {
    this.activeTab.update((i) => Math.max(0, i - 1));
  }

  goNext(): void {
    this.activeTab.update((i) => Math.min(TAB_NAMES.length - 1, i + 1));
  }

  downloadPdf(): void {
    this.exporter.printPdf(this.state.fullName(), this.state.pageMode());
  }

  async copyAsText(): Promise<void> {
    const text = this.exporter.toPlainText(this.state.resumeData());
    const copied = await this.exporter.copyText(text);

    if (copied) {
      this.justCopied.set(true);
      setTimeout(() => this.justCopied.set(false), 2000);
    }
  }
}
