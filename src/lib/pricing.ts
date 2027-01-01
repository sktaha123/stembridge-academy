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
