-- ESTÜ Blockchain: şema + başlangıç içeriği (Neon SQL Editor'e yapıştırıp
-- tek seferde çalıştırın: https://console.neon.tech -> ilgili proje -> SQL Editor)

CREATE TABLE IF NOT EXISTS team_members (
  id SERIAL PRIMARY KEY,
  name TEXT,
  role TEXT NOT NULL,
  photo_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS events (
  id SERIAL PRIMARY KEY,
  block_no TEXT NOT NULL,
  title TEXT NOT NULL,
  event_type TEXT NOT NULL,
  location TEXT NOT NULL,
  event_date DATE,
  is_next BOOLEAN NOT NULL DEFAULT false,
  gallery_key TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS communities (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  lead_name TEXT,
  lead_photo_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS gallery_items (
  id SERIAL PRIMARY KEY,
  activity_key TEXT NOT NULL DEFAULT 'hackathon',
  media_type TEXT NOT NULL CHECK (media_type IN ('image', 'video')),
  src TEXT NOT NULL,
  poster_src TEXT,
  alt TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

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

INSERT INTO team_members (name, role, sort_order)
SELECT * FROM (VALUES
  (NULL, 'Kulüp Başkanı', 1),
  (NULL, 'Başkan Yardımcısı', 2),
  (NULL, '[Görev]', 3),
  ('[Unvan Ad Soyad]', 'Akademik Danışman', 4)
) AS v(name, role, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM team_members);

INSERT INTO events (block_no, title, event_type, location, is_next, sort_order)
SELECT * FROM (VALUES
  ('[no]', '[Etkinlik adı]', '[Tür]', '[Konum]', true, 1),
  ('[no]', '[Etkinlik adı]', '[Tür]', '[Konum]', false, 2),
  ('[no]', '[Etkinlik adı]', '[Tür]', '[Konum]', false, 3)
) AS v(block_no, title, event_type, location, is_next, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM events);

INSERT INTO communities (name, description, sort_order)
SELECT * FROM (VALUES
  ('DevTeam', '[Açıklama]', 1),
  ('İşbirliği ve Partnerlik', '[Açıklama]', 2),
  ('Tasarım ve Medya', '[Açıklama]', 3),
  ('Organizasyon', '[Açıklama]', 4)
) AS v(name, description, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM communities);

INSERT INTO gallery_items (activity_key, media_type, src, poster_src, alt, sort_order)
SELECT * FROM (VALUES
  ('hackathon', 'video', '/videos/hackathon-recap.mp4', '/videos/hackathon-recap-poster.jpg', 'Hackathon etkinliğinden kısa video', 0),
  ('hackathon', 'image', '/images/hackathon/hackathon-01.jpg', NULL, 'Ekip üyeleri hackathon molasında', 1),
  ('hackathon', 'image', '/images/hackathon/hackathon-02.jpg', NULL, 'Avalanche Builder Hub etkinliğinde topluluk fotoğrafı', 2),
  ('hackathon', 'image', '/images/hackathon/hackathon-03.jpg', NULL, 'ESTÜ Blockchain ve Avalanche Developer Academy katılımcıları', 3),
  ('hackathon', 'image', '/images/hackathon/hackathon-04.jpg', NULL, 'CertChain proje fikri üzerinde çalışan takım', 4),
  ('hackathon', 'image', '/images/hackathon/hackathon-05.jpg', NULL, 'Takım arkadaşlarıyla ideation oturumu', 5),
  ('hackathon', 'image', '/images/hackathon/hackathon-06.jpg', NULL, 'Proje geliştirme sırasında laptop başında çalışma', 6),
  ('hackathon', 'image', '/images/hackathon/hackathon-07.jpg', NULL, 'HealthChain AI proje sunumu', 7),
  ('hackathon', 'image', '/images/hackathon/hackathon-08.jpg', NULL, 'Avalanche sunumunu dinleyen katılımcılar', 8),
  ('hackathon', 'image', '/images/hackathon/hackathon-09.jpg', NULL, 'Monad Blitz Çanakkale hackathonunda bir katılımcı', 9)
) AS v(activity_key, media_type, src, poster_src, alt, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM gallery_items WHERE activity_key = 'hackathon');

INSERT INTO gallery_items (activity_key, media_type, src, poster_src, alt, sort_order)
SELECT * FROM (VALUES
  ('egitim', 'image', '/images/egitim/egitim-01.jpg', NULL, 'Blockchain101 eğitiminde sosyal medya bağlantıları slaydı', 0),
  ('egitim', 'image', '/images/egitim/egitim-02.jpg', NULL, 'Blockchain101 eğitiminin içindekiler slaydı', 1),
  ('egitim', 'image', '/images/egitim/egitim-03.jpg', NULL, 'Blockchain101 eğitiminde "Blockchain Nedir?" anlatımı', 2)
) AS v(activity_key, media_type, src, poster_src, alt, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM gallery_items WHERE activity_key = 'egitim');

INSERT INTO gallery_items (activity_key, media_type, src, poster_src, alt, sort_order)
SELECT * FROM (VALUES
  ('soylesi', 'image', '/images/soylesi/soylesi-01.jpg', NULL, 'BlockchainX İstanbul konferansında ESTÜ Blockchain ekibi', 0),
  ('soylesi', 'image', '/images/soylesi/soylesi-02.jpg', NULL, 'BlockchainX İstanbul''da kulüp üyeleri', 1),
  ('soylesi', 'image', '/images/soylesi/soylesi-03.jpg', NULL, '3. Gençlik Festivali''nde ESTÜ Blockchain standı', 2),
  ('soylesi', 'image', '/images/soylesi/soylesi-04.jpg', NULL, 'Google Developer Group etkinliğinde katılımcılarla grup fotoğrafı', 3),
  ('soylesi', 'image', '/images/soylesi/soylesi-05.jpg', NULL, 'Google Developer Group etkinliğinde bir sunumu dinleyen katılımcılar', 4)
) AS v(activity_key, media_type, src, poster_src, alt, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM gallery_items WHERE activity_key = 'soylesi');

INSERT INTO activities (badge, title, description, gallery_key, featured, sort_order)
SELECT * FROM (VALUES
  ('#01', 'Atölye & Bootcamp', 'Akıllı sözleşme yazımından test ve deploy sürecine uzanan canlı kodlama oturumları.', 'egitim', false, 1),
  ('#02', 'Hackathon', 'Takım kurup kısa sürede çalışan bir prototip çıkardığımız üretim odaklı etkinlikler.', 'hackathon', true, 2),
  ('#03', 'Açık Kaynak', 'Üyelerin GitHub üzerinde birlikte geliştirdiği, herkesin katkı verebileceği projeler.', NULL, false, 3),
  ('#04', 'Söyleşi & Mentorluk', 'Deneyimli geliştiricilerle teknik söyleşiler, kod inceleme ve birebir geri bildirim.', 'soylesi', false, 4)
) AS v(badge, title, description, gallery_key, featured, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM activities);
