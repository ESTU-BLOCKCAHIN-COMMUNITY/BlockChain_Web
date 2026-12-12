import { Fragment } from 'react';
import Image from 'next/image';
import { getEvents, getAllGalleryItems } from '../lib/content';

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

// event_day is the DATE column as 'YYYY-MM-DD', so formatting in UTC never
// shifts it by a day whatever timezone the server runs in.
function formatDate(day) {
  if (!day) return null;
  return new Date(`${day}T00:00:00Z`).toLocaleDateString('tr-TR', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });
}

function todayInTurkey() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Istanbul' });
}

// Past = the date has gone by; an undated event with a gallery is a recap.
function isPast(event, today) {
  if (event.event_day) return event.event_day < today;
  return !!event.gallery_key;
}

function details(event) {
  return [event.event_type, event.location].filter(Boolean).join(' · ');
}

function highlightLines(event) {
  return (event.highlights || '').split('\n').map((l) => l.trim()).filter(Boolean);
}

function EventCard({ event }) {
  const info = details(event);
  const perks = highlightLines(event);
  return (
    <div className={event.is_next ? 'ev next' : 'ev'}>
      <div className="top">
        <span>BLOK #{event.block_no}</span>
        <span>{formatDate(event.event_day) || '[Tarih]'}</span>
      </div>
      <div>
        <h3>{event.title}</h3>
        {info && <p>{info}</p>}
      </div>
      {perks.length > 0 && (
        <ul className="ev-perks">
          {perks.map((line) => <li key={line}>{line}</li>)}
        </ul>
      )}
      {event.register_url ? (
        <a className="more" href={event.register_url} target="_blank" rel="noopener noreferrer">Kayıt ol →</a>
      ) : (
        <a className="more" href="#katil">Detaylar →</a>
      )}
    </div>
  );
}

function PastEventCard({ event, items }) {
  const info = details(event);
  const date = formatDate(event.event_day);
  return (
    <article className="ev ev-past">
      <div className="top">
        <span>BLOK #{event.block_no} · onaylandı ✓</span>
        {date && <span>{date}</span>}
      </div>
      <div>
        <h3>{event.title}</h3>
        {info && <p>{info}</p>}
      </div>
      {items?.length > 0 && (
        <div className="ev-strip" tabIndex={0} aria-label={`${event.title} görselleri, yatay kaydırılabilir`}>
          {items.filter((it) => it.media_type !== 'video').map((it) => (
            <div className="ev-slide" key={it.id}>
              <Image src={it.src} alt={it.alt || ''} width={540} height={675} sizes="(max-width: 899px) 62vw, 240px" />
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

export default async function Events() {
  const [events, galleries] = await Promise.all([getEvents(), getAllGalleryItems()]);
  const today = todayInTurkey();
  const upcoming = events.filter((e) => !isPast(e, today));
  // most recent first
  const past = events.filter((e) => isPast(e, today)).sort((a, b) => (b.event_day || '').localeCompare(a.event_day || ''));

  return (
    <section id="etkinlikler" className="sec sec-ground" data-scene="ground">
      <div className="wrap">
        <div className="col r">
          <p className="label">// 02 etkinlikler</p>
          <h2 className="disp">Yaklaşan bloklar.</h2>
          {upcoming.length > 0 ? (
            <div className="chain">
              {upcoming.map((event, i) => (
                <Fragment key={event.id}>
                  {i > 0 && <ChainLink />}
                  <EventCard event={event} />
                </Fragment>
              ))}
            </div>
          ) : (
            <p className="ev-empty">Yeni bloklar yakında kazılacak. Takipte kal.</p>
          )}
          {past.length > 0 && (
            <>
              <p className="label ev-past-label">// geçmiş bloklar</p>
              <div className="chain chain-past">
                {past.map((event) => (
                  <PastEventCard key={event.id} event={event} items={galleries[event.gallery_key]} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
