import { money, type Batch, type Cur } from './db';

/** Price for the number of subjects chosen, in the region's currency. null when not offered. */
export function priceFor(b: Batch | undefined, cur: Cur, count: number): number | null {
  if (!b) return null;
  const list = cur === 'USD' ? b.price_usd : b.price_inr;
  if (!list || list.length === 0) return null;
  const n = Math.max(1, b.max_subjects === 0 ? 1 : count);
  const v = list[n - 1];
  return v == null ? null : Number(v);
}

export const unitFor = (b: Batch, cur: Cur) => (cur === 'USD' ? b.unit_usd : b.unit_inr) || 'month';
export const noteFor = (b: Batch, cur: Cur) => (cur === 'USD' ? b.note_usd : b.note_inr);
/** "/month" or " per hour" style suffix. */
export const per = (unit: string) => (unit === 'month' ? '/month' : ` per ${unit}`);

/** Is this batch offered to visitors in this currency region? */
export const offeredIn = (b: Batch, cur: Cur) => !(b.india_only && cur === 'USD') && priceFor(b, cur, 1) != null;

/** Human-readable price lines for a batch, e.g. [["Mathematics", "₹1,700/month"], ["Mathematics + Science", "₹3,000/month"]]. */
export function priceLines(b: Batch, cur: Cur): [string, string][] {
  const u = per(unitFor(b, cur));
  const one = priceFor(b, cur, 1);
  if (one == null) return [];
  if (b.max_subjects <= 1 || b.subjects.length === 0) return [[b.subjects[0] ?? 'One-to-one session', money(one, cur) + u]];
  const out: [string, string][] = [];
  if (b.subjects.length <= 2) {
    for (const s of b.subjects) out.push([s, money(one, cur) + u]);
    const two = priceFor(b, cur, 2);
    if (two != null && b.subjects.length === 2) out.push([`${b.subjects.join(' + ')} combo`, money(two, cur) + u]);
  } else {
    const words = ['one', 'two', 'three', 'four', 'five', 'six'];
    for (let n = 1; n <= b.max_subjects; n++) {
      const p = priceFor(b, cur, n);
      if (p != null) out.push([`Any ${words[n - 1]} subject${n > 1 ? 's' : ''}`, money(p, cur) + u]);
    }
  }
  return out;
}

export const monthsLabel = (n: number) => `${n} month${n === 1 ? '' : 's'}`;
/** The all-subject pathway is offered when the batch allows it and has more subjects than can be picked at once. */
export const hasPathway = (b: Batch) => b.pathway && b.subjects.length > b.max_subjects && b.max_subjects > 0;
/** A pick of n subjects is a two-phase pathway when it exceeds what can be studied at once. */
export const isPathwayPick = (b: Batch, n: number) => hasPathway(b) && n > b.max_subjects && n <= b.max_subjects * 2;

/** Rows for a "Selection | 1 Month | 3 Months | 5 Months" table. Totals are monthly fee x months (no discount). */
export function durationTable(b: Batch, cur: Cur): { durations: number[]; rows: [string, (number | null)[]][] } {
  const durations = b.durations?.length ? b.durations : [1];
  const lines: [string, number][] = [];
  const one = priceFor(b, cur, 1);
  if (one == null) return { durations, rows: [] };
  if (b.max_subjects <= 1 || b.subjects.length === 0) lines.push([b.subjects[0] ?? 'One-to-one session', 1]);
  else if (b.subjects.length <= 2) {
    for (const s of b.subjects) lines.push([s, 1]);
    if (b.subjects.length === 2) lines.push([b.subjects.join(' + '), 2]);
  } else {
    const words = ['One subject', 'Two subjects', 'Three subjects', 'Four subjects'];
    for (let n = 1; n <= b.max_subjects; n++) lines.push([words[n - 1] ?? `${n} subjects`, n]);
    if (hasPathway(b)) lines.push([`All ${b.subjects.length} subjects (${b.pathway_months ?? ''}-month pathway)`, b.max_subjects]);
  }
  return { durations, rows: lines.map(([label, n]) => { const m = priceFor(b, cur, n); return [label, durations.map((d) => (m == null ? null : m * d))]; }) };
}

export type PlanPhase = { label: string; subjects: number; perMonth: number; months: number; total: number };
/** Class-count plan for n subjects: one phase, or two phases for a pathway (Phase 1 = max_subjects, Phase 2 = the rest). */
export function classPlan(b: Batch, n: number): { phases: PlanPhase[]; months: number; total: number; per: number } | null {
  const per = b.classes_per_subject;
  if (!per || n < 1) return null;
  if (isPathwayPick(b, n)) {
    const half = Math.round((b.pathway_months ?? 10) / 2);
    const mk = (label: string, k: number): PlanPhase => ({ label, subjects: k, perMonth: per * k, months: half, total: per * k * half });
    const phases = [mk(`Phase 1 · first ${half} months`, b.max_subjects), mk(`Phase 2 · next ${half} months`, n - b.max_subjects)];
    return { phases, months: half * 2, total: phases.reduce((a, p) => a + p.total, 0), per };
  }
  const m = b.program_months ?? 1;
  return { phases: [{ label: '', subjects: n, perMonth: per * n, months: m, total: per * n * m }], months: m, total: per * n * m, per };
}

/** Monthly saving when two subjects are taken together: 2 × single price − two-subject price. Null when there is no saving. */
export function comboSaving(b: Batch | undefined, cur: Cur): { single: number; combo: number; separate: number; save: number } | null {
  if (!b || b.max_subjects < 2 || b.subjects.length < 2) return null;
  const single = priceFor(b, cur, 1);
  const combo = priceFor(b, cur, 2);
  if (single == null || combo == null) return null;
  const separate = single * 2;
  const save = Math.round((separate - combo) * 100) / 100;
  return save > 0 ? { single, combo, separate, save } : null;
}

/** Cost of one class, rounded to 2 decimals. */
export const perClass = (monthly: number, classesPerMonth: number) => Math.round((monthly / classesPerMonth) * 100) / 100;
