import { Injectable, computed, signal } from '@angular/core';
import {
  DesignSettings, Education, Experience, PageMode, Project, ResumeData, TemplateId,
  createEmptyEducation, createEmptyExperience, createEmptyProject
} from '../../models/resume.model';
import { ACCENT_COLORS, FONTS } from '../data/design-options';

@Injectable({ providedIn: 'root' })
export class ResumeStateService {
  // ---- Content ----
  fullName = signal('');
  email = signal('');
  phone = signal('');
  location = signal('');
  linkedin = signal('');
  github = signal('');
  portfolio = signal('');
  targetRole = signal('');
  summary = signal('');
  skills = signal<string[]>([]);
  experience = signal<Experience[]>([]);
  projects = signal<Project[]>([]);
  education = signal<Education[]>([]);
  certifications = signal<string[]>([]);
  jobDescription = signal('');

  // ---- Design ----
  template = signal<TemplateId>('classic');
  fontFamily = signal(FONTS[0].value);
  fontSize = signal(14);
  accentColor = signal(ACCENT_COLORS[0]);
  pageMode = signal<PageMode>('one');

  readonly resumeData = computed<ResumeData>(() => ({
    fullName: this.fullName(),
    email: this.email(),
    phone: this.phone(),
    location: this.location(),
    linkedin: this.linkedin(),
    github: this.github(),
    portfolio: this.portfolio(),
    targetRole: this.targetRole(),
    summary: this.summary(),
    skills: this.skills(),
    experience: this.experience(),
    projects: this.projects(),
    education: this.education(),
    certifications: this.certifications()
  }));

  readonly design = computed<DesignSettings>(() => ({
    template: this.template(),
    fontFamily: this.fontFamily(),
    fontSize: this.fontSize(),
    accentColor: this.accentColor(),
    pageMode: this.pageMode()
  }));

  // ---- Skills ----
  addSkill(skill: string): void {
    const s = skill.trim();
    if (!s || this.skills().includes(s)) return;
    this.skills.update((l) => [...l, s]);
  }
  removeSkill(skill: string): void {
    this.skills.update((l) => l.filter((x) => x !== skill));
  }

  // ---- Certifications ----
  addCertification(cert: string): void {
    const c = cert.trim();
    if (!c || this.certifications().includes(c)) return;
    this.certifications.update((l) => [...l, c]);
  }
  removeCertification(cert: string): void {
    this.certifications.update((l) => l.filter((x) => x !== cert));
  }

  // ---- Experience ----
  addExperience(): void { this.experience.update((l) => [...l, createEmptyExperience()]); }
  removeExperience(id: string): void { this.experience.update((l) => l.filter((e) => e.id !== id)); }
  updateExperience(id: string, patch: Partial<Experience>): void {
    this.experience.update((l) => l.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  }

  // ---- Projects ----
  addProject(): void { this.projects.update((l) => [...l, createEmptyProject()]); }
  removeProject(id: string): void { this.projects.update((l) => l.filter((p) => p.id !== id)); }
  updateProject(id: string, patch: Partial<Project>): void {
    this.projects.update((l) => l.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }

  // ---- Education ----
  addEducation(): void { this.education.update((l) => [...l, createEmptyEducation()]); }
  removeEducation(id: string): void { this.education.update((l) => l.filter((e) => e.id !== id)); }
  updateEducation(id: string, patch: Partial<Education>): void {
    this.education.update((l) => l.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  }

  // ---- Helpers ----
  reset(): void {
    this.fullName.set(''); this.email.set(''); this.phone.set(''); this.location.set('');
    this.linkedin.set(''); this.github.set(''); this.portfolio.set(''); this.certifications.set([]); this.targetRole.set(''); this.summary.set('');
    this.skills.set([]); this.experience.set([]); this.projects.set([]); this.education.set([]);
    this.jobDescription.set('');
  }

  loadSample(): void {
    this.fullName.set('Arun Kumar');
    this.email.set('arun.kumar@example.com');
    this.phone.set('+91 98765 43210');
    this.location.set('Chennai, India');
    this.linkedin.set('linkedin.com/in/arunkumar');
    this.github.set('github.com/arunkumar');
    this.portfolio.set('arunkumar.dev');
    this.certifications.set(['Angular - The Complete Guide (Udemy)', 'JavaScript Algorithms and Data Structures (freeCodeCamp)']);
    this.targetRole.set('Angular Developer');
    this.summary.set(
      'Angular Developer with hands-on experience as Frontend Intern at TechNova Solutions. ' +
      'Skilled in Angular, TypeScript, RxJS, HTML and CSS. Built projects such as Task Manager App and Weather Dashboard. ' +
      'Eager to contribute to a product team and keep learning.'
    );
    this.skills.set(['Angular', 'TypeScript', 'JavaScript', 'RxJS', 'HTML', 'CSS', 'Git', 'REST APIs']);
    this.experience.set([{
      id: crypto.randomUUID(), title: 'Frontend Intern', company: 'TechNova Solutions',
      duration: 'Jan 2026 - Jun 2026', description: '',
      bullets:
        'Developed 6 reusable Angular components, cutting UI development time by 30%.\n' +
        'Integrated REST APIs using RxJS and HttpClient for dashboard data.\n' +
        'Resolved 25+ UI bugs and improved page load time by 20%.'
    }]);
    this.projects.set([
      {
        id: crypto.randomUUID(), name: 'Task Manager App', tech: 'Angular, TypeScript, Firebase', description: '',
        bullets: 'Built a task board with login, filters and drag-and-drop for 3 task states.\nDeployed on Firebase Hosting with real-time updates.'
      },
      {
        id: crypto.randomUUID(), name: 'Weather Dashboard', tech: 'Angular, RxJS, OpenWeather API', description: '',
        bullets: 'Created a city search with 5-day forecast using RxJS operators.\nImplemented loading and error states for a smooth user experience.'
      }
    ]);
    this.education.set([{
      id: crypto.randomUUID(), degree: 'B.E. Computer Science', institution: 'Anna University', year: '2022 - 2026'
    }]);
  }
}
