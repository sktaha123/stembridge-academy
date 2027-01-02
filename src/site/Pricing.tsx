// Regional fee display for the public program pages. Prices come from the database (Admin → Fees),
// and only the visitor's own currency is ever shown.
import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import type { Batch, Cur } from '../lib/db';
import { useRegion } from '../lib/region';
import { classPlan, durationTable, hasPathway, monthsLabel, noteFor, offeredIn, per, priceFor, priceLines, unitFor } from '../lib/pricing';
import { money } from '../lib/db';

let cache: Batch[] | null = null;
let pending: Promise<Batch[]> | null = null;
function loadBatches(): Promise<Batch[]> {
  if (cache) return Promise.resolve(cache);
  pending ??= Promise.resolve(supabase.from('batches').select('*').order('sort'))
    .then(({ data, error }) => { if (error || !data) { pending = null; return []; } return (cache = data as Batch[]); })
    .catch(() => { pending = null; return [] as Batch[]; });
  return pending;
}

export function useBatches(slug?: string) {
  const [rows, setRows] = useState<Batch[] | null>(cache);
  useEffect(() => { let on = true; void loadBatches().then((r) => on && setRows(r)); return () => { on = false; }; }, []);
  return rows ? (slug ? rows.filter((b) => b.program_slug === slug) : rows) : null;
}

/** "Prices shown in ₹" or "Prices shown in US $". Set by location; not switchable. */
export function RegionNote({ style }: { style?: React.CSSProperties }) {
  const { region } = useRegion();
  if (!region) return null;
  return (
    <p className="small" style={{ margin: 0, ...style }}>
      {region === 'IN' ? 'Prices shown in ₹ (INR).' : 'Prices shown in US $ (USD).'}
    </p>
  );
}

/** Fee panel for one program. Renders nothing for visitors the program isn't offered to. */
export function PriceCard({ slug, title = 'Fees', action, children }: { slug: string; title?: string; action?: [string, string]; children?: ReactNode }) {
  const { cur } = useRegion();
  const rows = useBatches(slug);
  if (!cur || !rows) return <div className="panel" aria-busy="true"><p className="small" style={{ margin: 0 }}>Loading fees…</p></div>;
  const list = rows.filter((b) => offeredIn(b, cur));
  if (list.length === 0) return null;
  return (
    <div className="panel">
      <h2 className="h3" style={{ marginBottom: 10 }}>{title}</h2>
      {list.map((b) => (
        <div key={b.id} style={{ marginBottom: 12 }}>
          {list.length > 1 && <p className="small" style={{ margin: '0 0 6px', fontWeight: 700 }}>{b.name}</p>}
          {wasPrice(b, cur) != null ? <OfferPrice b={b} cur={cur} /> : b.durations?.length > 1 ? (() => {
            const t = durationTable(b, cur);
            const full = hasPathway(b) && b.pathway_months ? priceFor(b, cur, b.max_subjects) : null;
            return (
              <>
                <div className="scroll-x"><table className="tbl price-dur">
                  <thead><tr><th scope="col">Selection</th>{t.durations.map((d) => <th key={d} scope="col" style={{ textAlign: 'right' }}>{monthsLabel(d)}</th>)}</tr></thead>
                  <tbody>{t.rows.map(([k, vals]) => <tr key={k}><th scope="row">{k}</th>{vals.map((v, i) => <td key={i} style={{ fontWeight: i === 0 ? 700 : 500, textAlign: 'right', whiteSpace: 'nowrap' }}>{money(v, cur)}</td>)}</tr>)}</tbody>
                </table></div>
                <p className="small" style={{ margin: '8px 0 0' }}>Pay for 1, 3 or 5 months at a time. Longer payments are for convenience; the monthly fee stays the same.</p>
                {full != null && <p className="small" style={{ margin: '6px 0 0' }}>All {b.subjects.length} subjects: a {b.pathway_months}-month pathway in two phases of {b.max_subjects} subjects, {money(full, cur)}/month, {money(full * b.pathway_months!, cur)} for the complete program.</p>}
                {full != null && b.subjects.length > b.max_subjects + 1 && priceFor(b, cur, 1) != null && (() => {
                  const half = Math.round(b.pathway_months! / 2);
                  const p2 = priceFor(b, cur, 1)!;
                  return <p className="small" style={{ margin: '6px 0 0' }}>{b.max_subjects + 1} subjects: {b.max_subjects} in Phase 1 ({money(full, cur)}/month) and 1 in Phase 2 ({money(p2, cur)}/month), {money(full * half + p2 * half, cur)} for the complete {b.pathway_months} months.</p>;
                })()}
              </>
            );
          })() : (
            <table className="tbl"><tbody>
              {priceLines(b, cur).map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td style={{ fontWeight: 700 }}>{v}</td></tr>)}
            </tbody></table>
          )}
          {noteFor(b, cur) && <p className="small" style={{ margin: '8px 0 0' }}>{noteFor(b, cur)}</p>}
        </div>
      ))}
      {list.map((b) => <ClassTable key={'c' + b.id} b={b} />)}
      {children}
      <ProgramSlots slug={slug} style={{ marginTop: 12 }} />
      <RegionNote style={{ marginTop: 10 }} />
      {action && <Link className="btn btn-dark" to={action[1]} style={{ marginTop: 14 }}>{action[0]}</Link>}
    </div>
  );
}

/** Original price, when it is higher than what is charged now. */
function wasPrice(b: Batch, cur: Cur): number | null {
  const was = Number((cur === 'USD' ? b.list_price_usd : b.list_price_inr) ?? 0);
  const now = priceFor(b, cur, 1);
  return now != null && was > now ? was : null;
}

/** Discounted fee: original price struck through, new price large, and the saving as a percentage. */
function OfferPrice({ b, cur }: { b: Batch; cur: Cur }) {
  const was = wasPrice(b, cur)!;
  const now = priceFor(b, cur, 1)!;
  return (
    <div className="price-offer">
      <span className="price-offer-tag">{Math.round((1 - now / was) * 100)}% OFF</span>
      <p className="price-offer-row">
        <s><span className="sr-only">Original price </span>{money(was, cur)}</s>
        <strong><span className="sr-only">Discounted price </span>{money(now, cur)}</strong>
        <span>{per(unitFor(b, cur)).trim()}</span>
      </p>
    </div>
  );
}

// ---------- Slot availability ----------
// Slots available = the capacity set in Admin → Fees minus students with a confirmed (paid) enrolment.
type Taken = { batch_id: string; subject: string | null; taken: number };
let takenCache: Taken[] | null = null;
let takenPending: Promise<Taken[]> | null = null;
function loadTaken(): Promise<Taken[]> {
  if (takenCache) return Promise.resolve(takenCache);
  takenPending ??= Promise.resolve(supabase.rpc('batch_availability'))
    .then(({ data, error }) => { if (error || !data) { takenPending = null; return []; } return (takenCache = data as Taken[]); })
    .catch(() => { takenPending = null; return [] as Taken[]; });
  return takenPending;
}
export function useTaken() {
  const [rows, setRows] = useState<Taken[] | null>(takenCache);
  useEffect(() => { let on = true; void loadTaken().then((r) => on && setRows(r)); return () => { on = false; }; }, []);
  return rows;
}
/** Slots left for a batch (subject = that subject's own capacity). null when no capacity is set. */
export function slotsLeft(b: Batch | undefined, taken: Taken[] | null, subject?: string): number | null {
  if (!b) return null;
  const cap = subject ? b.subject_seats?.[subject] : b.seats;
  if (cap == null) return null;
  const used = taken?.find((t) => t.batch_id === b.id && (subject ? t.subject === subject : t.subject === null))?.taken ?? 0;
  return Math.max(0, cap - used);
}

/** Seat bar: one block per slot, filled for each slot still open. `total` is the capacity. */
export function SlotBadge({ left, total, label, style }: { left: number | null; total?: number | null; label?: string; style?: React.CSSProperties }) {
  if (left == null) return null;
  const full = left === 0;
  const low = !full && left <= 3;
  const cap = Math.max(total ?? left, left);
  const blocks = Math.min(cap, 20);
  const filled = cap > 20 ? Math.round((left / cap) * 20) : left;
  const tone = full ? '#C4304B' : low ? '#B7791F' : '#0B8A5E';
  const fill = full ? '#FF4F8B' : low ? '#FFD23F' : '#12C98A';
  return (
    <span className="slot-bar" style={style} role="img" aria-label={`${label ? label + ': ' : ''}${full ? 'full' : `${left} of ${cap} seats left`}`}>
      <span className="slot-bar-top"><span>{label ?? 'Seats'}</span><em style={{ color: tone }}>{full ? 'Full' : low ? `Only ${left} ${left === 1 ? 'seat' : 'seats'} left` : `${left} seats left`}</em></span>
      <span className="slot-bar-blocks" aria-hidden>{Array.from({ length: blocks }, (_, k) => <i key={k} style={k < filled ? { background: fill } : undefined} />)}</span>
    </span>
  );
}

/** Slot badges for a program: one per subject when subjects have their own capacity, otherwise one for the program. */
export function ProgramSlots({ slug, note = true, style }: { slug: string; note?: boolean; style?: React.CSSProperties }) {
  const rows = useBatches(slug);
  const taken = useTaken();
  const { cur } = useRegion();
  if (!rows || !cur) return null;
  const list = rows.filter((b) => !(b.india_only && cur === 'USD'));
  const badges: ReactNode[] = [];
  let perSubject = false;
  let shared = 0;
  for (const b of list) {
    if (!Object.keys(b.subject_seats ?? {}).length && b.seats != null && b.subjects.length > 1) shared = b.subjects.length;
    const subs = Object.keys(b.subject_seats ?? {}).filter((x) => b.subjects.includes(x) || b.subjects.length === 0);
    if (subs.length) { perSubject = true; subs.forEach((sub) => badges.push(<SlotBadge key={b.id + sub} left={slotsLeft(b, taken, sub)} total={b.subject_seats[sub]} label={sub} />)); }
    else if (b.seats != null) badges.push(<SlotBadge key={b.id} left={slotsLeft(b, taken)} total={b.seats} label={list.length > 1 ? b.name : undefined} />);
  }
  if (!badges.length) return null;
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', ...style }}>
      {badges}
      {note && perSubject && <span className="small" style={{ margin: 0 }}>A combo uses one slot in each subject.</span>}
      {note && !perSubject && shared > 0 && <span className="small" style={{ margin: 0 }}>Shared across all {shared} subjects.</span>}
    </div>
  );
}

// ---------- Class-count calculation ----------
/** Shows how classes add up: 11 per subject per month × subjects × months, per phase for a pathway. */
export function ClassPlanView({ b, subjects, phase1, title }: { b: Batch; subjects: string[]; phase1?: string[]; title?: string }) {
  const plan = classPlan(b, subjects.length);
  if (!plan) return null;
  const phase2 = phase1 && phase1.length ? subjects.filter((x) => !phase1.includes(x)) : [];
  const two = plan.phases.length > 1;
  const row = (k: string, v: ReactNode) => <tr key={k}><th scope="row">{k}</th><td style={{ fontWeight: 600 }}>{v}</td></tr>;
  return (
    <div>
      {title && <h2>{title}</h2>}
      <table className="tbl"><tbody>
        {row('Selected subjects', subjects.join(' + '))}
        {row('Classes per subject per month', plan.per)}
      </tbody></table>
      {plan.phases.map((p, i) => (
        <div key={i} style={{ marginTop: 12 }}>
          {two && <p style={{ margin: '0 0 6px', fontWeight: 700 }}>{p.label}{phase1 && phase1.length ? `: ${(i === 0 ? phase1 : phase2).join(' + ')}` : ` (${p.subjects} subject${p.subjects > 1 ? 's' : ''})`}</p>}
          <table className="tbl"><tbody>
            {row('Total classes per month', `${plan.per} × ${p.subjects} = ${p.perMonth}`)}
            {row(`Total classes over ${p.months} months`, `${p.perMonth} × ${p.months} = ${p.total}`)}
          </tbody></table>
        </div>
      ))}
      <table className="tbl" style={{ marginTop: 12 }}><tbody>
        {row(two ? 'Complete program' : 'Program duration', two ? `${plan.months} months` : monthsLabel(plan.months))}
        {row('Total classes', two ? `${plan.phases.map((p) => p.total).join(' + ')} = ${plan.total}` : plan.total)}
      </tbody></table>
      <p className="small" style={{ margin: '8px 0 0' }}>{plan.per} classes are held per subject each month. The monthly class count is {plan.per} × the number of subjects in that phase.</p>
    </div>
  );
}

/** Reference table: classes for 1, 2, … subjects (program pages). */
export function ClassTable({ b }: { b: Batch }) {
  if (!b.classes_per_subject || !b.subjects.length) return null;
  const max = hasPathway(b) ? Math.min(b.subjects.length, b.max_subjects * 2) : Math.min(b.subjects.length, Math.max(1, b.max_subjects));
  const words = ['One subject', 'Two subjects', 'Three subjects', 'Four subjects', 'Five subjects', 'Six subjects'];
  return (
    <div className="scroll-x" style={{ marginTop: 14 }}>
      <p className="small" style={{ margin: '0 0 6px', fontWeight: 700 }}>Classes ({b.classes_per_subject} per subject per month)</p>
      <table className="tbl price-dur"><thead><tr><th scope="col">Subjects</th><th scope="col" style={{ textAlign: 'right' }}>Per month</th><th scope="col" style={{ textAlign: 'right' }}>Duration</th><th scope="col" style={{ textAlign: 'right' }}>Total</th></tr></thead>
        <tbody>{Array.from({ length: max }, (_, i) => {
          const p = classPlan(b, i + 1)!;
          return <tr key={i}><th scope="row">{words[i] ?? `${i + 1} subjects`}</th><td style={{ textAlign: 'right' }}>{p.phases.map((x) => x.perMonth).join(' → ')}</td><td style={{ textAlign: 'right' }}>{p.months} months</td><td style={{ textAlign: 'right', fontWeight: 700 }}>{p.total}</td></tr>;
        })}</tbody>
      </table>
      {hasPathway(b) && <p className="small" style={{ margin: '6px 0 0' }}>Three or four subjects follow a {b.pathway_months}-month pathway: two subjects in Phase 1, the rest in Phase 2.</p>}
    </div>
  );
}
