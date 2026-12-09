-- Yaklaşan bloklar (Aralık 2026): yer tutucu kayıtları gerçek etkinliklerle değiştir
DELETE FROM events WHERE title = '[Etkinlik adı]';

INSERT INTO events (block_no, title, event_type, location, event_date, is_next, sort_order) VALUES
  ('001', 'Zcash Meetup', 'Meetup', '', '2026-12-16', true,  1),
  ('002', 'Bridge26',     '',       '', '2026-12-20', false, 2);
