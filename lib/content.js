import { query } from './db';

export async function getTeamMembers() {
  const { rows } = await query(
    'SELECT id, name, role, photo_url, sort_order FROM team_members ORDER BY sort_order, id'
  );
  return rows;
}

export async function getEvents() {
  const { rows } = await query(
    `SELECT id, block_no, title, event_type, location, event_date,
            to_char(event_date, 'YYYY-MM-DD') AS event_day, is_next, gallery_key,
            highlights, register_url, sort_order
     FROM events ORDER BY sort_order, id`
  );
  return rows;
}

export async function getGalleryItems(activityKey) {
  const { rows } = await query(
    `SELECT id, activity_key, media_type, src, poster_src, alt, sort_order
     FROM gallery_items WHERE activity_key = $1 ORDER BY sort_order, id`,
    [activityKey]
  );
  return rows;
}

// One round-trip for every gallery on the page instead of one query per
// activity; returns { [activity_key]: items[] }.
export async function getAllGalleryItems() {
  const { rows } = await query(
    `SELECT id, activity_key, media_type, src, poster_src, alt, sort_order
     FROM gallery_items ORDER BY sort_order, id`
  );
  const byKey = Object.create(null); // no prototype keys like 'constructor'
  for (const row of rows) (byKey[row.activity_key] ||= []).push(row);
  return byKey;
}

export async function addTeamMember({ name, role, photoUrl, sortOrder }) {
  await query(
    'INSERT INTO team_members (name, role, photo_url, sort_order) VALUES ($1, $2, $3, $4)',
    [name, role, photoUrl || null, sortOrder || 0]
  );
}

export async function updateTeamMember(id, { name, role, photoUrl, sortOrder }) {
  await query(
    'UPDATE team_members SET name = $2, role = $3, photo_url = $4, sort_order = $5 WHERE id = $1',
    [id, name, role, photoUrl || null, sortOrder || 0]
  );
}

export async function deleteTeamMember(id) {
  await query('DELETE FROM team_members WHERE id = $1', [id]);
}

export async function addEvent({ blockNo, title, eventType, location, eventDate, isNext, galleryKey, highlights, registerUrl, sortOrder }) {
  await query(
    `INSERT INTO events (block_no, title, event_type, location, event_date, is_next, gallery_key, highlights, register_url, sort_order)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
    [blockNo, title, eventType, location, eventDate || null, !!isNext, galleryKey || null, highlights || '', registerUrl || null, sortOrder || 0]
  );
}

export async function updateEvent(id, { blockNo, title, eventType, location, eventDate, isNext, galleryKey, highlights, registerUrl, sortOrder }) {
  await query(
    `UPDATE events SET block_no = $2, title = $3, event_type = $4, location = $5,
     event_date = $6, is_next = $7, gallery_key = $8, highlights = $9, register_url = $10,
     sort_order = $11 WHERE id = $1`,
    [id, blockNo, title, eventType, location, eventDate || null, !!isNext, galleryKey || null, highlights || '', registerUrl || null, sortOrder || 0]
  );
}

export async function deleteEvent(id) {
  await query('DELETE FROM events WHERE id = $1', [id]);
}

export async function addGalleryItem({ activityKey, mediaType, src, posterSrc, alt, sortOrder }) {
  await query(
    `INSERT INTO gallery_items (activity_key, media_type, src, poster_src, alt, sort_order)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [activityKey, mediaType, src, posterSrc || null, alt || '', sortOrder || 0]
  );
}

export async function deleteGalleryItem(id) {
  await query('DELETE FROM gallery_items WHERE id = $1', [id]);
}

export async function getCommunities() {
  const { rows } = await query(
    `SELECT id, name, description, lead_name, lead_photo_url, sort_order
     FROM communities ORDER BY sort_order, id`
  );
  return rows;
}

export async function addCommunity({ name, description, leadName, leadPhotoUrl, sortOrder }) {
  await query(
    `INSERT INTO communities (name, description, lead_name, lead_photo_url, sort_order)
     VALUES ($1, $2, $3, $4, $5)`,
    [name, description || '', leadName || null, leadPhotoUrl || null, sortOrder || 0]
  );
}

export async function updateCommunity(id, { name, description, leadName, leadPhotoUrl, sortOrder }) {
  await query(
    `UPDATE communities SET name = $2, description = $3, lead_name = $4, lead_photo_url = $5, sort_order = $6
     WHERE id = $1`,
    [id, name, description || '', leadName || null, leadPhotoUrl || null, sortOrder || 0]
  );
}

export async function deleteCommunity(id) {
  await query('DELETE FROM communities WHERE id = $1', [id]);
}

export async function getActivities() {
  const { rows } = await query(
    `SELECT id, badge, title, description, gallery_key, featured, sort_order
     FROM activities ORDER BY sort_order, id`
  );
  return rows;
}

export async function addActivity({ badge, title, description, galleryKey, featured, sortOrder }) {
  await query(
    `INSERT INTO activities (badge, title, description, gallery_key, featured, sort_order)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [badge || '', title, description || '', galleryKey || null, !!featured, sortOrder || 0]
  );
}

export async function updateActivity(id, { badge, title, description, galleryKey, featured, sortOrder }) {
  await query(
    `UPDATE activities SET badge = $2, title = $3, description = $4, gallery_key = $5,
     featured = $6, sort_order = $7 WHERE id = $1`,
    [id, badge || '', title, description || '', galleryKey || null, !!featured, sortOrder || 0]
  );
}

export async function deleteActivity(id) {
  await query('DELETE FROM activities WHERE id = $1', [id]);
}
