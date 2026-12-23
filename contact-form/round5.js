// Fifth round: the logo opens the page, the six photos go, the warranty is 10 years, and the three families carry the names and figures of the company's sheet.
function updatePage5(page, css, logo) {
  let s = page.replace(/\r\n/g, '\n');
  const all = (a, b, want = 1) => { const n = s.split(a).length - 1; if (n !== want) throw new Error(n + ' x ' + a.slice(0, 90)); s = s.split(a).join(b); };
  const every = (a, b) => { if (!s.includes(a)) throw new Error('missing ' + a); s = s.split(a).join(b); };
  const cut = (from, to, make) => { const i = s.indexOf(from), j = s.indexOf(to, i + from.length); if (i < 0 || j < 0) throw new Error('missing ' + from.slice(0, 70)); s = s.slice(0, i) + make(s.slice(i, j)) + s.slice(j); };

  const list = JSON.parse(s.match(/const PRODUCTS = (\{.*\});/)[1]);
  const count = (f, k) => list[f][k].reduce((n, r) => n + r[1].length, 0);
  const items = n => n > 10 ? `${n} صنفًا` : `${n} أصناف`;
  const F = {
    ppr: { name: 'منتجات البولي بروبلين', code: '2B-PPR', made: 'بولي بروبلين PPR', size: 'من 20 مم إلى 63 مم', route: 'ppr-pipes', pipes: 'ضغط PN20 وPN16' },
    white: { name: 'منتجات الصرف الأبيض', code: '2B-PVC', made: 'PVC أبيض', size: 'من 1 بوصة إلى 6 بوصة', route: 'drainage', pipes: 'سُمك من 1.8 إلى 5 مم' },
    grey: { name: 'منتجات الصرف الرمادي (أبو جوان)', code: '2B-PP', made: 'بولي بروبلين PP رمادي', size: 'من 32 مم إلى 160 مم', route: 'grey', pipes: 'سُمك من 1.8 إلى 2.7 مم، وياردة 1 متر' },
  };
  const kinds = { ppr: 'جلب وأكواع وتيه وبوش وطبات لحام، كرنك، وصلات بسن، محابس دفن', white: 'أكواع، مشتركات، جلب، بوش، بيبة، هوايات، طبات تسليك وكاب', grey: 'أكواع، مشتركات، جلب، بيبة، هوايات، سيفون S، طبة تسليك' };

  /* first screen: the logo instead of the building; inner pages keep a plain band */
  cut("--building:url('", '\n', () => '');
  all('background:var(--building) center/contain no-repeat;', '');
  all('background:linear-gradient(180deg, rgba(255,255,255,.3), rgba(255,255,255,.88)), var(--building) center/cover no-repeat;', 'background:var(--sky);');
  all('<section class="hero" id="home">\n</section>', `<section class="hero" id="home">\n  <h1><img src="${logo}" width="943" height="1100" alt="توبي بلاستيكا للصناعات البلاستيكية"></h1>\n</section>`);

  /* photos */
  cut('    <div class="about-media">', '  </div>\n</section>', () => '');
  cut('    <div class="quality-media">', '  </div>\n  <div class="container certs"', () => '');
  cut('    <div class="proof-media">', '</section>', () => '  </div>\n');
  all('مياه الشرب والصرف</p>\n      <p>امتدادًا', 'مياه الشرب والصرف</p>\n    </div>\n    <div class="about-text">\n      <p>امتدادًا');

  /* sizes at a glance */
  cut('    <div class="use-grid">\n      <div class="use-card" style="background:#fff;border:1px solid', '  </div>\n</section>', () => `    <table class="fams">
      <thead><tr><th scope="col">المنتج</th><th scope="col">الخامة</th><th scope="col">المقاسات</th><th scope="col">المواسير</th><th scope="col">الوصلات</th></tr></thead>
      <tbody>
${Object.entries(F).map(([f, x]) => `        <tr class="fam-${f}"><th scope="row">${x.name}<span dir="ltr">${x.code}</span></th><td data-label="الخامة">${x.made}</td><td data-label="المقاسات">${x.size}</td><td data-label="المواسير">${items(count(f, 'مواسير'))}</td><td data-label="الوصلات">${items(count(f, 'وصلات'))}</td></tr>`).join('\n')}
      </tbody>
    </table>\n`);

  /* home cards and family panels */
  let k = 0; const order = Object.keys(F);
  s = s.replace(/<div class="product-top"[^>]*>[\s\S]*?<\/div>/g, () => { const f = order[k++]; return `<div class="product-top fam-top fam-${f}"><b dir="ltr">${F[f].code}</b><span>${items(count(f, 'مواسير') + count(f, 'وصلات'))}</span></div>`; });
  if (k !== 3) throw new Error('cards ' + k);
  cut('<div class="products-grid">', '<div style="text-align:center;margin-top:40px;">', h => h.replace(/ <span dir="ltr"[^>]*>2B-[A-Z]+<\/span><\/h3>/g, '</h3>')); // the code is in the band above
  k = 0;
  s = s.replace(/<div class="detail-visual"[^>]*>[\s\S]*?<\/div>/g, () => { const f = order[k++ % 3], x = F[f]; return `<dl class="facts fam-${f}">
        <div><dt>الخامة</dt><dd>${x.made}</dd></div>
        <div><dt>المقاسات</dt><dd>${x.size}</dd></div>
        <div><dt>المواسير</dt><dd>${items(count(f, 'مواسير'))}<small>${x.pipes}</small></dd></div>
        <div><dt>الوصلات</dt><dd>${items(count(f, 'وصلات'))}<small>${kinds[f]}</small></dd></div>
      </dl>`; });
  if (k !== 6) throw new Error('panels ' + k);

  all('<h4>ضمان 50 سنة</h4>', '<h4>ضمان 10 سنوات</h4>');

  /* names: PPR = البولي بروبلين، PP = الصرف الرمادي (أبو جوان)، PVC = الصرف الأبيض */
  s = s.replace(/منتجات البولي(?! بروبلين)/g, 'منتجات البولي بروبلين').replace(/مواسير ووصلات البولي(?! بروبلين)/g, 'مواسير ووصلات البولي بروبلين').replace(/مواسير بولي(?! بروبلين)/g, 'مواسير بولي بروبلين');
  all('data-show="ppr" aria-pressed="false">البولي<', 'data-show="ppr" aria-pressed="false">البولي بروبلين<');
  every('بولي بروبلين (PP-R)', 'بولي بروبلين (PPR)');
  all('<option>منتجات الصرف بجوان (2B-PPH)</option>', '<option>منتجات الصرف الرمادي، أبو جوان (2B-PP)</option>');
  every('الصرف بجوان', 'الصرف الرمادي (أبو جوان)');
  every('صرف صحي بجوان من البولي بروبلين', 'صرف صحي رمادية من البولي بروبلين PP');
  every('صرف بجوان من البولي بروبلين', 'صرف رمادية من البولي بروبلين PP');
  every('2B-PPH', '2B-PP');
  all('i.includes(f[1])', 'i.includes(`(${f[1]})`)'); // 2B-PP is also the start of 2B-PPR

  all('  /* ---------- Floating WhatsApp/Call ---------- */', css + '  /* ---------- Floating WhatsApp/Call ---------- */');
  all('nav a:hover{color:#fff;}', 'nav a:hover{color:var(--ink);text-decoration:underline;text-underline-offset:8px;}');
  return s;
}
// In a browser tab on the live site: page as it is now -> round5.js -> page and zip.
async function build5(base) {
  const text = async p => { const r = await fetch(base + p); if (!r.ok) throw new Error(p + ' ' + r.status); return r.text(); };
  const [css, fields] = await Promise.all(['round5.css', 'contact-form.html'].map(text));
  const logo = await new Promise(async ok => { const r = new FileReader(); r.onload = () => ok(r.result.replace(/^data:[^;]*/, 'data:image/webp')); r.readAsDataURL(await (await fetch(base + 'logo-hero.webp')).blob()); });
  const live = await (await fetch('/', { cache: 'no-store' })).text();
  const page = updatePage5(live, css, logo);
  return { live: live.length, page, files: { 'index.html': page, 'contact-form.html': fields } };
}
