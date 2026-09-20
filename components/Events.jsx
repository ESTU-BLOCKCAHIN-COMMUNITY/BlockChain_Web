function ChainLink() {
  return (
    <div className="vl" aria-hidden="true">
      <svg width="28" height="44" viewBox="0 0 28 44" fill="none">
        <rect x="7" y="2" width="14" height="26" rx="7" stroke="currentColor" strokeWidth="3.5"></rect>
        <rect x="7" y="16" width="14" height="26" rx="7" stroke="currentColor" strokeWidth="3.5"></rect>
      </svg>
    </div>
  );
}

function EventCard({ next }) {
  return (
    <div className={next ? 'ev next' : 'ev'}>
      <div className="top">
        <span>BLOK #[no]</span>
        <span>[Tarih]</span>
      </div>
      <div>
        <h3>[Etkinlik adı]</h3>
        <p>[Tür · Konum]</p>
      </div>
      <a className="more" href="#katil">Detaylar →</a>
    </div>
  );
}

export default function Events() {
  return (
    <section id="etkinlikler" className="sec sec-ground" data-scene="ground">
      <div className="wrap">
        <div className="col r">
          <p className="label">// 02 etkinlikler</p>
          <h2 className="disp">Yaklaşan bloklar.</h2>
          <div className="chain">
            <EventCard next />
            <ChainLink />
            <EventCard />
            <ChainLink />
            <EventCard />
          </div>
        </div>
      </div>
    </section>
  );
}
