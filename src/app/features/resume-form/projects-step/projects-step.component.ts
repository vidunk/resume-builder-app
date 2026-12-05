import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ResumeStateService } from '../../../core/services/resume-state.service';
import { SmartWriterService } from '../../../core/services/smart-writer.service';

@Component({
  selector: 'app-projects-step',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './projects-step.component.html'
})
export class ProjectsStepComponent {
  protected state = inject(ResumeStateService);
  private writer = inject(SmartWriterService);

  improve(id: string, notes: string): void {
    this.state.updateProject(id, { bullets: this.writer.improveBullets(notes).join('\n') });
  }
}
