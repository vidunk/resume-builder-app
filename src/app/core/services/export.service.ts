import { Injectable } from '@angular/core';
import { PageMode, ResumeData } from '../../models/resume.model';
import { PAGE_MARGIN_MM } from '../data/page-settings';
import { resumeBullets } from '../utils/text';

@Injectable({ providedIn: 'root' })
export class ExportService {
  /**
   * Opens the browser's print dialog. Choosing "Save as PDF" there gives a PDF with
   * real, selectable text (a screenshot PDF can't be read by ATS software).
   */
  printPdf(name: string, pageMode: PageMode): void {
    const oldTitle = document.title;
    document.title = name.trim() ? `${name.trim()} - Resume` : 'Resume';

    // The page margin has to match the preview, and it depends on 1-page / 2-page mode.
    // @page can't read CSS variables, so we add a tiny stylesheet just for this print.
    const pageStyle = document.createElement('style');
    pageStyle.textContent = `@page { size: A4; margin: ${PAGE_MARGIN_MM[pageMode]}mm; }`;
    document.head.appendChild(pageStyle);

    const cleanUp = () => {
      document.title = oldTitle;
      pageStyle.remove();
      window.removeEventListener('afterprint', cleanUp);
    };
    window.addEventListener('afterprint', cleanUp);

    window.print();
  }

  async copyText(text: string): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }

  toPlainText(d: ResumeData): string {
    const out: string[] = [];
    const contact = [d.email, d.phone, d.location, d.linkedin, d.github, d.portfolio].map((s) => s.trim()).filter(Boolean);

    out.push((d.fullName || 'YOUR NAME').toUpperCase());
    if (d.targetRole.trim()) out.push(d.targetRole.trim());
    if (contact.length) out.push(contact.join(' | '));

    if (d.summary.trim()) out.push('', 'SUMMARY', d.summary.trim());
    if (d.skills.length) out.push('', 'SKILLS', d.skills.join(', '));

    if (d.experience.length) {
      out.push('', 'EXPERIENCE');
      for (const e of d.experience) {
        out.push(`${e.title}${e.company ? ', ' + e.company : ''}${e.duration ? ' (' + e.duration + ')' : ''}`);
        resumeBullets(e).forEach((b) => out.push('- ' + b));
        out.push('');
      }
    }

    if (d.projects.length) {
      out.push('', 'PROJECTS');
      for (const p of d.projects) {
        out.push(`${p.name}${p.tech ? ' | ' + p.tech : ''}`);
        resumeBullets(p).forEach((b) => out.push('- ' + b));
        out.push('');
      }
    }

    if (d.education.length) {
      out.push('', 'EDUCATION');
      for (const e of d.education) {
        out.push(`${e.degree}${e.institution ? ', ' + e.institution : ''}${e.year ? ' (' + e.year + ')' : ''}`);
      }
    }

    if (d.certifications.length) {
      out.push('', 'CERTIFICATIONS');
      d.certifications.forEach((c) => out.push('- ' + c));
    }

    return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
  }
}
