import { useState, type FormEvent, type ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../auth/AuthProvider';
import { COUNTRIES } from '../lib/countries';

export type EnquiryKind = 'contact' | 'message' | 'personalized' | 'homeschool' | 'competitive' | 'counselling' | 'program' | 'demo' | 'interest';

export type Field =
  | { name: string; label: string; type?: 'text' | 'email' | 'tel' | 'number'; required?: boolean; full?: boolean; placeholder?: string }
  | { name: string; label: string; type: 'textarea'; required?: boolean; full?: boolean; placeholder?: string }
  | { name: string; label: string; type: 'select'; options: string[]; required?: boolean; full?: boolean }
  | { name: string; label: string; type: 'checks'; options: string[]; full?: boolean; required?: boolean };

export type Group = { legend?: string; fields: Field[] };

// Columns stored directly; everything else goes into `details`.
const COLUMNS = ['name', 'email', 'phone', 'country', 'program', 'message'] as const;

export async function sendEnquiry(kind: EnquiryKind, values: Record<string, string | string[]>, userId?: string) {
  const row: Record<string, unknown> = { kind, details: {} as Record<string, unknown> };
  for (const [k, v] of Object.entries(values)) {
    const val = Array.isArray(v) ? v : v.trim();
    if ((COLUMNS as readonly string[]).includes(k)) row[k] = val === '' ? null : val;
    else if (val.length) (row.details as Record<string, unknown>)[k] = val;
  }
  if (userId) row.user_id = userId;
  // No .select(): visitors may insert but not read enquiries back.
  const { error } = await supabase.from('enquiries').insert(row);
  return error;
}

type Props = {
  kind: EnquiryKind;
  groups: Group[];
  submitLabel?: string;
  defaults?: Record<string, string>;
  success: ReactNode;
  /** Program this form is about, stored with the enquiry. */
  program?: string;
};

export default function EnquiryForm({ kind, groups, submitLabel = 'Send enquiry', defaults = {}, success, program }: Props) {
  const { session, profile } = useAuth();
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');

  const pre: Record<string, string> = {
    name: profile?.full_name ?? '',
    email: profile?.email ?? session?.user.email ?? '',
    phone: profile?.phone ?? '',
    ...defaults,
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get('website')) return; // bot trap
    const values: Record<string, string | string[]> = {};
    for (const g of groups)
      for (const f of g.fields) {
        values[f.name] = f.type === 'checks' ? (fd.getAll(f.name) as string[]) : String(fd.get(f.name) ?? '');
      }
    const missing = groups.flatMap((g) => g.fields).find((f) => f.type === 'checks' && f.required && !(values[f.name] as string[]).length);
    if (missing) { setError(`Please choose at least one option for "${missing.label}".`); return; }
    if (program && !values.program) values.program = program;
    setState('sending');
    setError('');
    const err = await sendEnquiry(kind, values, session?.user.id);
    if (err) {
      setState('idle');
      setError('Your message could not be sent. Please check your details and try again.');
      return;
    }
    setState('sent');
  }

  if (state === 'sent') return <div className="notice-ok" role="status">{success}</div>;

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      {groups.map((g, gi) => {
        const inner = g.fields.map((f) => <FieldInput key={f.name} f={f} value={pre[f.name]} />);
        return g.legend ? (
          <fieldset key={gi}>
            <legend>{g.legend}</legend>
            {inner}
          </fieldset>
        ) : (
          inner
        );
      })}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: -9999, width: 1, height: 1 }} />
      {error && <p className="notice-err full" role="alert">{error}</p>}
      <div className="full">
        <button type="submit" className="btn btn-dark" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : submitLabel}
        </button>
      </div>
    </form>
  );
}

function FieldInput({ f, value }: { f: Field; value?: string }) {
  const cls = `field${f.full ? ' full' : ''}`;
  const req = 'required' in f && f.required;
  const label = (
    <span>
      {f.label}
      {req ? '' : <span style={{ color: '#6B6E74', fontWeight: 400 }}> (optional)</span>}
    </span>
  );
  if (f.type === 'checks')
    return (
      <div className={`field full`} role="group" aria-label={f.label}>
        <span>{f.label}</span>
        <div className="checks">
          {f.options.map((o) => (
            <label key={o}>
              <input type="checkbox" name={f.name} value={o} /> {o}
            </label>
          ))}
        </div>
      </div>
    );
  if (f.name === 'country' && (!f.type || f.type === 'text')) {
    const opts = value && !COUNTRIES.includes(value) ? [value, ...COUNTRIES] : COUNTRIES;
    return (
      <label className={cls}>
        {label}
        <select name="country" required={req} defaultValue={value ?? ''} autoComplete="country-name">
          <option value="" disabled>Choose country…</option>
          {opts.map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
    );
  }
  if (f.type === 'select')
    return (
      <label className={cls}>
        {label}
        <select name={f.name} required={req} defaultValue={value ?? ''}>
          <option value="" disabled>Choose…</option>
          {f.options.map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
    );
  if (f.type === 'textarea')
    return (
      <label className={`field full`}>
        {label}
        <textarea name={f.name} required={req} placeholder={f.placeholder} maxLength={4000} defaultValue={value} />
      </label>
    );
  return (
    <label className={cls}>
      {label}
      <input name={f.name} type={f.type ?? 'text'} required={req} placeholder={f.placeholder} defaultValue={value} maxLength={200}
        autoComplete={f.name === 'email' ? 'email' : f.name === 'phone' ? 'tel' : f.name === 'name' ? 'name' : undefined} />
    </label>
  );
}
