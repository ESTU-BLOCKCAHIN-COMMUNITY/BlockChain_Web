-- Topluluk liderleri güncellemesi (Aralık 2026)
--   DevTeam           -> Mustafa Yıldız
--   Tasarım ve Medya  -> Osman Emin Doğan
--   Organizasyon      -> Aziz Arslan (fotoğraf)
-- Fotoğraflar public/images/team/ altında; bu adresler site deploy edildikten
-- sonra çalışır.

UPDATE communities
SET lead_name = 'Mustafa Yıldız', lead_photo_url = '/images/team/mustafa-yildiz.jpg'
WHERE name = 'DevTeam';

UPDATE communities
SET lead_name = 'Osman Emin Doğan', lead_photo_url = '/images/team/osman-emin-dogan.jpg'
WHERE name = 'Tasarım ve Medya';

UPDATE communities
SET lead_photo_url = '/images/team/aziz-arslan.jpg'
WHERE name = 'Organizasyon';
