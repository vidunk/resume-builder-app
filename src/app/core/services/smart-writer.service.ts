import { Injectable } from '@angular/core';
import { WEAK_STARTS, isActionVerb } from '../data/action-verbs';
import { ResumeData } from '../../models/resume.model';

/**
 * Offline "writing assistant". No API, no key, no internet needed.
 * It uses simple rules to draft a summary and to rewrite rough notes
 * into resume-style bullet points.
 */
@Injectable({ providedIn: 'root' })
export class SmartWriterService {
  generateSummary(d: ResumeData): string {
    const role = d.targetRole.trim() || 'Software Developer';
    const skillText = d.skills.length ? this.joinList(d.skills.slice(0, 5)) : 'modern web technologies';
    const exp = d.experience.find((e) => e.title.trim());
    const edu = d.education.find((e) => e.degree.trim());
    const projects = d.projects.map((p) => p.name.trim()).filter(Boolean).slice(0, 2);

    const parts: string[] = [];

    if (exp) {
      const at = exp.company.trim() ? ` at ${exp.company.trim()}` : '';
      parts.push(`${role} with hands-on experience as ${exp.title.trim()}${at}.`);
    } else if (edu) {
      const from = edu.institution.trim() ? ` from ${edu.institution.trim()}` : '';
      parts.push(`Motivated ${role} with a ${edu.degree.trim()}${from}.`);
    } else {
      parts.push(`Motivated ${role} focused on building reliable, user-friendly applications.`);
    }

    parts.push(`Skilled in ${skillText}.`);
    if (projects.length) parts.push(`Built projects such as ${this.joinList(projects)}.`);
    parts.push('Eager to contribute to a product team and keep learning.');

    return parts.join(' ');
  }

  /** Turns rough notes into up to 5 bullets that start with action verbs. */
  improveBullets(raw: string): string[] {
    const pieces = raw
      .split(/\r?\n|;|\.\s|\.$/)
      .flatMap((p) => p.split(','))
      .flatMap((p) => this.splitOnAnd(p));

    const bullets = pieces.map((p) => this.polish(p)).filter(Boolean);
    return [...new Set(bullets)].slice(0, 5);
  }

  private splitOnAnd(text: string): string[] {
    const parts = text.split(/\s+and\s+/i);
    if (parts.length < 2) return [text];
    // Only split when the second half also starts with a verb ("built X and fixed Y").
    const second = parts[1].trim().split(' ')[0] ?? '';
    return isActionVerb(second) || this.startsWithWeak(parts[1]) ? parts : [text];
  }

  private startsWithWeak(text: string): boolean {
    const lower = text.trim().toLowerCase();
    return WEAK_STARTS.some(([weak]) => lower.startsWith(weak + ' ') || lower === weak);
  }

  private polish(fragment: string): string {
    let t = fragment.trim().replace(/^[-•*\d.)\s]+/, '').replace(/^i\s+/i, '');
    if (t.length < 3) return '';

    const lower = t.toLowerCase();
    for (const [weak, strong] of WEAK_STARTS) {
      if (lower.startsWith(weak + ' ')) {
        t = strong + t.slice(weak.length);
        break;
      }
    }

    const first = t.split(' ')[0] ?? '';
    if (!isActionVerb(first)) t = 'Contributed to ' + t;

    t = t.charAt(0).toUpperCase() + t.slice(1);
    return t.endsWith('.') ? t : t + '.';
  }

  private joinList(items: string[]): string {
    if (items.length <= 1) return items[0] ?? '';
    return items.slice(0, -1).join(', ') + ' and ' + items[items.length - 1];
  }
}
