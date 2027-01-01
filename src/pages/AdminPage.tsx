import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
import { supabase, type Profile } from '../lib/supabase';
import AdminInbox from './AdminInbox';

export default function AdminPage() {
  const { signOut } = useAuth();
  const [users, setUsers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<'inbox' | 'users'>('inbox');

  useEffect(() => {
    supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error: err }) => {
        if (err) setError(err.message);
        else setUsers((data as Profile[]) ?? []);
        setLoading(false);
      });
  }, []);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) =>
      [u.full_name, u.email, u.phone ?? '', u.location ?? ''].some((v) => v.toLowerCase().includes(q)),
    );
  }, [users, query]);

  return (
    <main className="dash">
      <header className="dash__top">
        <Link to="/" className="auth__brand">STEMBridge Admin</Link>
        <div className="dash__actions">
          <Link to="/account" className="btn btn--ghost">My account</Link>
          <button className="btn btn--ghost" onClick={() => void signOut()}>Log out</button>
        </div>
      </header>
      <section className="dash__body dash__body--wide">
        <div role="tablist" aria-label="Admin sections" style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          {(['inbox', 'users'] as const).map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'btn' : 'btn btn--ghost'} onClick={() => setTab(t)}>
              {t === 'inbox' ? 'Inbox' : 'Registered users'}
            </button>
          ))}
        </div>
        {tab === 'inbox' ? <AdminInbox /> : <>
        <div className="dash__row">
          <div>
            <h1 className="dash__title">Registered users</h1>
            <p className="auth__muted">{loading ? 'Loading…' : `${users.length} total`}</p>
          </div>
          <label className="field dash__search">
            <span className="field__label">Search</span>
            <input className="field__input" placeholder="Name, email, phone, location" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
        </div>
        {error && <p className="notice notice--error" role="alert">{error}</p>}
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Phone</th><th>Location</th><th>Joined</th></tr>
            </thead>
            <tbody>
              {shown.map((u) => (
                <tr key={u.id}>
                  <td>{u.full_name}</td>
                  <td>{u.email}</td>
                  <td>{u.phone ?? '—'}</td>
                  <td>{u.location ?? '—'}</td>
                  <td>{new Date(u.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
              {!loading && shown.length === 0 && (
                <tr><td colSpan={5} className="table__empty">No users found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        </>}
      </section>
    </main>
  );
}
