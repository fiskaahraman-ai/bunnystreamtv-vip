'use client';
import { useEffect, useState } from 'react';
import Link from '@/components/Link';
import Wordmark from './Wordmark';
import { IcMenu, IcX } from './Icons';
import { nav } from '@/config/site';

export default function Masthead() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const shut = () => setOpen(false);

  return (
    <header className={`bz-top${open ? ' is-open' : ''}`}>
      <div className="bz-wrap bz-top-row">
        <Link href="/" className="bz-home" aria-label="BunnyStream TV home" onClick={shut}><Wordmark /></Link>
        <nav className="bz-menu" aria-label="Main">
          {nav.main.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <Link href="/pricing/" className="bz-btn bz-btn--small bz-top-cta">See prices</Link>
        <button type="button" className="bz-burger" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close the menu' : 'Open the menu'} onClick={() => setOpen((o) => !o)}>
          {open ? <IcX /> : <IcMenu />}
        </button>
      </div>
      <div id="mobile-menu" className={`bz-drawer${open ? ' is-open' : ''}`}>
        <nav aria-label="Mobile">
          <Link href="/" onClick={shut}>Home</Link>
          {nav.main.map((l) => <Link key={l.href} href={l.href} onClick={shut}>{l.label}</Link>)}
          {nav.more.map((l) => <Link key={l.href} href={l.href} onClick={shut}>{l.label}</Link>)}
        </nav>
      </div>
    </header>
  );
}
