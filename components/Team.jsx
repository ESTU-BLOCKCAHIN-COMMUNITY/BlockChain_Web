import { getTeamMembers } from '../lib/content';

export default async function Team() {
  const members = await getTeamMembers();

  return (
    <section id="ekip" className="sec sec-ground2" data-scene="ground">
      <div className="wrap">
        <div className="col">
          <p className="label">// 03 ekip</p>
          <h2 className="disp">Zinciri taşıyanlar.</h2>
          <div className="team">
            {members.map((m) => (
              <div key={m.id}>
                <div className="ph">
                  {m.photo_url ? <img src={m.photo_url} alt={m.name || m.role} /> : '[Fotoğraf]'}
                </div>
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
