import { getGalleryItems } from '../lib/content';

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
    gallery: 'hackathon',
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

async function Gallery({ activityKey }) {
  const items = await getGalleryItems(activityKey);
  if (!items.length) return null;

  return (
    <div className="gallery" aria-label={`${activityKey} etkinliklerinden kareler`}>
      {items.map((item) =>
        item.media_type === 'video' ? (
          <div className="gallery-item gallery-video" key={item.id}>
            <video
              src={item.src}
              poster={item.poster_src || undefined}
              autoPlay
              muted
              loop
              playsInline
              aria-label={item.alt}
            />
          </div>
        ) : (
          <div className="gallery-item" key={item.id}>
            <img src={item.src} alt={item.alt} loading="lazy" />
          </div>
        )
      )}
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
                  {item.gallery && <Gallery activityKey={item.gallery} />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
