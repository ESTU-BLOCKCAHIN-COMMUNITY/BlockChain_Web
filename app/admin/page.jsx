import { cookies } from 'next/headers';
import { verifySessionToken, ADMIN_COOKIE_NAME } from '../../lib/auth';
import { getTeamMembers, getEvents, getGalleryItems, getCommunities } from '../../lib/content';
import {
  loginAction,
  logoutAction,
  addTeamMemberAction,
  updateTeamMemberAction,
  deleteTeamMemberAction,
  addEventAction,
  updateEventAction,
  deleteEventAction,
  addGalleryItemAction,
  deleteGalleryItemAction,
  addCommunityAction,
  updateCommunityAction,
  deleteCommunityAction,
} from './actions';

export const dynamic = 'force-dynamic';

async function isAuthed() {
  const jar = await cookies();
  return verifySessionToken(jar.get(ADMIN_COOKIE_NAME)?.value);
}

function LoginForm({ error }) {
  return (
    <div className="admin-login">
      <h1>Yönetim Girişi</h1>
      <form action={loginAction}>
        <input type="password" name="password" placeholder="Şifre" required autoFocus />
        <button type="submit">Giriş yap</button>
      </form>
      {error && <p className="admin-error">Şifre hatalı.</p>}
    </div>
  );
}

function TeamSection({ members }) {
  return (
    <section>
      <h2>Ekip</h2>
      <div className="admin-table-wrap"><table>
        <thead>
          <tr><th>Ad Soyad</th><th>Görev</th><th>Fotoğraf URL</th><th>Sıra</th><th></th></tr>
        </thead>
        <tbody>
          {members.map((m) => {
            const formId = `team-form-${m.id}`;
            return (
              <tr key={m.id}>
                <td><input form={formId} name="name" defaultValue={m.name || ''} placeholder="[Ad Soyad]" /></td>
                <td><input form={formId} name="role" defaultValue={m.role} required /></td>
                <td><input form={formId} name="photoUrl" defaultValue={m.photo_url || ''} placeholder="/images/..." /></td>
                <td><input form={formId} name="sortOrder" type="number" defaultValue={m.sort_order} className="admin-num" /></td>
                <td className="admin-actions">
                  <button type="submit" form={formId}>Kaydet</button>
                  <form action={deleteTeamMemberAction} className="admin-inline-form">
                    <input type="hidden" name="id" value={m.id} />
                    <button type="submit" className="admin-danger">Sil</button>
                  </form>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table></div>
      {members.map((m) => (
        <form key={m.id} id={`team-form-${m.id}`} action={updateTeamMemberAction} hidden>
          <input type="hidden" name="id" value={m.id} />
        </form>
      ))}
      <h3>Yeni ekip üyesi</h3>
      <form action={addTeamMemberAction} className="admin-add-form">
        <input name="name" placeholder="Ad Soyad (boş bırakılabilir)" />
        <input name="role" placeholder="Görev" required />
        <input name="photoUrl" placeholder="Fotoğraf URL" />
        <input name="sortOrder" type="number" placeholder="Sıra" defaultValue={0} className="admin-num" />
        <button type="submit">Ekle</button>
      </form>
    </section>
  );
}

function EventsSection({ events }) {
  return (
    <section>
      <h2>Etkinlikler</h2>
      <div className="admin-table-wrap"><table>
        <thead>
          <tr><th>Blok #</th><th>Başlık</th><th>Tür</th><th>Konum</th><th>Tarih</th><th>Sıradaki?</th><th>Sıra</th><th></th></tr>
        </thead>
        <tbody>
          {events.map((e) => {
            const formId = `event-form-${e.id}`;
            return (
              <tr key={e.id}>
                <td><input form={formId} name="blockNo" defaultValue={e.block_no} className="admin-num" /></td>
                <td><input form={formId} name="title" defaultValue={e.title} required /></td>
                <td><input form={formId} name="eventType" defaultValue={e.event_type} /></td>
                <td><input form={formId} name="location" defaultValue={e.location} /></td>
                <td><input form={formId} name="eventDate" type="date" defaultValue={e.event_date ? String(e.event_date).slice(0, 10) : ''} /></td>
                <td><input form={formId} name="isNext" type="checkbox" defaultChecked={e.is_next} /></td>
                <td><input form={formId} name="sortOrder" type="number" defaultValue={e.sort_order} className="admin-num" /></td>
                <td className="admin-actions">
                  <button type="submit" form={formId}>Kaydet</button>
                  <form action={deleteEventAction} className="admin-inline-form">
                    <input type="hidden" name="id" value={e.id} />
                    <button type="submit" className="admin-danger">Sil</button>
                  </form>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table></div>
      {events.map((e) => (
        <form key={e.id} id={`event-form-${e.id}`} action={updateEventAction} hidden>
          <input type="hidden" name="id" value={e.id} />
        </form>
      ))}
      <h3>Yeni etkinlik</h3>
      <form action={addEventAction} className="admin-add-form">
        <input name="blockNo" placeholder="Blok #" className="admin-num" />
        <input name="title" placeholder="Başlık" required />
        <input name="eventType" placeholder="Tür" />
        <input name="location" placeholder="Konum" />
        <input name="eventDate" type="date" />
        <label><input name="isNext" type="checkbox" /> Sıradaki</label>
        <input name="sortOrder" type="number" placeholder="Sıra" defaultValue={0} className="admin-num" />
        <button type="submit">Ekle</button>
      </form>
    </section>
  );
}

function GallerySection({ title, activityKey, items }) {
  return (
    <section>
      <h2>{title}</h2>
      <div className="admin-table-wrap"><table>
        <thead>
          <tr><th>Tür</th><th>Kaynak</th><th>Poster (video)</th><th>Alt metin</th><th>Sıra</th><th></th></tr>
        </thead>
        <tbody>
          {items.map((g) => (
            <tr key={g.id}>
              <td>{g.media_type}</td>
              <td className="admin-src">{g.src}</td>
              <td className="admin-src">{g.poster_src || '—'}</td>
              <td>{g.alt}</td>
              <td>{g.sort_order}</td>
              <td className="admin-actions">
                <form action={deleteGalleryItemAction}>
                  <input type="hidden" name="id" value={g.id} />
                  <button type="submit" className="admin-danger">Sil</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table></div>
      <h3>Yeni galeri öğesi</h3>
      <p className="admin-hint">Görsel/video dosyasını önce <code>public/images/</code> veya <code>public/videos/</code> altına ekleyip yolunu buraya yazın.</p>
      <form action={addGalleryItemAction} className="admin-add-form">
        <input type="hidden" name="activityKey" value={activityKey} />
        <select name="mediaType" defaultValue="image">
          <option value="image">Fotoğraf</option>
          <option value="video">Video</option>
        </select>
        <input name="src" placeholder={`/images/${activityKey}/yeni.jpg`} required />
        <input name="posterSrc" placeholder="Video poster (opsiyonel)" />
        <input name="alt" placeholder="Alt metin" />
        <input name="sortOrder" type="number" placeholder="Sıra" defaultValue={0} className="admin-num" />
        <button type="submit">Ekle</button>
      </form>
    </section>
  );
}

function CommunitiesSection({ communities }) {
  return (
    <section>
      <h2>Topluluklar</h2>
      <div className="admin-table-wrap"><table>
        <thead>
          <tr><th>Ad</th><th>Açıklama</th><th>Sorumlu Ad Soyad</th><th>Sorumlu Fotoğraf URL</th><th>Sıra</th><th></th></tr>
        </thead>
        <tbody>
          {communities.map((c) => {
            const formId = `community-form-${c.id}`;
            return (
              <tr key={c.id}>
                <td><input form={formId} name="name" defaultValue={c.name} required /></td>
                <td><input form={formId} name="description" defaultValue={c.description || ''} placeholder="[Açıklama]" /></td>
                <td><input form={formId} name="leadName" defaultValue={c.lead_name || ''} placeholder="[Ad Soyad]" /></td>
                <td><input form={formId} name="leadPhotoUrl" defaultValue={c.lead_photo_url || ''} placeholder="/images/..." /></td>
                <td><input form={formId} name="sortOrder" type="number" defaultValue={c.sort_order} className="admin-num" /></td>
                <td className="admin-actions">
                  <button type="submit" form={formId}>Kaydet</button>
                  <form action={deleteCommunityAction} className="admin-inline-form">
                    <input type="hidden" name="id" value={c.id} />
                    <button type="submit" className="admin-danger">Sil</button>
                  </form>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table></div>
      {communities.map((c) => (
        <form key={c.id} id={`community-form-${c.id}`} action={updateCommunityAction} hidden>
          <input type="hidden" name="id" value={c.id} />
        </form>
      ))}
      <h3>Yeni topluluk</h3>
      <form action={addCommunityAction} className="admin-add-form">
        <input name="name" placeholder="Ad (örn. DevTeam)" required />
        <input name="description" placeholder="Açıklama" />
        <input name="leadName" placeholder="Sorumlu Ad Soyad" />
        <input name="leadPhotoUrl" placeholder="Sorumlu Fotoğraf URL" />
        <input name="sortOrder" type="number" placeholder="Sıra" defaultValue={0} className="admin-num" />
        <button type="submit">Ekle</button>
      </form>
    </section>
  );
}

export default async function AdminPage({ searchParams }) {
  const authed = await isAuthed();
  const params = await searchParams;

  if (!authed) {
    return (
      <div className="admin-body">
        <LoginForm error={params?.error} />
      </div>
    );
  }

  const [members, events, hackathonItems, egitimItems, communities] = await Promise.all([
    getTeamMembers(),
    getEvents(),
    getGalleryItems('hackathon'),
    getGalleryItems('egitim'),
    getCommunities(),
  ]);

  return (
    <div className="admin-body">
      <div className="admin-wrap">
        <header className="admin-header">
          <h1>ESTÜ BlockChain · Yönetim</h1>
          <form action={logoutAction}><button type="submit">Çıkış yap</button></form>
        </header>
        <TeamSection members={members} />
        <CommunitiesSection communities={communities} />
        <EventsSection events={events} />
        <GallerySection title="Eğitim Galerisi" activityKey="egitim" items={egitimItems} />
        <GallerySection title="Hackathon Galerisi" activityKey="hackathon" items={hackathonItems} />
      </div>
    </div>
  );
}
