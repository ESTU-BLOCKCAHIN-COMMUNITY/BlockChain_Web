-- Geçmiş etkinlikler: etkinliklere galeri bağlama + ARC House Meetup
ALTER TABLE events ADD COLUMN IF NOT EXISTS gallery_key TEXT;

INSERT INTO events (block_no, title, event_type, location, event_date, is_next, gallery_key, sort_order)
SELECT '000', 'ARC House × ESTÜ Blockchain Meetup', 'Meetup', 'ARC House', NULL, false, 'arc-meetup', 0
WHERE NOT EXISTS (SELECT 1 FROM events WHERE gallery_key = 'arc-meetup');

INSERT INTO gallery_items (activity_key, media_type, src, alt, sort_order)
SELECT 'arc-meetup', 'image', v.src, v.alt, v.ord
FROM (VALUES
  ('/images/arc-meetup/arc-meetup-01.jpg', 'Meetup: ARC House × ESTÜ Blockchain Kulübü', 1),
  ('/images/arc-meetup/arc-meetup-02.jpg', 'Bir araya geldik', 2),
  ('/images/arc-meetup/arc-meetup-03.jpg', 'Tanıştık, konuştuk, paylaştık', 3),
  ('/images/arc-meetup/arc-meetup-04.jpg', 'Bu kareler zincire eklendi', 4),
  ('/images/arc-meetup/arc-meetup-05.jpg', 'Teşekkürler! Bir sonraki etkinliğimizde görüşmek üzere', 5)
) AS v(src, alt, ord)
WHERE NOT EXISTS (SELECT 1 FROM gallery_items WHERE activity_key = 'arc-meetup');
