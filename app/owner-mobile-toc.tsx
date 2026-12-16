'use client';

import { useRef } from 'react';

type TocItem = { id: string; label: string };

export function OwnerMobileToc({ toc }: { toc: TocItem[] }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  return <details
    ref={detailsRef}
    className="owner-mobile-toc"
    onClick={(event) => {
      if ((event.target as HTMLElement).closest('a') && detailsRef.current) detailsRef.current.open = false;
    }}
  >
    <summary>Table of contents</summary>
    <nav aria-label="Table of contents mobile">
      <ol className="owner-mobile-toc-list">{toc.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ol>
    </nav>
  </details>;
}
