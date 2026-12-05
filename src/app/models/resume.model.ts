export type TemplateId =
  | 'classic' | 'modern' | 'minimal' | 'compact'
  | 'developer' | 'fresher'
  | 'professional' | 'executive' | 'timeline'
  | 'creative' | 'studio'
  | 'sidebar';

/** One page = text is shrunk automatically to fit. Two pages = content flows naturally. */
export type PageMode = 'one' | 'two';

export interface Experience {
  id: string;
  title: string;
  company: string;
  duration: string;
  description: string; // rough notes typed by the user
  bullets: string;     // final bullet points, one per line
}

export interface Project {
  id: string;
  name: string;
  tech: string;
  description: string; // rough notes
  bullets: string;     // final bullet points, one per line
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  year: string;
}

export interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  portfolio: string;
  targetRole: string;
  summary: string;
  skills: string[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
  certifications: string[];
}

export interface DesignSettings {
  template: TemplateId;
  fontFamily: string;
  fontSize: number;
  accentColor: string;
  pageMode: PageMode;
}

export function createEmptyExperience(): Experience {
  return { id: crypto.randomUUID(), title: '', company: '', duration: '', description: '', bullets: '' };
}

export function createEmptyProject(): Project {
  return { id: crypto.randomUUID(), name: '', tech: '', description: '', bullets: '' };
}

export function createEmptyEducation(): Education {
  return { id: crypto.randomUUID(), degree: '', institution: '', year: '' };
}
