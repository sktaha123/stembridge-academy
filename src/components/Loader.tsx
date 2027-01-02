import './Loader.css';

/** Brand loading animation: four colour dots hopping, with "Loading…" in handwriting. */
export default function Loader({ full, small, label = 'Loading…' }: { full?: boolean; small?: boolean; label?: string }) {
  return (
    <div className={`sb-loader${full ? ' full' : ''}${small ? ' small' : ''}`} role="status" aria-live="polite">
      <div className="dots" aria-hidden="true"><span /><span /><span /><span /></div>
      <span className="cap">{label}</span>
    </div>
  );
}
