-- Yaklaşan bloklar (Aralık 2026): yer tutucu kayıtları gerçek etkinliklerle değiştir
DELETE FROM events WHERE title = '[Etkinlik adı]';

INSERT INTO events (block_no, title, event_type, location, event_date, is_next, sort_order) VALUES
  ('001', 'Zcash Meetup', 'Meetup', '', '2026-12-16', true,  1),
  ('002', 'Bridge26',     '',       '', '2026-12-20', false, 2);

-- Bridge'26 afiş bilgileri
UPDATE events
SET title = 'Bridge''26', event_type = 'Software, Blockchain & Cybersecurity Summit · 10.00–16.30',
    location = 'Vecihi Hürkuş Havacılık Müzesi, Eskişehir'
WHERE title = 'Bridge26';

-- Zcash meetup: afiş, Luma kaydı ve WhatsApp duyurusu bilgileri
ALTER TABLE events ADD COLUMN IF NOT EXISTS highlights TEXT NOT NULL DEFAULT '';
ALTER TABLE events ADD COLUMN IF NOT EXISTS register_url TEXT;

UPDATE events
SET title = 'Güvenlik Teknolojileri Meetup''ı × Zcash Türkiye Kampüs',
    event_type = 'Meetup · 18.00 · Konuşmacı: Batuhan Yıldırım (Zcash Community Grants)',
    location = 'Nevada Cafe, Eskişehir',
    highlights = E'Toplam 5.000 TL''ye varan ödüllü Kahoot yarışması\nKatılan herkese istediği kahve bizden\nİsteyenlere 5 $ değerinde Zcash hediye\nKontenjan sınırlı',
    register_url = 'https://luma.com/lc1ov2aj'
WHERE title = 'Zcash Meetup' AND event_date = '2026-12-16';
