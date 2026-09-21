-- Adds the Blockchain101 eğitim gallery items to an existing database.
-- No schema change (gallery_items already exists) — safe to run any time.
-- Paste into Neon's SQL Editor and run.

INSERT INTO gallery_items (activity_key, media_type, src, poster_src, alt, sort_order)
SELECT * FROM (VALUES
  ('egitim', 'image', '/images/egitim/egitim-01.jpg', NULL, 'Blockchain101 eğitiminde sosyal medya bağlantıları slaydı', 0),
  ('egitim', 'image', '/images/egitim/egitim-02.jpg', NULL, 'Blockchain101 eğitiminin içindekiler slaydı', 1),
  ('egitim', 'image', '/images/egitim/egitim-03.jpg', NULL, 'Blockchain101 eğitiminde "Blockchain Nedir?" anlatımı', 2)
) AS v(activity_key, media_type, src, poster_src, alt, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM gallery_items WHERE activity_key = 'egitim');
