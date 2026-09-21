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

function DeleteButton({ action, id }) {
  return (
    <form action={action} className="admin-inline-form">
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="admin-danger">Sil</button>
    </form>
  );
}

function TeamSection({ members }) {
  return (
    <section id="ekip-yon">
      <h2>Ekip <span className="admin-count">{members.length}</span></h2>
      <div className="admin-cards">
        {members.map((m) => (
          <div className="admin-card" key={m.id}>
            <form action={updateTeamMemberAction} className="admin-fields">
              <input type="hidden" name="id" value={m.id} />
              <label>Ad Soyad<input name="name" defaultValue={m.name || ''} placeholder="[Ad Soyad]" /></label>
              <label>Görev<input name="role" defaultValue={m.role} required /></label>
              <label>Fotoğraf URL<input name="photoUrl" defaultValue={m.photo_url || ''} placeholder="/images/..." /></label>
              <label className="admin-field-narrow">Sıra<input name="sortOrder" type="number" defaultValue={m.sort_order} /></label>
              <div className="admin-card-actions">
                <button type="submit">Kaydet</button>
                <DeleteButton action={deleteTeamMemberAction} id={m.id} />
              </div>
            </form>
          </div>
        ))}
        <div className="admin-card admin-card-new">
          <p className="admin-card-new-label">+ Yeni ekip üyesi</p>
          <form action={addTeamMemberAction} className="admin-fields">
            <label>Ad Soyad<input name="name" placeholder="Boş bırakılabilir" /></label>
            <label>Görev<input name="role" required /></label>
            <label>Fotoğraf URL<input name="photoUrl" placeholder="/images/..." /></label>
            <label className="admin-field-narrow">Sıra<input name="sortOrder" type="number" defaultValue={0} /></label>
            <div className="admin-card-actions">
              <button type="submit">Ekle</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function CommunitiesSection({ communities }) {
  return (
    <section id="topluluklar-yon">
      <h2>Topluluklar <span className="admin-count">{communities.length}</span></h2>
      <div className="admin-cards">
        {communities.map((c) => (
          <div className="admin-card" key={c.id}>
            <form action={updateCommunityAction} className="admin-fields">
              <input type="hidden" name="id" value={c.id} />
              <label>Ad<input name="name" defaultValue={c.name} required /></label>
              <label className="admin-field-wide">Açıklama<input name="description" defaultValue={c.description || ''} placeholder="[Açıklama]" /></label>
              <label>Sorumlu Ad Soyad<input name="leadName" defaultValue={c.lead_name || ''} placeholder="[Ad Soyad]" /></label>
              <label>Sorumlu Fotoğraf URL<input name="leadPhotoUrl" defaultValue={c.lead_photo_url || ''} placeholder="/images/..." /></label>
              <label className="admin-field-narrow">Sıra<input name="sortOrder" type="number" defaultValue={c.sort_order} /></label>
              <div className="admin-card-actions">
                <button type="submit">Kaydet</button>
                <DeleteButton action={deleteCommunityAction} id={c.id} />
              </div>
            </form>
          </div>
        ))}
        <div className="admin-card admin-card-new">
          <p className="admin-card-new-label">+ Yeni topluluk</p>
          <form action={addCommunityAction} className="admin-fields">
            <label>Ad<input name="name" placeholder="örn. DevTeam" required /></label>
            <label className="admin-field-wide">Açıklama<input name="description" /></label>
            <label>Sorumlu Ad Soyad<input name="leadName" /></label>
            <label>Sorumlu Fotoğraf URL<input name="leadPhotoUrl" placeholder="/images/..." /></label>
            <label className="admin-field-narrow">Sıra<input name="sortOrder" type="number" defaultValue={0} /></label>
            <div className="admin-card-actions">
              <button type="submit">Ekle</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function EventsSection({ events }) {
  return (
    <section id="etkinlikler-yon">
      <h2>Etkinlikler <span className="admin-count">{events.length}</span></h2>
      <div className="admin-cards">
        {events.map((e) => (
          <div className="admin-card" key={e.id}>
            <form action={updateEventAction} className="admin-fields">
              <input type="hidden" name="id" value={e.id} />
              <label className="admin-field-narrow">Blok #<input name="blockNo" defaultValue={e.block_no} /></label>
              <label>Başlık<input name="title" defaultValue={e.title} required /></label>
              <label>Tür<input name="eventType" defaultValue={e.event_type} /></label>
              <label>Konum<input name="location" defaultValue={e.location} /></label>
              <label>Tarih<input name="eventDate" type="date" defaultValue={e.event_date ? String(e.event_date).slice(0, 10) : ''} /></label>
              <label className="admin-field-narrow">Sıra<input name="sortOrder" type="number" defaultValue={e.sort_order} /></label>
              <label className="admin-checkbox-field"><input name="isNext" type="checkbox" defaultChecked={e.is_next} /> Sıradaki etkinlik</label>
              <div className="admin-card-actions">
                <button type="submit">Kaydet</button>
                <DeleteButton action={deleteEventAction} id={e.id} />
              </div>
            </form>
          </div>
        ))}
        <div className="admin-card admin-card-new">
          <p className="admin-card-new-label">+ Yeni etkinlik</p>
          <form action={addEventAction} className="admin-fields">
            <label className="admin-field-narrow">Blok #<input name="blockNo" /></label>
            <label>Başlık<input name="title" required /></label>
            <label>Tür<input name="eventType" /></label>
            <label>Konum<input name="location" /></label>
            <label>Tarih<input name="eventDate" type="date" /></label>
            <label className="admin-field-narrow">Sıra<input name="sortOrder" type="number" defaultValue={0} /></label>
            <label className="admin-checkbox-field"><input name="isNext" type="checkbox" /> Sıradaki etkinlik</label>
            <div className="admin-card-actions">
              <button type="submit">Ekle</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function GalleryThumb({ item }) {
  if (item.media_type === 'video') {
    return item.poster_src ? (
      <img className="admin-thumb" src={item.poster_src} alt="" />
    ) : (
      <div className="admin-thumb admin-thumb-empty">Video</div>
    );
  }
  return <img className="admin-thumb" src={item.src} alt="" />;
}

function GallerySection({ id, title, activityKey, items }) {
  return (
    <section id={id}>
      <h2>{title} <span className="admin-count">{items.length}</span></h2>
      <div className="admin-cards">
        {items.map((g) => (
          <div className="admin-card admin-card-gallery" key={g.id}>
            <GalleryThumb item={g} />
            <div className="admin-gallery-info">
              <p className="admin-gallery-alt">{g.alt || <em>alt metin yok</em>}</p>
              <p className="admin-src">{g.src}</p>
              <DeleteButton action={deleteGalleryItemAction} id={g.id} />
            </div>
          </div>
        ))}
        <div className="admin-card admin-card-new">
          <p className="admin-card-new-label">+ Yeni galeri öğesi</p>
          <p className="admin-hint">Görsel/video dosyasını önce <code>public/images/</code> veya <code>public/videos/</code> altına ekleyip yolunu buraya yazın.</p>
          <form action={addGalleryItemAction} className="admin-fields">
            <input type="hidden" name="activityKey" value={activityKey} />
            <label>Tür
              <select name="mediaType" defaultValue="image">
                <option value="image">Fotoğraf</option>
                <option value="video">Video</option>
              </select>
            </label>
            <label className="admin-field-wide">Kaynak<input name="src" placeholder={`/images/${activityKey}/yeni.jpg`} required /></label>
            <label className="admin-field-wide">Video poster (opsiyonel)<input name="posterSrc" /></label>
            <label className="admin-field-wide">Alt metin<input name="alt" /></label>
            <label className="admin-field-narrow">Sıra<input name="sortOrder" type="number" defaultValue={0} /></label>
            <div className="admin-card-actions">
              <button type="submit">Ekle</button>
            </div>
          </form>
        </div>
      </div>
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
        <nav className="admin-nav">
          <a href="#ekip-yon">Ekip</a>
          <a href="#topluluklar-yon">Topluluklar</a>
          <a href="#etkinlikler-yon">Etkinlikler</a>
          <a href="#egitim-galeri-yon">Eğitim Galerisi</a>
          <a href="#hackathon-galeri-yon">Hackathon Galerisi</a>
        </nav>
        <TeamSection members={members} />
        <CommunitiesSection communities={communities} />
        <EventsSection events={events} />
        <GallerySection id="egitim-galeri-yon" title="Eğitim Galerisi" activityKey="egitim" items={egitimItems} />
        <GallerySection id="hackathon-galeri-yon" title="Hackathon Galerisi" activityKey="hackathon" items={hackathonItems} />
      </div>
    </div>
  );
}
