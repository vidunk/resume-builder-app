export function toLines(text: string): string[] {
  return (text ?? '')
    .split(/\r?\n/)
    .map((l) => l.replace(/^[\s\-•*]+/, '').trim())
    .filter(Boolean);
}

/** Final bullets if the user has them, otherwise their rough notes split into lines. */
export function resumeBullets(item: { bullets: string; description: string }): string[] {
  const own = toLines(item.bullets);
  return own.length ? own : toLines(item.description);
}
