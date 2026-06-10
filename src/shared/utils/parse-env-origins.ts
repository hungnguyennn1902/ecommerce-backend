export function parseEnvOrigins(...values: (string | undefined)[]) {
  const output: string[] = [];
  for (const v of values) {
    if (!v) continue;
    for (const part of v.split(',')) {
      const s = part.trim();
      if (s) {
        output.push(s);
      }
    }
  }
  return [...new Set(output)];
}
