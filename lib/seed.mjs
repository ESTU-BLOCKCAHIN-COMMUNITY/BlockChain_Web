// One-off seed: populates the DB with the content that used to be hardcoded
// in the components. Run with: node lib/seed.mjs

import pg from 'pg';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error('DATABASE_URL ortam değişkeni tanımlı değil.');
  process.exit(1);
}

const pool = new pg.Pool({ connectionString });

const TEAM = [
  { name: null, role: 'Kulüp Başkanı', sortOrder: 1 },
  { name: null, role: 'Başkan Yardımcısı', sortOrder: 2 },
  { name: null, role: '[Görev]', sortOrder: 3 },
  { name: '[Unvan Ad Soyad]', role: 'Akademik Danışman', sortOrder: 4 },
];

const EVENTS = [
  { blockNo: '[no]', title: '[Etkinlik adı]', eventType: '[Tür]', location: '[Konum]', isNext: true, sortOrder: 1 },
  { blockNo: '[no]', title: '[Etkinlik adı]', eventType: '[Tür]', location: '[Konum]', isNext: false, sortOrder: 2 },
  { blockNo: '[no]', title: '[Etkinlik adı]', eventType: '[Tür]', location: '[Konum]', isNext: false, sortOrder: 3 },
];

const COMMUNITIES = [
  { name: 'DevTeam', description: '[Açıklama]', sortOrder: 1 },
  { name: 'İşbirliği ve Partnerlik', description: '[Açıklama]', sortOrder: 2 },
  { name: 'Tasarım ve Medya', description: '[Açıklama]', sortOrder: 3 },
  { name: 'Organizasyon', description: '[Açıklama]', sortOrder: 4 },
];

const EGITIM_GALLERY = [
  { mediaType: 'image', src: '/images/egitim/egitim-01.jpg', alt: 'Blockchain101 eğitiminde sosyal medya bağlantıları slaydı', sortOrder: 0 },
  { mediaType: 'image', src: '/images/egitim/egitim-02.jpg', alt: 'Blockchain101 eğitiminin içindekiler slaydı', sortOrder: 1 },
  { mediaType: 'image', src: '/images/egitim/egitim-03.jpg', alt: 'Blockchain101 eğitiminde "Blockchain Nedir?" anlatımı', sortOrder: 2 },
];

const ACTIVITIES = [
  { badge: '#01', title: 'Atölye & Bootcamp', description: 'Akıllı sözleşme yazımından test ve deploy sürecine uzanan canlı kodlama oturumları.', galleryKey: 'egitim', featured: false, sortOrder: 1 },
  { badge: '#02', title: 'Hackathon', description: 'Takım kurup kısa sürede çalışan bir prototip çıkardığımız üretim odaklı etkinlikler.', galleryKey: 'hackathon', featured: true, sortOrder: 2 },
  { badge: '#03', title: 'Açık Kaynak', description: 'Üyelerin GitHub üzerinde birlikte geliştirdiği, herkesin katkı verebileceği projeler.', galleryKey: null, featured: false, sortOrder: 3 },
  { badge: '#04', title: 'Söyleşi & Mentorluk', description: 'Deneyimli geliştiricilerle teknik söyleşiler, kod inceleme ve birebir geri bildirim.', galleryKey: 'soylesi', featured: false, sortOrder: 4 },
];

const SOYLESI_GALLERY = [
  { mediaType: 'image', src: '/images/soylesi/soylesi-01.jpg', alt: 'BlockchainX İstanbul konferansında ESTÜ Blockchain ekibi', sortOrder: 0 },
  { mediaType: 'image', src: '/images/soylesi/soylesi-02.jpg', alt: "BlockchainX İstanbul'da kulüp üyeleri", sortOrder: 1 },
  { mediaType: 'image', src: '/images/soylesi/soylesi-03.jpg', alt: '3. Gençlik Festivali\'nde ESTÜ Blockchain standı', sortOrder: 2 },
  { mediaType: 'image', src: '/images/soylesi/soylesi-04.jpg', alt: 'Google Developer Group etkinliğinde katılımcılarla grup fotoğrafı', sortOrder: 3 },
  { mediaType: 'image', src: '/images/soylesi/soylesi-05.jpg', alt: 'Google Developer Group etkinliğinde bir sunumu dinleyen katılımcılar', sortOrder: 4 },
];

const GALLERY = [
  { mediaType: 'video', src: '/videos/hackathon-recap.mp4', posterSrc: '/videos/hackathon-recap-poster.jpg', alt: 'Hackathon etkinliğinden kısa video', sortOrder: 0 },
  { mediaType: 'image', src: '/images/hackathon/hackathon-01.jpg', alt: 'Ekip üyeleri hackathon molasında', sortOrder: 1 },
  { mediaType: 'image', src: '/images/hackathon/hackathon-02.jpg', alt: 'Avalanche Builder Hub etkinliğinde topluluk fotoğrafı', sortOrder: 2 },
  { mediaType: 'image', src: '/images/hackathon/hackathon-03.jpg', alt: 'ESTÜ Blockchain ve Avalanche Developer Academy katılımcıları', sortOrder: 3 },
  { mediaType: 'image', src: '/images/hackathon/hackathon-04.jpg', alt: 'CertChain proje fikri üzerinde çalışan takım', sortOrder: 4 },
  { mediaType: 'image', src: '/images/hackathon/hackathon-05.jpg', alt: 'Takım arkadaşlarıyla ideation oturumu', sortOrder: 5 },
  { mediaType: 'image', src: '/images/hackathon/hackathon-06.jpg', alt: 'Proje geliştirme sırasında laptop başında çalışma', sortOrder: 6 },
  { mediaType: 'image', src: '/images/hackathon/hackathon-07.jpg', alt: 'HealthChain AI proje sunumu', sortOrder: 7 },
  { mediaType: 'image', src: '/images/hackathon/hackathon-08.jpg', alt: 'Avalanche sunumunu dinleyen katılımcılar', sortOrder: 8 },
  { mediaType: 'image', src: '/images/hackathon/hackathon-09.jpg', alt: 'Monad Blitz Çanakkale hackathonunda bir katılımcı', sortOrder: 9 },
];

async function main() {
  const { rows: teamCount } = await pool.query('SELECT count(*)::int FROM team_members');
  if (teamCount[0].count === 0) {
    for (const m of TEAM) {
      await pool.query(
        'INSERT INTO team_members (name, role, sort_order) VALUES ($1, $2, $3)',
        [m.name, m.role, m.sortOrder]
      );
    }
    console.log(`Seeded ${TEAM.length} team members`);
  } else {
    console.log('team_members already has data, skipping');
  }

  const { rows: eventCount } = await pool.query('SELECT count(*)::int FROM events');
  if (eventCount[0].count === 0) {
    for (const e of EVENTS) {
      await pool.query(
        `INSERT INTO events (block_no, title, event_type, location, is_next, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [e.blockNo, e.title, e.eventType, e.location, e.isNext, e.sortOrder]
      );
    }
    console.log(`Seeded ${EVENTS.length} events`);
  } else {
    console.log('events already has data, skipping');
  }

  const { rows: communityCount } = await pool.query('SELECT count(*)::int FROM communities');
  if (communityCount[0].count === 0) {
    for (const c of COMMUNITIES) {
      await pool.query(
        'INSERT INTO communities (name, description, sort_order) VALUES ($1, $2, $3)',
        [c.name, c.description, c.sortOrder]
      );
    }
    console.log(`Seeded ${COMMUNITIES.length} communities`);
  } else {
    console.log('communities already has data, skipping');
  }

  const { rows: galleryCount } = await pool.query(
    "SELECT count(*)::int FROM gallery_items WHERE activity_key = 'hackathon'"
  );
  if (galleryCount[0].count === 0) {
    for (const g of GALLERY) {
      await pool.query(
        `INSERT INTO gallery_items (activity_key, media_type, src, poster_src, alt, sort_order)
         VALUES ('hackathon', $1, $2, $3, $4, $5)`,
        [g.mediaType, g.src, g.posterSrc || null, g.alt, g.sortOrder]
      );
    }
    console.log(`Seeded ${GALLERY.length} gallery items`);
  } else {
    console.log('gallery_items(hackathon) already has data, skipping');
  }

  const { rows: egitimCount } = await pool.query(
    "SELECT count(*)::int FROM gallery_items WHERE activity_key = 'egitim'"
  );
  if (egitimCount[0].count === 0) {
    for (const g of EGITIM_GALLERY) {
      await pool.query(
        `INSERT INTO gallery_items (activity_key, media_type, src, poster_src, alt, sort_order)
         VALUES ('egitim', $1, $2, $3, $4, $5)`,
        [g.mediaType, g.src, g.posterSrc || null, g.alt, g.sortOrder]
      );
    }
    console.log(`Seeded ${EGITIM_GALLERY.length} egitim gallery items`);
  } else {
    console.log('gallery_items(egitim) already has data, skipping');
  }

  const { rows: soylesiCount } = await pool.query(
    "SELECT count(*)::int FROM gallery_items WHERE activity_key = 'soylesi'"
  );
  if (soylesiCount[0].count === 0) {
    for (const g of SOYLESI_GALLERY) {
      await pool.query(
        `INSERT INTO gallery_items (activity_key, media_type, src, poster_src, alt, sort_order)
         VALUES ('soylesi', $1, $2, $3, $4, $5)`,
        [g.mediaType, g.src, g.posterSrc || null, g.alt, g.sortOrder]
      );
    }
    console.log(`Seeded ${SOYLESI_GALLERY.length} soylesi gallery items`);
  } else {
    console.log('gallery_items(soylesi) already has data, skipping');
  }

  const { rows: activitiesCount } = await pool.query('SELECT count(*)::int FROM activities');
  if (activitiesCount[0].count === 0) {
    for (const a of ACTIVITIES) {
      await pool.query(
        `INSERT INTO activities (badge, title, description, gallery_key, featured, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [a.badge, a.title, a.description, a.galleryKey, a.featured, a.sortOrder]
      );
    }
    console.log(`Seeded ${ACTIVITIES.length} activities`);
  } else {
    console.log('activities already has data, skipping');
  }

  await pool.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
