import type { SavedScenario } from './types';

const SCENARIOS_KEY = 'ecommerceToolkitScenariosV1';

export function loadScenarios(): SavedScenario[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(SCENARIOS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedScenario[]) : [];
  } catch {
    return [];
  }
}

export function saveScenario(scenario: SavedScenario): SavedScenario[] {
  const all = loadScenarios().filter((s) => s.id !== scenario.id);
  all.unshift(scenario);
  const trimmed = all.slice(0, 50);
  try {
    localStorage.setItem(SCENARIOS_KEY, JSON.stringify(trimmed));
  } catch {
    // ignore quota
  }
  return trimmed;
}

export function deleteScenario(id: string): SavedScenario[] {
  const next = loadScenarios().filter((s) => s.id !== id);
  try {
    localStorage.setItem(SCENARIOS_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function exportRowsToCsv(filename: string, rows: Record<string, string | number>[]): void {
  if (typeof window === 'undefined' || rows.length === 0) return;
  const headers = Object.keys(rows[0]);
  const escape = (v: string | number) => {
    const s = String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const csv = [headers.join(','), ...rows.map((r) => headers.map((h) => escape(r[h] ?? '')).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
