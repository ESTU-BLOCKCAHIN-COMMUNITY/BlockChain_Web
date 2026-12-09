-- Ekip güncellemesi (Aralık 2026)
--   Aziz Arslan (Başkan Yardımcısı) -> fotoğraf
--   Burcu Yılmazel (Akademik Danışman) -> fotoğraf
--   Boş "[Görev]" kaydı kaldırıldı
UPDATE team_members SET photo_url = '/images/team/aziz-arslan.jpg'
WHERE name = 'Aziz Arslan';

UPDATE team_members SET photo_url = '/images/team/burcu-yilmazel.jpg'
WHERE name = 'Burcu Yılmazel';

DELETE FROM team_members WHERE COALESCE(name, '') = '' AND role = '[Görev]';
