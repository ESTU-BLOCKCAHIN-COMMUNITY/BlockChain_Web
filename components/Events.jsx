import { Fragment } from 'react';
import { getEvents } from '../lib/content';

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

function formatDate(d) {
  if (!d) return '[Tarih]';
  return new Date(d).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
}

function EventCard({ event }) {
  const details = [event.event_type, event.location].filter(Boolean).join(' · ');
  return (
    <div className={event.is_next ? 'ev next' : 'ev'}>
      <div className="top">
        <span>BLOK #{event.block_no}</span>
        <span>{formatDate(event.event_date)}</span>
      </div>
      <div>
        <h3>{event.title}</h3>
        {details && <p>{details}</p>}
      </div>
      <a className="more" href="#katil">Detaylar →</a>
    </div>
  );
}

export default async function Events() {
  const events = await getEvents();

  return (
    <section id="etkinlikler" className="sec sec-ground" data-scene="ground">
      <div className="wrap">
        <div className="col r">
          <p className="label">// 02 etkinlikler</p>
          <h2 className="disp">Yaklaşan bloklar.</h2>
          <div className="chain">
            {events.map((event, i) => (
              <Fragment key={event.id}>
                {i > 0 && <ChainLink />}
                <EventCard event={event} />
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
