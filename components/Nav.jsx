import Logo from './Logo';

export default function Nav() {
  return (
    <header className="nav">
      <div className="nav-in">
        <a className="brand" href="#ust" aria-label="ESTÜ BlockChain, başa dön">
          <Logo />
          <span className="disp">ESTÜ BlockChain</span>
        </a>
        <nav className="links" aria-label="Ana menü">
          <a href="#hakkimizda">Hakkımızda</a>
          <a href="#faaliyetler">Faaliyetler</a>
          <a href="#etkinlikler">Etkinlikler</a>
          <a href="#ekip">Ekip</a>
          <a className="join" href="#katil">Katıl</a>
        </nav>
      </div>
    </header>
  );
}
