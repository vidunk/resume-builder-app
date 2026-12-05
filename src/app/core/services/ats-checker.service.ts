import { Injectable } from '@angular/core';
import { ResumeData, TemplateId } from '../../models/resume.model';
import { WEAK_PHRASES, isActionVerb } from '../data/action-verbs';
import { TEMPLATES } from '../data/design-options';
import { resumeBullets } from '../utils/text';

export interface AtsCheck {
  label: string;
  passed: boolean;
  tip: string;
}

export interface AtsResult {
  score: number;
  checks: AtsCheck[];
  matched: string[];
  missing: string[];
  hasJobDescription: boolean;
}

const STOP_WORDS = new Set<string>([
  'the', 'and', 'for', 'with', 'you', 'our', 'are', 'will', 'your', 'who', 'that', 'this', 'from',
  'have', 'has', 'can', 'all', 'any', 'not', 'but', 'etc', 'new', 'job', 'role', 'work', 'working',
  'team', 'teams', 'strong', 'good', 'great', 'excellent', 'ability', 'able', 'must', 'should',
  'experience', 'years', 'year', 'skills', 'skill', 'knowledge', 'understanding', 'looking',
  'candidate', 'requirements', 'required', 'preferred', 'responsibilities', 'including', 'such',
  'using', 'use', 'also', 'well', 'plus', 'about', 'more', 'other', 'than', 'into', 'their',
  'they', 'them', 'been', 'being', 'were', 'was', 'what', 'when', 'where', 'which', 'while',
  'within', 'across', 'help', 'make', 'need', 'needs', 'want', 'wanted', 'like', 'get', 'its', 'join', 'company', 'opportunity', 'position', 'ensure'
]);

@Injectable({ providedIn: 'root' })
export class AtsCheckerService {
  analyze(d: ResumeData, jobDescription: string, template: TemplateId): AtsResult {
    const checks: AtsCheck[] = [];
    let earned = 0;
    let total = 0;

    const add = (label: string, weight: number, ratio: number, tip: string) => {
      total += weight;
      earned += weight * Math.max(0, Math.min(1, ratio));
      checks.push({ label, passed: ratio >= 0.999, tip });
    };

    const bullets = [
      ...d.experience.flatMap((e) => resumeBullets(e)),
      ...d.projects.flatMap((p) => resumeBullets(p))
    ];
    const resumeText = this.fullText(d, bullets).toLowerCase();
    const summaryWords = d.summary.trim() ? d.summary.trim().split(/\s+/).length : 0;

    add('Name is present', 5, d.fullName.trim() ? 1 : 0, 'Add your full name at the top.');
    add('Valid email address', 5, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim()) ? 1 : 0,
      'Add a professional email address (e.g. firstname.lastname@gmail.com).');
    add('Phone number is present', 5, d.phone.trim() ? 1 : 0, 'Recruiters and ATS expect a phone number.');
    add('Target role / job title', 5, d.targetRole.trim() ? 1 : 0,
      'Add the job title you are applying for, so it appears under your name.');
    add('Summary of 30-100 words', 10,
      summaryWords >= 30 && summaryWords <= 100 ? 1 : summaryWords > 0 ? 0.5 : 0,
      'Write a 3-4 line summary (about 30-100 words). Use the Auto-write button on the Personal tab.');
    add('At least 6 skills listed', 10, Math.min(d.skills.length / 6, 1),
      'List 6 or more relevant skills. ATS filters match on skill keywords.');
    add('Experience or projects included', 10,
      d.experience.length + d.projects.length > 0 ? 1 : 0,
      'Add at least one internship, job, or project.');

    const withVerb = bullets.filter((b) => isActionVerb(b.split(' ')[0] ?? '')).length;
    add('Bullets start with action verbs', 10, bullets.length ? withVerb / bullets.length : 0,
      'Start each bullet with a verb like Built, Developed, Improved. Use Improve wording.');

    const withNumber = bullets.filter((b) => /\d/.test(b)).length;
    add('Results are quantified (numbers, %)', 10, withNumber >= 2 ? 1 : withNumber === 1 ? 0.5 : 0,
      'Add numbers where true: "reduced load time by 20%", "built 6 components".');

    add('Education included', 5, d.education.length > 0 ? 1 : 0, 'Add your degree and college.');
    add('LinkedIn, GitHub or portfolio link', 5, d.linkedin.trim() || d.github.trim() || d.portfolio.trim() ? 1 : 0,
      'Add a LinkedIn link. Developers should add GitHub, designers a portfolio.');
    const atsSafe = TEMPLATES.find((t) => t.id === template)?.atsSafe !== false;
    add('Single-column template', 10, atsSafe ? 1 : 0,
      'Two-column layouts can be read in the wrong order by ATS. Choose a template marked ATS-friendly.');

    const weak = WEAK_PHRASES.filter((p) => resumeText.includes(p));
    add('No weak or cliché phrases', 5, weak.length ? 0 : 1,
      weak.length ? `Remove or rewrite: ${weak.join(', ')}.` : '');

    add('PDF keeps real, selectable text', 5, 1, 'Use Download PDF (Print > Save as PDF), not a screenshot.');

    // ---- Keyword match against a pasted job description ----
    let matched: string[] = [];
    let missing: string[] = [];
    const jd = jobDescription.trim();
    if (jd) {
      const keywords = this.extractKeywords(jd);
      matched = keywords.filter((k) => resumeText.includes(k));
      missing = keywords.filter((k) => !resumeText.includes(k));
      const ratio = keywords.length ? matched.length / keywords.length : 0;
      add('Matches keywords from the job description', 15, ratio,
        missing.length ? `Add these where honest: ${missing.slice(0, 6).join(', ')}.` : '');
    }

    return {
      score: total ? Math.round((earned / total) * 100) : 0,
      checks,
      matched,
      missing,
      hasJobDescription: !!jd
    };
  }

  private fullText(d: ResumeData, bullets: string[]): string {
    return [
      d.fullName, d.targetRole, d.summary, d.skills.join(' '),
      d.experience.map((e) => `${e.title} ${e.company}`).join(' '),
      d.projects.map((p) => `${p.name} ${p.tech}`).join(' '),
      d.education.map((e) => `${e.degree} ${e.institution}`).join(' '),
      d.certifications.join(' '),
      bullets.join(' ')
    ].join(' ');
  }

  private extractKeywords(jd: string): string[] {
    const words = jd.toLowerCase().match(/[a-z][a-z0-9+#.\-]+/g) ?? [];
    const freq = new Map<string, number>();
    for (const raw of words) {
      const word = raw.replace(/[.\-]+$/, '');
      if (word.length < 3 || STOP_WORDS.has(word)) continue;
      freq.set(word, (freq.get(word) ?? 0) + 1);
    }
    return [...freq.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 20)
      .map(([w]) => w);
  }
}
