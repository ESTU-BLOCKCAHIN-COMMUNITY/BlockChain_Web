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
            <div className="cb"><span>ESTUBlockChain.sol</span></div>
            <pre>
              <code
                dangerouslySetInnerHTML={{
                  __html:
                    '<span class="c">// her etkinlik, öncekinin üstüne kurulur</span>\n' +
                    '<span class="k">contract</span> <span class="t">ESTUBlockChain</span> {\n' +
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
      </div>
    </section>
  );
}
