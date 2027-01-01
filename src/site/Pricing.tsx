// Regional fee display for the public program pages. Prices come from the database (Admin → Fees),
// and only the visitor's own currency is ever shown.
import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import type { Batch } from '../lib/db';
import { useRegion } from '../lib/region';
import { durationTable, hasPathway, monthsLabel, noteFor, offeredIn, priceFor, priceLines } from '../lib/pricing';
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

/** "Showing prices for India (₹) · Not in India? Change" */
export function RegionNote({ style }: { style?: React.CSSProperties }) {
  const { region, setRegion } = useRegion();
  if (!region) return null;
  return (
    <p className="small" style={{ margin: 0, ...style }}>
      {region === 'IN' ? 'Showing prices for India (₹).' : 'Showing international prices (US $).'}{' '}
      <button type="button" onClick={() => setRegion(region === 'IN' ? 'INTL' : 'IN')} style={{ background: 'none', border: 0, padding: 0, font: 'inherit', color: '#1B47E0', fontWeight: 700, textDecoration: 'underline', cursor: 'pointer' }}>
        {region === 'IN' ? 'Outside India? Change' : 'In India? Change'}
      </button>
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
          {b.durations?.length > 1 ? (() => {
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
      {children}
      <RegionNote style={{ marginTop: 6 }} />
      {action && <Link className="btn btn-dark" to={action[1]} style={{ marginTop: 14 }}>{action[0]}</Link>}
    </div>
  );
}
