import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';

export default function HelloPage() {
  const { session } = useAuth();
  return (
    <main className="hello">
      <p className="hello__badge">STEMBridge Academy</p>
      <h1 className="hello__title">
        Hello, <span className="hello__accent">Maria</span>.
      </h1>
      <p className="hello__text">Your new website is live. More is on the way.</p>
      <div className="hello__actions">
        {session ? (
          <Link to="/account" className="btn btn--primary">My account</Link>
        ) : (
          <>
            <Link to="/register" className="btn btn--primary">Create account</Link>
            <Link to="/login" className="btn btn--ghost">Log in</Link>
          </>
        )}
      </div>
    </main>
  );
}
