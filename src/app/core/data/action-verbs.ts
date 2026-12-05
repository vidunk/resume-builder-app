// Strong verbs that resumes (and ATS checkers) like to see at the start of a bullet.
export const ACTION_VERBS = new Set<string>([
  'achieved', 'analyzed', 'architected', 'automated', 'authored', 'built', 'collaborated',
  'completed', 'configured', 'contributed', 'created', 'customized', 'debugged', 'delivered',
  'deployed', 'designed', 'developed', 'documented', 'enhanced', 'engineered', 'established',
  'executed', 'implemented', 'improved', 'increased', 'integrated', 'launched', 'led',
  'maintained', 'managed', 'migrated', 'optimized', 'organized', 'performed', 'planned',
  'presented', 'reduced', 'refactored', 'resolved', 'reviewed', 'ran', 'scheduled', 'secured',
  'simplified', 'streamlined', 'supported', 'tested', 'trained', 'translated', 'upgraded',
  'utilized', 'validated', 'wrote', 'learned', 'mentored', 'coordinated', 'drove', 'shipped'
]);

export function isActionVerb(word: string): boolean {
  const w = word.toLowerCase().replace(/[^a-z]/g, '');
  return ACTION_VERBS.has(w) || (w.length > 4 && w.endsWith('ed'));
}

// Weak openings -> stronger replacements. Longest phrases first.
export const WEAK_STARTS: [string, string][] = [
  ['responsible for', 'Managed'],
  ['worked on', 'Contributed to'],
  ['worked with', 'Collaborated with'],
  ['was part of', 'Contributed to'],
  ['helped with', 'Supported'],
  ['helped to', 'Supported'],
  ['helped', 'Assisted'],
  ['handled', 'Managed'],
  ['fixed', 'Resolved'],
  ['made', 'Developed'],
  ['did', 'Performed'],
  ['used', 'Utilized']
];

export const WEAK_PHRASES = [
  'responsible for', 'worked on', 'team player', 'hardworking', 'hard-working',
  'detail-oriented', 'go-getter', 'references available', 'duties included'
];
