import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ResumeStateService } from '../../../core/services/resume-state.service';

@Component({
  selector: 'app-education-step',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './education-step.component.html'
})
export class EducationStepComponent {
  protected state = inject(ResumeStateService);
}
