import { getActivities, getGalleryItems } from '../lib/content';
import GalleryVideo from './GalleryVideo';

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

export default async function Activities() {
  const items = await getActivities();

  return (
    <section id="faaliyetler" className="sec sec-ground2" data-scene="ground">
      <div className="wrap">
        <div className="col wide">
          <p className="label">// 01 faaliyetler</p>
          <h2 className="disp">Kulüpte ne yapıyoruz?</h2>
          <div className="rows">
            {items.map((item) => (
              <div className={item.featured ? 'row row-featured' : 'row'} key={item.id}>
                <span className="n">{item.badge}</span>
                <div>
                  <h3>
                    {item.title}
                    {item.featured && <span className="chip-featured">Öne çıkan</span>}
                  </h3>
                  <p>{item.description}</p>
                  {item.gallery_key && <Gallery activityKey={item.gallery_key} />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
