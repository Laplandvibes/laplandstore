import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

/** Teksti, jossa voi olla markdown-linkkejä muodossa [nimi](osoite). */
function osat(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0; let m: RegExpExecArray | null; let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const label = m[1]; const to = m[2];
    if (to.startsWith('/')) {
      parts.push(<Link key={i++} to={to} className="sk-linkki">{label}</Link>);
    } else if (to.startsWith('#')) {
      parts.push(<a key={i++} href={to} className="sk-linkki">{label}</a>);
    } else {
      parts.push(<a key={i++} href={to} target="_blank" rel="noopener" className="sk-linkki">{label}</a>);
    }
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export function InlineText({ text }: { text: string }) {
  return <>{osat(text)}</>;
}

export default function RichText({ text, className }: { text: string; className?: string }) {
  return <p className={className}>{osat(text)}</p>;
}
