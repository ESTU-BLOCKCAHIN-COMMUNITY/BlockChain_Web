import { getGalleryItems } from '../lib/content';
import GalleryVideo from './GalleryVideo';

const ITEMS = [
  {
    n: '#01',
    title: 'Atölye & Bootcamp',
    desc: 'Akıllı sözleşme yazımından test ve deploy sürecine uzanan canlı kodlama oturumları.',
    gallery: 'egitim',
  },
  {
    n: '#02',
    title: 'Hackathon',
    desc: 'Takım kurup kısa sürede çalışan bir prototip çıkardığımız üretim odaklı etkinlikler.',
    gallery: 'hackathon',
    featured: true,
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
            <GalleryVideo src={item.src} poster={item.poster_src} alt={item.alt} />
            <span className="gallery-cap">{item.alt}</span>
          </div>
        ) : (
          <div className="gallery-item" key={item.id}>
            <img src={item.src} alt={item.alt} loading="lazy" />
            <span className="gallery-cap">{item.alt}</span>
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
              <div className={item.featured ? 'row row-featured' : 'row'} key={item.n}>
                <span className="n">{item.n}</span>
                <div>
                  <h3>
                    {item.title}
                    {item.featured && <span className="chip-featured">Öne çıkan</span>}
                  </h3>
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
