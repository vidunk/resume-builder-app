import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ResumeStateService } from '../../../core/services/resume-state.service';

@Component({
  selector: 'app-skills-step',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './skills-step.component.html'
})
export class SkillsStepComponent {
  protected state = inject(ResumeStateService);
  protected draft = signal('');
  protected certDraft = signal('');

  addSkill(): void {
    this.state.addSkill(this.draft());
    this.draft.set('');
  }

  addCert(): void {
    this.state.addCertification(this.certDraft());
    this.certDraft.set('');
  }
}
