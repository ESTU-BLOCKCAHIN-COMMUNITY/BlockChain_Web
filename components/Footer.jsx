import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-in">
        <div className="foot-top">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
            <Logo />
            <span className="disp" style={{ fontSize: '20px' }}>ESTÜ Blockchain</span>
          </span>
          <nav className="foot-links" aria-label="Alt menü">
            <a href="#hakkimizda">Hakkımızda</a>
            <a href="#faaliyetler">Faaliyetler</a>
            <a href="#etkinlikler">Etkinlikler</a>
            <a href="#ekip">Ekip</a>
          </nav>
        </div>
        <div className="foot-bot">
          <span>© 2026 ESTÜ Blockchain</span>
          <nav className="foot-social" aria-label="Sosyal medya">
            <a href="https://www.instagram.com/estu.blockchain/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://github.com/ESTU-BLOCKCAHIN-COMMUNITY" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/company/estu-blockchain-club/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:estublockchain7@gmail.com">E-posta</a>
          </nav>
          <span>Eskişehir Teknik Üniversitesi</span>
        </div>
      </div>
    </footer>
  );
}
