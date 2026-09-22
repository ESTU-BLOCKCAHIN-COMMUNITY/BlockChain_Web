'use client';

import { useEffect, useState } from 'react';
import Logo from './Logo';

const LINKS = [
  { href: '#hakkimizda', label: 'Hakkımızda' },
  { href: '#faaliyetler', label: 'Faaliyetler' },
  { href: '#etkinlikler', label: 'Etkinlikler' },
  { href: '#ekip', label: 'Ekip' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e) {
      if (e.key === 'Escape') setOpen(false);
    }
    function onResize() {
      if (window.innerWidth >= 900) setOpen(false);
    }
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className="nav">
      <div className="nav-in">
        <a className="brand" href="#ust" aria-label="ESTÜ Blockchain, başa dön" onClick={() => setOpen(false)}>
          <Logo />
          <span className="disp">ESTÜ Blockchain</span>
        </a>
        <nav className="links" aria-label="Ana menü">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
          <a className="join" href="#katil">Katıl</a>
        </nav>
        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
          aria-expanded={open}
          aria-controls="mobil-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <i></i><i></i><i></i>
        </button>
      </div>
      <nav id="mobil-menu" className={open ? 'nav-drawer open' : 'nav-drawer'} aria-label="Mobil menü">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
        <a className="join" href="#katil" onClick={() => setOpen(false)}>Katıl</a>
      </nav>
    </header>
  );
}
