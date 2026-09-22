-- ESTÜ Blockchain: "Faaliyetler" bölümünü admin'den düzenlenebilir yapan yeni tablo.
-- Neon SQL Editor'e yapıştırıp çalıştırın: https://console.neon.tech -> ilgili proje -> SQL Editor

CREATE TABLE IF NOT EXISTS activities (
  id SERIAL PRIMARY KEY,
  badge TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  gallery_key TEXT,
  featured BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO activities (badge, title, description, gallery_key, featured, sort_order)
SELECT * FROM (VALUES
  ('#01', 'Atölye & Bootcamp', 'Akıllı sözleşme yazımından test ve deploy sürecine uzanan canlı kodlama oturumları.', 'egitim', false, 1),
  ('#02', 'Hackathon', 'Takım kurup kısa sürede çalışan bir prototip çıkardığımız üretim odaklı etkinlikler.', 'hackathon', true, 2),
  ('#03', 'Açık Kaynak', 'Üyelerin GitHub üzerinde birlikte geliştirdiği, herkesin katkı verebileceği projeler.', NULL, false, 3),
  ('#04', 'Söyleşi & Mentorluk', 'Deneyimli geliştiricilerle teknik söyleşiler, kod inceleme ve birebir geri bildirim.', NULL, false, 4)
) AS v(badge, title, description, gallery_key, featured, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM activities);
