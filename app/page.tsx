const consultationHref = "tel:+17753227555";

const cases = [
  ["Nevada Supreme Court", "Gojack, Aetna, Adkins, Norwest, Sengel, Redl"],
  ["Ninth Circuit", "In re Fulkrod, 973 F.2d 801 (1992)"],
  ["Federal bankruptcy courts", "Sierra Steel, Dow Corning, In re Price"],
];

const faqs = [
  ["Why is having a will important in Nevada?", "A will records who should receive your property and who should carry out your wishes. Without one, Nevada law makes those decisions for you."],
  ["How long can a simple probate take?", "A straightforward estate may move through probate in Northern Nevada in six or seven months. Disputes and complex assets can extend that timeline."],
  ["Can estate planning be handled remotely?", "Most planning can be completed by phone, Zoom and email. The firm has three in-house notaries to help the signing process go smoothly."],
  ["Is a living trust always the right answer?", "Not always. The right plan depends on your property, family and goals. Clear advice matters more than a one-size-fits-all document."],
];

export default function Home() {
  return (
    <main>
      <nav aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="White Law Chartered home">
          <img src="/images/f8ee7a_2d5e641f3385490b82b2fc2ccd88c8db-mv2-d72b151ce6.png" alt="White Law Chartered logo" />
          <span>WHITE LAW <i>CHARTERED</i></span>
        </a>
        <div className="navlinks">
          <a href="#services">Services</a><a href="#record">Our record</a><a href="#team">Our team</a><a href="#faq">FAQ</a>
        </div>
        <a className="button small" href={consultationHref}>Schedule a consultation</a>
      </nav>

      <header id="top" className="hero">
        <div className="heroCopy">
          <p className="eyebrow">Wills &amp; probate · Reno, Nevada</p>
          <h1>Plan clearly.<br /><em>Carry on confidently.</em></h1>
          <p className="lede">For more than 50 years, White Law Chartered has helped Reno families protect what they have built and navigate what comes next.</p>
          <a className="button" href={consultationHref}>Schedule a consultation <span>↗</span></a>
          <p className="note">Focused exclusively on wills and probate matters.</p>
        </div>
        <div className="heroVisual">
          <img src="/images/f8ee7a_157985b9a52a46f29d8b73e5eaf0c93ef000-7148e6d496.jpg" alt="White Law Chartered in downtown Reno" />
          <div className="seal"><strong>50+</strong><span>years serving<br />Reno families</span></div>
        </div>
      </header>

      <div className="proofBar" aria-label="Firm highlights">
        <span><b>Since the late 1970s</b> in Reno</span>
        <span><b>Published cases</b> in state &amp; federal courts</span>
        <span><b>3 in-house notaries</b> for smoother signings</span>
      </div>

      <section id="services" className="intro split">
        <div className="imageFrame warm">
          <img src="/images/f8ee7a_2ed6f5a4259a4365a34ba2c1d3304a6a-mv2-e7369f8321.jpg" alt="Estate planning and probate guidance" />
          <p className="caption">Practical counsel, built around your family.</p>
        </div>
        <div className="sectionCopy">
          <p className="eyebrow">A steady hand at a sensitive time</p>
          <h2>Wills and probate, without the fog.</h2>
          <p>Legal planning should leave you with fewer questions, not more. We explain the tradeoffs in plain language and shape a practical path around your circumstances.</p>
          <div className="services">
            <article><span>01</span><div><h3>Wills</h3><p>Put your wishes in writing with a plan made for Nevada.</p></div></article>
            <article><span>02</span><div><h3>Probate</h3><p>Move an estate forward with experienced, measured guidance.</p></div></article>
            <article><span>03</span><div><h3>Estate planning</h3><p>Understand trusts, assets and the decisions ahead.</p></div></article>
          </div>
          <a className="textLink" href={consultationHref}>Schedule a consultation →</a>
        </div>
      </section>

      <section className="result">
        <div className="resultCopy">
          <p className="eyebrow light">A real probate result</p>
          <p className="bigNumber"><sup>$</sup>800,000</p>
          <h2>estate probated with total fees under <em>$3,000.</em></h2>
          <p>When heirs cooperate and the estate is straightforward, efficiency is possible. In this matter, total probate costs and attorney fees came to less than $3,000.</p>
          <small>Every estate is different. Past results do not guarantee future outcomes.</small>
        </div>
        <img src="/images/11062b_c334e3faa3324a19a81a354fbfeb5b9e-mv2-7c216e1062.jpg" alt="Legal consultation and estate documents" />
      </section>

      <section id="record" className="record split">
        <div className="sectionCopy">
          <p className="eyebrow">A record you can read</p>
          <h2>Experience tested in serious courts.</h2>
          <p>Few cases are ever published. White Law Chartered lists its published matters openly, including both wins and losses, because an honest record matters.</p>
          <div className="caseList">
            {cases.map(([court, matter]) => <article key={court}><h3>{court}</h3><p>{matter}</p></article>)}
          </div>
          <a className="textLink" href={consultationHref}>Schedule a consultation →</a>
        </div>
        <div className="imageFrame court">
          <img src="/images/11062b_d6419b63aa564644b495cc0581fb754e-mv2-49c4fadd8d.jpg" alt="Judge's gavel representing White Law Chartered's published cases" />
          <div className="courtCard"><strong>15+</strong><span>published matters listed across state and federal courts</span></div>
        </div>
      </section>

      <section id="team" className="team">
        <div className="teamIntro">
          <p className="eyebrow light">People, not a process</p>
          <h2>Decades of judgment.<br /><em>A small-firm welcome.</em></h2>
          <p>From your first call through signing, you work with a close-knit Reno team committed to careful, responsive service.</p>
          <a className="button cream" href={consultationHref}>Schedule a consultation <span>↗</span></a>
        </div>
        <article className="person">
          <img src="/images/img_5367_edited-f9649b6901.jpg" alt="John A. White, Jr. in the White Law Chartered office" />
          <h3>John A. White, Jr.</h3><p>Founder · Attorney</p>
        </article>
        <article className="person offset">
          <img src="/images/img_5431-8a774c33e8.jpg" alt="Vonda Fischer in the White Law Chartered office" />
          <h3>Vonda Fischer</h3><p>Building Manager · Paralegal</p>
        </article>
      </section>

      <section className="process split">
        <div className="imageFrame paper">
          <img src="/images/11062b_3ed23a496271479f952fc5627ade149c-mv2-cc1d13f50a.jpg" alt="Signing estate planning documents" />
          <div className="paperNote">Phone, Zoom &amp; email available<br /><b>3 in-house notaries</b></div>
        </div>
        <div className="sectionCopy">
          <p className="eyebrow">Prepared, not pressured</p>
          <h2>A more comfortable way to get it done.</h2>
          <p>Gather information before your meeting, review drafts at home, and ask every question you have. Most planning can happen electronically; only signing generally needs to happen in person.</p>
          <ol><li><b>Talk through your goals</b><span>By phone, video or in the office.</span></li><li><b>Review a clear draft</b><span>Request changes before you sign.</span></li><li><b>Sign with confidence</b><span>Supported by experienced staff and notaries.</span></li></ol>
          <a className="textLink" href={consultationHref}>Schedule a consultation →</a>
        </div>
      </section>

      <section id="faq" className="faq">
        <div className="faqArt">
          <p className="eyebrow light">Straight answers</p><h2>Questions worth asking.</h2>
          <div className="monogram">W</div>
        </div>
        <div className="questions">
          {faqs.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}
          <a className="textLink" href={consultationHref}>Schedule a consultation →</a>
        </div>
      </section>

      <section className="finalCta">
        <div><p className="eyebrow light">Your plan can start today</p><h2>Make the next step<br /><em>a clear one.</em></h2></div>
        <a className="button cream" href={consultationHref}>Schedule a consultation <span>↗</span></a>
      </section>

      <footer>
        <div className="footerBrand">WHITE LAW <i>CHARTERED</i><small>Wills &amp; probate in Reno, Nevada</small></div>
        <address>335 W 1st Street<br />Reno, NV 89503</address>
        <div><a href="tel:+17753227555">(775) 322-7555</a><br /><a href="mailto:office@whitelawchartered.com">office@whitelawchartered.com</a></div>
        <p>© {new Date().getFullYear()} White Law Chartered<br />Attorney advertising.</p>
      </footer>

      <style>{`
        :root{--ink:#152823;--green:#1d3b33;--sage:#b8c4ad;--cream:#f3efe5;--rust:#a64c2f;--line:#d5d5c8}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--cream);color:var(--ink);font-family:Arial,sans-serif}a{color:inherit;text-decoration:none}img{display:block;width:100%;height:100%;object-fit:cover}nav{height:86px;padding:0 4.5vw;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);background:var(--cream);position:relative;z-index:5}.brand{display:flex;align-items:center;gap:11px;font:bold 15px Georgia,serif;letter-spacing:.08em}.brand img{width:38px;height:38px;object-fit:contain}.brand i,.footerBrand i{display:block;font-size:9px;letter-spacing:.35em;font-style:normal}.navlinks{display:flex;gap:2.1vw;font-size:12px;text-transform:uppercase;letter-spacing:.12em}.navlinks a:hover,.textLink:hover{text-decoration:underline}.button{display:inline-flex;align-items:center;justify-content:space-between;gap:28px;background:var(--rust);color:white;padding:17px 22px;font-weight:bold;font-size:12px;text-transform:uppercase;letter-spacing:.1em;border:1px solid var(--rust)}.button:hover{background:#853a25}.button.small{padding:12px 16px;font-size:10px}.hero{min-height:690px;display:grid;grid-template-columns:53% 47%;padding:6vw 0 5vw 7vw;overflow:hidden}.heroCopy{padding:3vw 5vw 0 0;position:relative;z-index:1}.eyebrow{text-transform:uppercase;letter-spacing:.2em;font-weight:bold;font-size:11px;color:#58675f;margin:0 0 23px}.eyebrow.light{color:#b9c7ba}.hero h1,.sectionCopy h2,.team h2,.faq h2,.finalCta h2,.result h2{font:normal clamp(54px,6.3vw,98px)/.92 Georgia,serif;letter-spacing:-.045em;margin:0 0 28px}.hero h1 em,.team h2 em,.finalCta h2 em,.result h2 em{color:var(--rust);font-weight:normal}.lede{font:20px/1.55 Georgia,serif;max-width:590px;margin:0 0 35px}.note{font-size:11px;letter-spacing:.08em;margin:18px 0;color:#67736e}.heroVisual{position:relative;min-height:570px}.heroVisual img{filter:saturate(.65);}.seal{position:absolute;left:-72px;bottom:45px;width:165px;height:165px;border-radius:50%;background:var(--sage);display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;border:8px solid var(--cream)}.seal strong{font:48px Georgia,serif}.seal span{font-size:10px;text-transform:uppercase;letter-spacing:.12em;line-height:1.5}.proofBar{background:var(--ink);color:white;display:grid;grid-template-columns:repeat(3,1fr);padding:25px 7vw;gap:20px;font-size:12px;text-transform:uppercase;letter-spacing:.1em}.proofBar span{border-right:1px solid #52635d}.proofBar span:last-child{border:0}.proofBar b{color:#d7aa91}.split{display:grid;grid-template-columns:1fr 1fr;gap:8vw;padding:10vw 7vw;align-items:center}.imageFrame{height:620px;position:relative;padding:30px 0 0 30px}.imageFrame:before{content:"";position:absolute;inset:0 30px 30px 0;background:var(--sage)}.imageFrame img{position:relative;filter:saturate(.6) contrast(1.05)}.caption{position:absolute;bottom:48px;right:-25px;background:var(--cream);padding:18px 22px;font:italic 16px Georgia,serif}.sectionCopy h2{font-size:clamp(42px,5vw,72px)}.sectionCopy>p:not(.eyebrow){font:18px/1.7 Georgia,serif;color:#4f5b56;max-width:600px}.services{margin:35px 0}.services article{display:flex;gap:25px;border-top:1px solid var(--line);padding:20px 0}.services article:last-child{border-bottom:1px solid var(--line)}.services span{font:12px Georgia,serif;color:var(--rust)}.services h3,.services p{margin:0}.services h3{font:24px Georgia,serif}.services p{margin-top:5px;color:#64706a;font-size:13px}.textLink{display:inline-block;color:var(--rust);font-weight:bold;font-size:11px;text-transform:uppercase;letter-spacing:.13em;margin-top:15px}.result{background:var(--green);color:white;display:grid;grid-template-columns:55% 45%;min-height:660px}.resultCopy{padding:8vw 5vw 7vw 8vw}.result img{filter:grayscale(1) contrast(1.1)}.bigNumber{font:clamp(70px,10vw,145px)/.8 Georgia,serif;margin:0;color:#e1d6c3;letter-spacing:-.06em}.bigNumber sup{font-size:.35em;vertical-align:top}.result h2{font-size:clamp(34px,4vw,58px);line-height:1.05;max-width:700px}.resultCopy>p:not(.eyebrow,.bigNumber){font:17px/1.65 Georgia,serif;color:#c4cdc8;max-width:600px}.result small{display:block;color:#84938d;margin-top:30px}.record{background:#e6e8df}.court:before{background:var(--rust)}.courtCard{position:absolute;bottom:0;left:-35px;width:245px;background:var(--ink);color:white;padding:28px}.courtCard strong{display:block;font:50px Georgia,serif;color:#d7aa91}.courtCard span{font-size:11px;line-height:1.5;text-transform:uppercase;letter-spacing:.1em}.caseList{margin-top:30px}.caseList article{border-top:1px solid #bdc3b9;padding:17px 0}.caseList h3,.caseList p{margin:0}.caseList h3{font:19px Georgia,serif}.caseList p{font-size:12px;color:#637069;margin-top:6px}.team{background:var(--ink);color:white;padding:9vw 7vw;display:grid;grid-template-columns:1.25fr .8fr .8fr;gap:3vw;align-items:start}.teamIntro{padding-right:3vw}.team h2{font-size:clamp(43px,5vw,72px)}.teamIntro>p:not(.eyebrow){font:17px/1.6 Georgia,serif;color:#b9c4bf;margin-bottom:30px}.button.cream{background:#e8dfcc;color:var(--ink);border-color:#e8dfcc}.person img{height:390px;filter:saturate(.55)}.person h3{font:23px Georgia,serif;margin:18px 0 5px}.person p{margin:0;color:#aab5b0;font-size:11px;text-transform:uppercase;letter-spacing:.13em}.person.offset{margin-top:90px}.paper:before{background:#d6c6ad}.paperNote{position:absolute;right:-25px;bottom:35px;background:var(--rust);color:white;padding:22px 28px;font:13px/1.6 Georgia,serif}.sectionCopy ol{list-style:none;padding:0;margin:30px 0;counter-reset:steps}.sectionCopy li{counter-increment:steps;display:grid;grid-template-columns:35px 1fr;border-top:1px solid var(--line);padding:18px 0}.sectionCopy li:before{content:"0" counter(steps);font:11px Georgia,serif;color:var(--rust);grid-row:span 2}.sectionCopy li b{font:18px Georgia,serif}.sectionCopy li span{font-size:12px;color:#68736e;margin-top:4px}.faq{display:grid;grid-template-columns:38% 62%;background:#ded9ca}.faqArt{background:var(--rust);color:white;padding:8vw 6vw;min-height:620px;overflow:hidden;position:relative}.faq h2{font-size:clamp(44px,5vw,70px)}.monogram{position:absolute;font:430px/.8 Georgia,serif;color:rgba(255,255,255,.08);right:-25px;bottom:-30px}.questions{padding:7vw}.questions details{border-top:1px solid #bdb9aa;padding:24px 0}.questions details:nth-last-of-type(1){border-bottom:1px solid #bdb9aa}.questions summary{cursor:pointer;list-style:none;font:21px Georgia,serif;display:flex;justify-content:space-between}.questions summary::-webkit-details-marker{display:none}.questions summary span{color:var(--rust)}.questions details[open] summary span{transform:rotate(45deg)}.questions details p{color:#59645f;font-size:14px;line-height:1.6;max-width:680px}.finalCta{background:var(--green);color:white;padding:7vw;display:flex;align-items:end;justify-content:space-between}.finalCta h2{font-size:clamp(50px,6vw,82px);margin:0}.finalCta .button{margin-bottom:10px}footer{background:#10211d;color:#c1cbc6;padding:55px 7vw;display:grid;grid-template-columns:1.5fr 1fr 1.4fr 1fr;gap:35px;align-items:start;font-size:12px;line-height:1.7;border-top:1px solid #40524b}footer address{font-style:normal}footer a:hover{color:white}.footerBrand{font:bold 18px Georgia,serif;letter-spacing:.08em;color:white}.footerBrand small{display:block;font:10px Arial,sans-serif;color:#83918b;margin-top:15px;text-transform:uppercase;letter-spacing:.12em}footer p{margin:0}
        @media(max-width:900px){nav{height:72px;padding:0 20px}.navlinks{display:none}.button.small{display:none}.hero{grid-template-columns:1fr;padding:65px 20px 0}.heroCopy{padding:0 0 45px}.hero h1{font-size:58px}.heroVisual{min-height:430px}.seal{left:auto;right:10px;bottom:-45px;width:135px;height:135px}.proofBar{grid-template-columns:1fr;padding:55px 20px 25px}.proofBar span{border-right:0;border-bottom:1px solid #52635d;padding-bottom:15px}.split{grid-template-columns:1fr;padding:90px 20px;gap:70px}.imageFrame{height:480px}.result{grid-template-columns:1fr}.resultCopy{padding:90px 20px}.result img{height:430px}.record .sectionCopy{order:2}.record .imageFrame{order:1}.team{grid-template-columns:1fr 1fr;padding:90px 20px}.teamIntro{grid-column:1/-1}.person.offset{margin-top:45px}.faq{grid-template-columns:1fr}.faqArt{min-height:360px;padding:70px 20px}.questions{padding:70px 20px}.finalCta{padding:80px 20px;display:block}.finalCta .button{margin-top:35px}footer{grid-template-columns:1fr 1fr;padding:50px 20px}}
        @media(max-width:560px){.brand span{font-size:12px}.hero h1{font-size:48px}.heroVisual{min-height:340px}.sectionCopy h2{font-size:43px}.imageFrame{height:390px;padding:18px 0 0 18px}.imageFrame:before{inset:0 18px 18px 0}.caption{right:0}.result img{height:320px}.team{grid-template-columns:1fr}.teamIntro{grid-column:auto}.person.offset{margin-top:15px}.person img{height:440px}.courtCard{left:0}.paperNote{right:0}.questions summary{font-size:18px;gap:20px}.finalCta h2{font-size:49px}footer{grid-template-columns:1fr}}
      `}</style>
    </main>
  );
}
