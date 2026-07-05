export function parseDate(str) {
  if (!str) return null;
  const parts = str.split('.');
  if (parts.length !== 3) return null;
  const day = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1;
  const year = parseInt(parts[2], 10);
  if (isNaN(day) || isNaN(month) || isNaN(year)) return null;
  return new Date(year, month, day);
}

export function formatDate(date) {
  const d = String(date.getDate()).padStart(2, '0');
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const y = date.getFullYear();
  return `${d}.${m}.${y}`;
}

export function isValidDate(str) {
  const date = parseDate(str);
  if (!date) return false;
  return formatDate(date) === str;
}

export function sortEntriesByDate(entries) {
  return [...entries].sort((a, b) => {
    const da = parseDate(a.date);
    const db = parseDate(b.date);
    if (!da || !db) return 0;
    return db - da;
  });
}

export function mergeEntry(entries, newDate, newKm) {
  const existingIdx = entries.findIndex(e => e.date === newDate);
  if (existingIdx !== -1) {
    const updated = [...entries];
    updated[existingIdx] = {
      ...updated[existingIdx],
      km: updated[existingIdx].km + newKm
    };
    return updated;
  }
  return [...entries, { date: newDate, km: newKm }];
}