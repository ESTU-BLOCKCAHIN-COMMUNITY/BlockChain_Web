-- ESTÜ Blockchain: "BlockChain" yazımlarını standart "Blockchain" olarak düzeltir
-- (galeri açıklamaları ve olası diğer metin alanları). Neon SQL Editor'e
-- yapıştırıp çalıştırın: https://console.neon.tech -> ilgili proje -> SQL Editor
-- Tekrar çalıştırmak güvenlidir (yapılacak değişiklik kalmayınca hiçbir şeyi değiştirmez).

UPDATE gallery_items SET alt = REPLACE(alt, 'BlockChain', 'Blockchain') WHERE alt LIKE '%BlockChain%';
UPDATE team_members SET role = REPLACE(role, 'BlockChain', 'Blockchain') WHERE role LIKE '%BlockChain%';
UPDATE team_members SET name = REPLACE(name, 'BlockChain', 'Blockchain') WHERE name LIKE '%BlockChain%';
UPDATE communities SET name = REPLACE(name, 'BlockChain', 'Blockchain') WHERE name LIKE '%BlockChain%';
UPDATE communities SET description = REPLACE(description, 'BlockChain', 'Blockchain') WHERE description LIKE '%BlockChain%';
UPDATE events SET title = REPLACE(title, 'BlockChain', 'Blockchain') WHERE title LIKE '%BlockChain%';
UPDATE events SET event_type = REPLACE(event_type, 'BlockChain', 'Blockchain') WHERE event_type LIKE '%BlockChain%';
UPDATE events SET location = REPLACE(location, 'BlockChain', 'Blockchain') WHERE location LIKE '%BlockChain%';
UPDATE activities SET title = REPLACE(title, 'BlockChain', 'Blockchain') WHERE title LIKE '%BlockChain%';
UPDATE activities SET description = REPLACE(description, 'BlockChain', 'Blockchain') WHERE description LIKE '%BlockChain%';
