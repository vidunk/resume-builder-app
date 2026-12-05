import { TemplateId } from '../../models/resume.model';

export type TemplateCategory =
  | 'General' | 'IT / Developer' | 'Fresher' | 'Non-IT / Business' | 'Designer';

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  'General', 'IT / Developer', 'Fresher', 'Non-IT / Business', 'Designer'
];

export interface TemplateOption {
  id: TemplateId;
  name: string;
  category: TemplateCategory;
  bestFor: string;
  description: string;
  atsSafe: boolean;
}

export const TEMPLATES: TemplateOption[] = [
  { id: 'classic', name: 'Classic', category: 'General', bestFor: 'Any role', description: 'Centered header, traditional', atsSafe: true },
  { id: 'modern', name: 'Modern', category: 'General', bestFor: 'Any role', description: 'Left aligned, accent bars', atsSafe: true },
  { id: 'minimal', name: 'Minimal', category: 'General', bestFor: 'Any role', description: 'Clean, lots of white space', atsSafe: true },
  { id: 'compact', name: 'Compact', category: 'General', bestFor: 'Long careers', description: 'Fits more on one page', atsSafe: true },
  { id: 'developer', name: 'Developer', category: 'IT / Developer', bestFor: 'Developers, QA, DevOps', description: 'Skills and projects first, code-style headings', atsSafe: true },
  { id: 'fresher', name: 'Fresher', category: 'Fresher', bestFor: 'Students and graduates', description: 'Education first, then projects', atsSafe: true },
  { id: 'professional', name: 'Professional', category: 'Non-IT / Business', bestFor: 'Sales, HR, finance, admin', description: 'Corporate look, experience first', atsSafe: true },
  { id: 'executive', name: 'Executive', category: 'Non-IT / Business', bestFor: 'Managers and seniors', description: 'Elegant, centered, letter-spaced', atsSafe: true },
  { id: 'timeline', name: 'Timeline', category: 'Non-IT / Business', bestFor: 'Career story', description: 'Experience shown on a timeline', atsSafe: true },
  { id: 'creative', name: 'Creative', category: 'Designer', bestFor: 'UI/UX, graphic designers', description: 'Bold color header, still ATS-safe', atsSafe: true },
  { id: 'studio', name: 'Studio', category: 'Designer', bestFor: 'Portfolio-style resume', description: 'Two columns with a tinted side panel', atsSafe: false },
  { id: 'sidebar', name: 'Sidebar', category: 'General', bestFor: 'Visual resumes', description: 'Colored left column', atsSafe: false }
];

export type SectionKey = 'summary' | 'skills' | 'experience' | 'projects' | 'education' | 'certifications';

export const DEFAULT_ORDER: SectionKey[] = ['summary', 'skills', 'experience', 'projects', 'education', 'certifications'];

/** Which sections come first differs per template (single-column templates only). */
export const SECTION_ORDERS: Partial<Record<TemplateId, SectionKey[]>> = {
  developer: ['summary', 'skills', 'projects', 'experience', 'education', 'certifications'],
  fresher: ['summary', 'education', 'projects', 'skills', 'experience', 'certifications'],
  professional: ['summary', 'experience', 'skills', 'education', 'certifications', 'projects'],
  executive: ['summary', 'experience', 'education', 'skills', 'certifications', 'projects'],
  timeline: ['summary', 'experience', 'projects', 'education', 'skills', 'certifications'],
  creative: ['summary', 'skills', 'projects', 'experience', 'education', 'certifications']
};

/** Guess which template category fits a job title. */
export function suggestCategory(role: string): TemplateCategory | null {
  const r = role.toLowerCase();
  if (/develop|engineer|software|programmer|angular|react|java|python|front-?end|back-?end|full.?stack|devops|\bqa\b|tester|\bios\b|android|\bweb\b/.test(r)) return 'IT / Developer';
  if (/design|\bui\b|\bux\b|graphic|creative|illustrat|animat|brand|artist/.test(r)) return 'Designer';
  if (/manager|sales|marketing|\bhr\b|recruit|account|financ|business|admin|analyst|operations|executive|consultant|teacher|nurse|support|coordinator/.test(r)) return 'Non-IT / Business';
  return null;
}

export interface FontOption {
  label: string;
  value: string;
}

// Only system fonts: nothing to download, and ATS software reads them fine.
export const FONTS: FontOption[] = [
  { label: 'Arial', value: "Arial, Helvetica, sans-serif" },
  { label: 'Calibri', value: "Calibri, Carlito, Arial, sans-serif" },
  { label: 'Times New Roman', value: "'Times New Roman', Times, serif" },
  { label: 'Georgia', value: "Georgia, 'Times New Roman', serif" },
  { label: 'Verdana', value: "Verdana, Geneva, sans-serif" },
  { label: 'Tahoma', value: "Tahoma, Geneva, sans-serif" },
  { label: 'Trebuchet MS', value: "'Trebuchet MS', Helvetica, sans-serif" },
  { label: 'Garamond', value: "Garamond, 'EB Garamond', Georgia, serif" }
];

export const ACCENT_COLORS: string[] = [
  '#1f3a5f', '#0f766e', '#6d28d9', '#b91c1c',
  '#111827', '#c2410c', '#2563eb', '#047857'
];
