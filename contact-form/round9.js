// Ninth round: "من نحن" and the welcome message become one section under one heading. Works whichever of the two comes first.
function updatePage9(page) {
  let s = page.replace(/\r\n/g, '\n');
  const block = id => { const m = s.match(new RegExp(`<section[^>]* id="${id}"[^>]*>|<section id="${id}"[^>]*>`)); if (!m) throw new Error('missing ' + id); const end = s.indexOf('</section>', m.index) + 10; return { at: m.index, end, html: s.slice(m.index, end) }; };
  const one = (h, re) => { const m = h.match(re); if (!m) throw new Error('missing ' + re); return m[1]; };
  const about = block('about'), welcome = block('welcome');
  const story = [...about.html.matchAll(/^ *(<p>[\s\S]*?<\/p>)/gm)].map(m => m[1]);
  if (story.length !== 3) throw new Error('story ' + story.length);
  const badges = one(about.html, /(<div class="badge-row">[\s\S]*?<\/div>\s*<\/div>)/), pledges = one(welcome.html, /(<ol class="pledges">[\s\S]*?<\/ol>)/);
  if ((pledges.match(/<li>/g) || []).length !== 5 || (badges.match(/class="badge"/g) || []).length !== 3) throw new Error('lists');
  const merged = `<section class="section-alt" id="about" aria-labelledby="aboutTitle">
  <div class="container">
    <div class="welcome-grid">
      <div class="welcome-lead">
        <div class="eyebrow">من نحن</div>
        <h2 id="aboutTitle">2B توبي <span>للصناعات البلاستيكية</span></h2>
        <p class="tagline">لصناعة مواسير ووصلات مياه الشرب والصرف</p>
        ${badges}
      </div>
      <div class="story">
        ${story.join('\n        ')}
        <p class="vow">${one(welcome.html, /<p>(في شركة 2B نؤمن[\s\S]*?)<\/p>/)}</p>
        ${pledges}
      </div>
    </div>
    ${one(welcome.html, /(<p class="welcome-end">[\s\S]*?<\/p>)/)}
  </div>
</section>`;
  const [a, b] = [about, welcome].sort((x, y) => x.at - y.at);
  s = s.slice(0, a.at) + merged + s.slice(b.end);
  const v = s.indexOf('<section class="section-alt">', a.at); // the values band turns white, next to this one
  if (!s.slice(v, v + 300).includes('قيمنا')) throw new Error('values');
  s = s.slice(0, v) + '<section>' + s.slice(v + '<section class="section-alt">'.length);
  const css = '  /* ---------- Floating WhatsApp/Call ---------- */';
  if (s.split(css).length !== 2) throw new Error('css');
  return s.replace(css, () => `  .welcome-lead p.tagline{margin-top:14px;font-weight:700;line-height:1.8;}
  .story > p{margin-bottom:20px;font-size:17px;line-height:2;color:#3d5563;}
  .story > p.vow{margin:44px 0 36px;padding-top:36px;border-top:3px solid var(--amber);font-size:20px;font-weight:600;color:var(--navy);}

${css}`);
}
async function build9(base) {
  const page = updatePage9(await (await fetch('/', { cache: 'no-store' })).text());
  return { page, files: { 'index.html': page, 'contact-form.html': await (await fetch(base + 'contact-form.html')).text() } };
}
