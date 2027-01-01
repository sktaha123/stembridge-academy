import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="wrap" style={{ padding: 'clamp(60px,10vw,120px) var(--pad)', textAlign: 'center' }}>
      <p className="eyebrow">Error 404</p>
      <h1 className="h1">This page doesn't exist.</h1>
      <p className="lead" style={{ margin: '16px auto 24px' }}>The link may be old or mistyped.</p>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link className="btn btn-dark" to="/">Go home</Link>
        <Link className="btn btn-light" to="/programs">See programs</Link>
      </div>
    </section>
  );
}
