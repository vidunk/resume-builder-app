import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ResumeStateService } from '../../../core/services/resume-state.service';
import { SmartWriterService } from '../../../core/services/smart-writer.service';

@Component({
  selector: 'app-experience-step',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './experience-step.component.html'
})
export class ExperienceStepComponent {
  protected state = inject(ResumeStateService);
  private writer = inject(SmartWriterService);

  improve(id: string, notes: string): void {
    this.state.updateExperience(id, { bullets: this.writer.improveBullets(notes).join('\n') });
  }
}
