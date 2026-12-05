import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ResumeStateService } from '../../../core/services/resume-state.service';
import { SmartWriterService } from '../../../core/services/smart-writer.service';

@Component({
  selector: 'app-personal-info-step',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './personal-info-step.component.html'
})
export class PersonalInfoStepComponent {
  protected state = inject(ResumeStateService);
  private writer = inject(SmartWriterService);

  autoWrite(): void {
    this.state.summary.set(this.writer.generateSummary(this.state.resumeData()));
  }
}
