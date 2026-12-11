// Product code search that ignores dots and hyphens, so "59223160" finds "5.92.23160"
// and "29701199c" finds "29701199-C". q must already be trimmed and lower-case.
const strip = (s) => s.replace(/[.-]/g, "");

export function codeMatches(code, q) {
  const c = String(code).toLowerCase();
  if (c.includes(q)) return true;
  const sq = strip(q);
  return sq.length > 0 && strip(c).includes(sq);
}
