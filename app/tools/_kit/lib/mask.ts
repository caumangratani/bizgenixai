/** Swap names, PANs and GSTINs for placeholders before a prompt is copied. On by default in the prompt pack. */
export function maskSensitive(text: string, names: string[] = []): string {
  let out = text;
  const unique = [...new Set(names.map((n) => n.trim()).filter((n) => n.length >= 3))];
  unique.sort((a, b) => b.length - a.length);
  for (const name of unique) {
    out = out.split(name).join('[CUSTOMER]');
  }
  out = out.replace(/\b\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]\b/gi, '[GSTIN]');
  out = out.replace(/\b[A-Z]{5}\d{4}[A-Z]\b/gi, '[PAN]');
  return out;
}
