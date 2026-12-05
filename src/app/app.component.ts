import { Component } from '@angular/core';
import { ResumeBuilderPageComponent } from './features/resume-builder-page/resume-builder-page.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ResumeBuilderPageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {}
