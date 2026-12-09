import Image from 'next/image';
import { getCommunities } from '../lib/content';

async function Communities() {
  const communities = await getCommunities();
  if (!communities.length) return null;

  return (
    <div className="communities">
      {communities.map((c) => (
        <div className="community" key={c.id}>
          <b>{c.name}</b>
          <p>{c.description || '[Açıklama]'}</p>
          <div className="community-lead">
            <div className="community-avatar">
              {c.lead_photo_url ? <Image src={c.lead_photo_url} alt={c.lead_name || c.name || ''} width={72} height={72} /> : null}
            </div>
            <span>{c.lead_name || '[Ad Soyad]'}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function About() {
  return (
    <section id="hakkimizda" className="sec sec-ground" data-scene="ground">
      <div className="wrap">
        <div className="col r">
          <p className="label">// 00 hakkımızda</p>
          <p className="statement">
            Zincirin gücü, her bloğun bir öncekine bağlı olmasında. Biz de öyle çalışırız: her etkinlik, öncekinin
            üstüne kurulur.
          </p>
          <div className="code">
            <div className="cb"><span>ESTUBlockchain.sol</span></div>
            <pre>
              <code
                dangerouslySetInnerHTML={{
                  __html:
                    '<span class="c">// her etkinlik, öncekinin üstüne kurulur</span>\n' +
                    '<span class="k">contract</span> <span class="t">ESTUBlockchain</span> {\n' +
                    '    <span class="k">function</span> <span class="f">ogren</span>()  <span class="k">public</span> { <span class="c">/* atölyeler */</span> }\n' +
                    '    <span class="k">function</span> <span class="f">uret</span>()   <span class="k">public</span> { <span class="c">/* projeler, hackathonlar */</span> }\n' +
                    '    <span class="k">function</span> <span class="f">paylas</span>() <span class="k">public</span> { <span class="c">/* açık kaynak, söyleşiler */</span> }\n' +
                    '}',
                }}
              />
            </pre>
          </div>
          <p className="stack-l">// stack</p>
          <ul className="stack" aria-label="Kullandığımız teknolojiler">
            <li>Solidity</li>
            <li>Rust</li>
            <li>TypeScript</li>
            <li>Ethereum</li>
            <li>Foundry</li>
          </ul>
        </div>
        <div className="col wide">
          <p className="stack-l">// topluluklarımız</p>
          <Communities />
        </div>
      </div>
    </section>
  );
}
