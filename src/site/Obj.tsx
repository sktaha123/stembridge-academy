import type { CSSProperties } from 'react';
import { OBJECT_DEFS, OBJECTS, type ObjectName } from './objects';

/** Shared gradients for every 3D object; rendered once by the site layout. */
export function ObjectDefs() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      style={{ position: 'absolute' }}
      dangerouslySetInnerHTML={{ __html: `<defs>${OBJECT_DEFS}</defs>` }}
    />
  );
}

type Props = {
  name: ObjectName;
  /** Position and size, e.g. { left: 20, top: 30, width: 90 } */
  style?: CSSProperties;
  /** Tilt in degrees, kept while floating */
  r?: number;
  float?: boolean;
  delay?: number;
};

/** A faux-3D academic object (flask, atom, books…) placed absolutely inside a relative box. */
export function Obj({ name, style, r, float = true, delay }: Props) {
  const s: CSSProperties & Record<string, string | number | undefined> = {
    position: 'absolute',
    overflow: 'visible',
    height: 'auto',
    aspectRatio: '1',
    ...style,
  };
  if (r !== undefined) s['--r'] = `${r}deg`;
  if (delay) s.animationDelay = `${delay}s`;
  return (
    <svg
      className={float ? 'fl' : undefined}
      aria-hidden="true"
      viewBox="0 0 100 100"
      style={s}
      dangerouslySetInnerHTML={{ __html: OBJECTS[name] }}
    />
  );
}

/** A glossy sphere in one of the palette colours. */
export function Ball({ tone, size, style }: { tone: 'so' | 'sp' | 'sb' | 'sc'; size: number; style?: CSSProperties }) {
  return <span aria-hidden="true" className={`${tone} fl`} style={{ position: 'absolute', width: size, height: size, ...style }} />;
}
