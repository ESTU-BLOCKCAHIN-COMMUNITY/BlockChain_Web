const MEMBERS = [
  { role: 'Kulüp Başkanı' },
  { role: 'Başkan Yardımcısı' },
  { role: '[Görev]' },
  { role: 'Akademik Danışman', name: '[Unvan Ad Soyad]' },
];

export default function Team() {
  return (
    <section id="ekip" className="sec sec-ground2" data-scene="ground">
      <div className="wrap">
        <div className="col">
          <p className="label">// 03 ekip</p>
          <h2 className="disp">Zinciri taşıyanlar.</h2>
          <div className="team">
            {MEMBERS.map((m, i) => (
              <div key={i}>
                <div className="ph">[Fotoğraf]</div>
                <b>{m.name || '[Ad Soyad]'}</b>
                <span>{m.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
