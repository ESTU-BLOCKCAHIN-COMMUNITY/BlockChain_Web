-- ESTÜ BlockChain: "Söyleşi & Mentorluk" faaliyetine galeri fotoğrafları ekler
-- (BlockchainX İstanbul, 3. Gençlik Festivali, Google Developer Group etkinliği).
-- Neon SQL Editor'e yapıştırıp çalıştırın: https://console.neon.tech -> ilgili proje -> SQL Editor

INSERT INTO gallery_items (activity_key, media_type, src, poster_src, alt, sort_order)
SELECT * FROM (VALUES
  ('soylesi', 'image', '/images/soylesi/soylesi-01.jpg', NULL, 'BlockchainX İstanbul konferansında ESTÜ BlockChain ekibi', 0),
  ('soylesi', 'image', '/images/soylesi/soylesi-02.jpg', NULL, 'BlockchainX İstanbul''da kulüp üyeleri', 1),
  ('soylesi', 'image', '/images/soylesi/soylesi-03.jpg', NULL, '3. Gençlik Festivali''nde ESTÜ BlockChain standı', 2),
  ('soylesi', 'image', '/images/soylesi/soylesi-04.jpg', NULL, 'Google Developer Group etkinliğinde katılımcılarla grup fotoğrafı', 3),
  ('soylesi', 'image', '/images/soylesi/soylesi-05.jpg', NULL, 'Google Developer Group etkinliğinde bir sunumu dinleyen katılımcılar', 4)
) AS v(activity_key, media_type, src, poster_src, alt, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM gallery_items WHERE activity_key = 'soylesi');

UPDATE activities SET gallery_key = 'soylesi' WHERE badge = '#04';
