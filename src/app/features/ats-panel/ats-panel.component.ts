import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ResumeStateService } from '../../core/services/resume-state.service';
import { AtsCheckerService } from '../../core/services/ats-checker.service';

@Component({
  selector: 'app-ats-panel',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './ats-panel.component.html',
  styleUrl: './ats-panel.component.css'
})
export class AtsPanelComponent {
  protected state = inject(ResumeStateService);
  private checker = inject(AtsCheckerService);

  protected result = computed(() =>
    this.checker.analyze(this.state.resumeData(), this.state.jobDescription(), this.state.template())
  );
}
