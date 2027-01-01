import { Fragment, useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';

type Enquiry = {
  id: string;
  created_at: string;
  kind: string;
  name: string;
  email: string;
  phone: string | null;
  country: string | null;
  program: string | null;
  message: string | null;
  details: Record<string, string | string[]>;
  status: 'new' | 'open' | 'waiting' | 'closed';
  admin_note: string | null;
};

const KIND: Record<string, string> = {
  message: 'Message', contact: 'Program enquiry', personalized: '1:1 request', homeschool: 'Homeschool',
  competitive: 'Competitive exams', counselling: 'Counselling', program: 'Program',
};
const STATUS = ['new', 'open', 'waiting', 'closed'] as const;
const STATUS_LABEL = { new: 'New', open: 'Open', waiting: 'Waiting on parent', closed: 'Closed' };
const label = (k: string) => k.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());

/** Admin inbox: every enquiry and message sent from the public site. */
export default function AdminInbox() {
  const [rows, setRows] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<'active' | (typeof STATUS)[number] | 'all'>('active');
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    supabase.from('enquiries').select('*').order('created_at', { ascending: false }).limit(500)
      .then(({ data, error: err }) => {
        if (err) setError(err.message);
        else setRows((data as Enquiry[]) ?? []);
        setLoading(false);
      });
  }, []);

  const shown = useMemo(
    () => rows.filter((r) => filter === 'all' || (filter === 'active' ? r.status !== 'closed' : r.status === filter)),
    [rows, filter],
  );
  const unread = rows.filter((r) => r.status === 'new').length;

  async function update(id: string, patch: Partial<Pick<Enquiry, 'status' | 'admin_note'>>) {
    const { error: err } = await supabase.from('enquiries').update(patch).eq('id', id);
    if (err) {
      setError(err.message);
      return;
    }
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }

  function toggle(r: Enquiry) {
    setOpenId(openId === r.id ? null : r.id);
    if (r.status === 'new') void update(r.id, { status: 'open' });
  }

  return (
    <div>
      <div className="dash__row">
        <div>
          <h1 className="dash__title">Inbox</h1>
          <p className="auth__muted">{loading ? 'Loading…' : `${unread} new · ${rows.length} total`}</p>
        </div>
        <label className="field dash__search">
          <span className="field__label">Show</span>
          <select className="field__input" value={filter} onChange={(e) => setFilter(e.target.value as typeof filter)}>
            <option value="active">Not closed</option>
            {STATUS.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
            <option value="all">All</option>
          </select>
        </label>
      </div>
      {error && <p className="notice notice--error" role="alert">{error}</p>}
      <div style={{ display: 'grid', gap: 10 }}>
        {shown.map((r) => (
          <article key={r.id} style={{ border: '1px solid #e5e7eb', borderRadius: 14, background: '#fff' }}>
            <button type="button" onClick={() => toggle(r)} aria-expanded={openId === r.id}
              style={{ all: 'unset', boxSizing: 'border-box', width: '100%', cursor: 'pointer', padding: '14px 18px', display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
              {r.status === 'new' && <span aria-label="New" style={{ width: 8, height: 8, borderRadius: 4, background: '#5B3FD9' }} />}
              <strong style={{ fontWeight: r.status === 'new' ? 700 : 500 }}>{r.name}</strong>
              <span style={{ fontSize: 13, color: '#6b7280' }}>{KIND[r.kind] ?? r.kind}{r.program ? ` · ${r.program}` : ''}</span>
              <span style={{ flex: 1, minWidth: 120, fontSize: 13, color: '#6b7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.message}</span>
              <span style={{ fontSize: 12, color: '#6b7280' }}>{STATUS_LABEL[r.status]} · {new Date(r.created_at).toLocaleString()}</span>
            </button>
            {openId === r.id && (
              <div style={{ padding: '0 18px 18px', display: 'grid', gap: 14 }}>
                <dl style={{ display: 'grid', gridTemplateColumns: 'minmax(140px,220px) 1fr', gap: '6px 16px', margin: 0, fontSize: 14 }}>
                  <dt style={{ color: '#6b7280' }}>Email</dt><dd style={{ margin: 0 }}><a href={`mailto:${r.email}`}>{r.email}</a></dd>
                  {r.phone && <><dt style={{ color: '#6b7280' }}>Phone</dt><dd style={{ margin: 0 }}><a href={`https://wa.me/${r.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">{r.phone}</a> (WhatsApp)</dd></>}
                  {r.country && <><dt style={{ color: '#6b7280' }}>Country</dt><dd style={{ margin: 0 }}>{r.country}</dd></>}
                  {Object.entries(r.details ?? {}).map(([k, v]) => (
                    <Fragment key={k}><dt style={{ color: '#6b7280' }}>{label(k)}</dt><dd style={{ margin: 0 }}>{Array.isArray(v) ? v.join(', ') : v}</dd></Fragment>
                  ))}
                </dl>
                {r.message && <p style={{ margin: 0, whiteSpace: 'pre-wrap', background: '#f9fafb', borderRadius: 10, padding: 14, fontSize: 14, lineHeight: 1.6 }}>{r.message}</p>}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'flex-end' }}>
                  <a className="btn" href={`mailto:${r.email}?subject=${encodeURIComponent('Re: your STEMbridge enquiry')}`}>Reply by email</a>
                  <label className="field" style={{ minWidth: 180 }}>
                    <span className="field__label">Status</span>
                    <select className="field__input" value={r.status} onChange={(e) => void update(r.id, { status: e.target.value as Enquiry['status'] })}>
                      {STATUS.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
                    </select>
                  </label>
                  <label className="field" style={{ flex: 1, minWidth: 220 }}>
                    <span className="field__label">Private note (only admins see this)</span>
                    <input className="field__input" defaultValue={r.admin_note ?? ''} onBlur={(e) => e.target.value !== (r.admin_note ?? '') && void update(r.id, { admin_note: e.target.value })} />
                  </label>
                </div>
              </div>
            )}
          </article>
        ))}
        {!loading && shown.length === 0 && <p className="auth__muted">Nothing here yet.</p>}
      </div>
    </div>
  );
}
