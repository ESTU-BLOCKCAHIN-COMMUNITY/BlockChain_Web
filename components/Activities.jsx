const ITEMS = [
  {
    n: '#01',
    title: 'Atölye & Bootcamp',
    desc: 'Akıllı sözleşme yazımından test ve deploy sürecine uzanan canlı kodlama oturumları.',
  },
  {
    n: '#02',
    title: 'Hackathon',
    desc: 'Takım kurup kısa sürede çalışan bir prototip çıkardığımız üretim odaklı etkinlikler.',
    gallery: true,
  },
  {
    n: '#03',
    title: 'Açık Kaynak',
    desc: 'Üyelerin GitHub üzerinde birlikte geliştirdiği, herkesin katkı verebileceği projeler.',
  },
  {
    n: '#04',
    title: 'Söyleşi & Mentorluk',
    desc: 'Deneyimli geliştiricilerle teknik söyleşiler, kod inceleme ve birebir geri bildirim.',
  },
];

const HACKATHON_PHOTOS = [
  { src: '/images/hackathon/hackathon-01.jpg', alt: 'Ekip üyeleri hackathon molasında' },
  { src: '/images/hackathon/hackathon-02.jpg', alt: 'Avalanche Builder Hub etkinliğinde topluluk fotoğrafı' },
  { src: '/images/hackathon/hackathon-03.jpg', alt: 'ESTÜ BlockChain ve Avalanche Developer Academy katılımcıları' },
  { src: '/images/hackathon/hackathon-04.jpg', alt: 'CertChain proje fikri üzerinde çalışan takım' },
  { src: '/images/hackathon/hackathon-05.jpg', alt: 'Takım arkadaşlarıyla ideation oturumu' },
  { src: '/images/hackathon/hackathon-06.jpg', alt: 'Proje geliştirme sırasında laptop başında çalışma' },
  { src: '/images/hackathon/hackathon-07.jpg', alt: 'HealthChain AI proje sunumu' },
  { src: '/images/hackathon/hackathon-08.jpg', alt: 'Avalanche sunumunu dinleyen katılımcılar' },
];

function HackathonGallery() {
  return (
    <div className="gallery" aria-label="Hackathon etkinliklerinden kareler">
      <div className="gallery-item gallery-video">
        <video
          src="/videos/hackathon-recap.mp4"
          poster="/videos/hackathon-recap-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          aria-label="Hackathon etkinliğinden kısa video"
        />
      </div>
      {HACKATHON_PHOTOS.map((p) => (
        <div className="gallery-item" key={p.src}>
          <img src={p.src} alt={p.alt} loading="lazy" />
        </div>
      ))}
    </div>
  );
}

export default function Activities() {
  return (
    <section id="faaliyetler" className="sec sec-ground2" data-scene="ground">
      <div className="wrap">
        <div className="col wide">
          <p className="label">// 01 faaliyetler</p>
          <h2 className="disp">Kulüpte ne yapıyoruz?</h2>
          <div className="rows">
            {ITEMS.map((item) => (
              <div className="row" key={item.n}>
                <span className="n">{item.n}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  {item.gallery && <HackathonGallery />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
