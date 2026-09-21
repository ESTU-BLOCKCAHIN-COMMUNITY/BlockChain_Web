-- Adds the "communities" table to an existing database that was set up
-- before this table existed. Safe to run even if the table already exists.
-- Paste into Neon's SQL Editor and run.

CREATE TABLE IF NOT EXISTS communities (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  lead_name TEXT,
  lead_photo_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO communities (name, description, sort_order)
SELECT * FROM (VALUES
  ('DevTeam', '[Açıklama]', 1),
  ('İşbirliği ve Partnerlik', '[Açıklama]', 2),
  ('Tasarım ve Medya', '[Açıklama]', 3),
  ('Organizasyon', '[Açıklama]', 4)
) AS v(name, description, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM communities);
