export default function Hero() {
  return (
    <section id="ust" className="sec sec-accent hero" data-scene="accent">
      <div className="wrap">
        <div className="col">
          <p className="eyebrow">// ESTÜ · Eskişehir Teknik Üniversitesi · Öğrenci Kulübü</p>
          <h1 className="disp" aria-label="ESTÜ BlockChain">
            <span className="w1" aria-hidden="true">BLOCK</span>
            <span className="w2" aria-hidden="true">CHAIN</span>
          </h1>
          <p className="tag disp">Öğren. Üret. Paylaş.</p>
          <p className="lead">
            Akıllı sözleşme, açık kaynak ve Web3: birlikte öğrenip, yazıp, yayınladığımız bir geliştirici topluluğu.
          </p>
          <div className="btns">
            <a className="btn btn-y" href="#katil">Kulübe katıl</a>
            <a className="btn btn-o" href="#etkinlikler">Etkinlikleri gör</a>
          </div>
        </div>
      </div>
      <div className="hint" aria-hidden="true">Kaydır ↓</div>
    </section>
  );
}
