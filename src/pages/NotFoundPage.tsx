import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="hello">
      <h1 className="hello__title">Page not found</h1>
      <p className="hello__text">
        <Link to="/">Go back home</Link>
      </p>
    </main>
  );
}
