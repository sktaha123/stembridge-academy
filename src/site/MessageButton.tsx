import { lazy, Suspense, useState } from 'react';
import { useLocation } from 'react-router-dom';
const EnquiryForm = lazy(() => import('./EnquiryForm'));
import { PROGRAM_OPTIONS } from './content';

/** "Message us" button on every public page; messages land in the admin portal. */
export function MessageButton() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const program = PROGRAM_OPTIONS.find((p) => pathname.includes('/programs/') && p.toLowerCase().startsWith(pathname.split('/')[2]?.split('-')[0] ?? '_'));

  return (
    <>
      {open && (
        <div className="msg-panel" role="dialog" aria-label="Message STEMbridge">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 14 }}>
            <div>
              <p style={{ margin: 0, fontSize: 18, fontWeight: 600, letterSpacing: '-0.02em' }}>Message us</p>
              <p style={{ margin: '4px 0 0', fontSize: 13, color: '#6B6E74' }}>Maria reads every message and replies by email.</p>
            </div>
            <button type="button" className="btn btn-light" style={{ padding: '8px 12px' }} onClick={() => setOpen(false)} aria-label="Close">✕</button>
          </div>
          <Suspense fallback={<p className="small">Loading…</p>}>
          <EnquiryForm
            kind="message"
            submitLabel="Send message"
            defaults={program ? { program } : {}}
            groups={[{ fields: [
              { name: 'name', label: 'Your name', required: true },
              { name: 'email', label: 'Email', type: 'email', required: true },
              { name: 'phone', label: 'WhatsApp number', type: 'tel' },
              { name: 'program', label: 'Topic', type: 'select', options: [...PROGRAM_OPTIONS, 'Fees and enrolment', 'Something else'] },
              { name: 'message', label: 'Message', type: 'textarea', required: true },
            ] }]}
            success={<>Thank you. Your message has reached the academy, and we will reply to your email soon. For anything urgent, WhatsApp +91 81698 72466.</>}
          />
          </Suspense>
        </div>
      )}
      <button type="button" className="btn btn-dark msg-fab" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close messages' : 'Message us'}>
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3.5A1.5 1.5 0 0 1 3.5 2h9A1.5 1.5 0 0 1 14 3.5v6a1.5 1.5 0 0 1-1.5 1.5H6l-3 3v-3h0.5A1.5 1.5 0 0 1 2 9.5z" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" /></svg>
        <span className="lbl">{open ? 'Close' : 'Message us'}</span>
      </button>
    </>
  );
}
