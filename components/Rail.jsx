const SECTIONS = [
  { href: '#ust', label: 'Ana sayfa' },
  { href: '#hakkimizda', label: 'Hakkımızda' },
  { href: '#faaliyetler', label: 'Faaliyetler' },
  { href: '#etkinlikler', label: 'Etkinlikler' },
  { href: '#ekip', label: 'Ekip' },
  { href: '#katil', label: 'Katıl' },
];

export default function Rail() {
  return (
    <nav className="rail" aria-label="Bölümler">
      {SECTIONS.map((s) => (
        <a key={s.href} href={s.href} aria-label={s.label}>
          <i></i>
        </a>
      ))}
    </nav>
  );
}
