import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-in">
        <div className="foot-top">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
            <Logo />
            <span className="disp" style={{ fontSize: '20px' }}>ESTÜ BlockChain</span>
          </span>
          <nav className="foot-links" aria-label="Alt menü">
            <a href="#hakkimizda">Hakkımızda</a>
            <a href="#faaliyetler">Faaliyetler</a>
            <a href="#etkinlikler">Etkinlikler</a>
            <a href="#ekip">Ekip</a>
          </nav>
        </div>
        <div className="foot-bot">
          <span>© 2026 ESTÜ BlockChain</span>
          <span>Eskişehir Teknik Üniversitesi</span>
        </div>
      </div>
    </footer>
  );
}
