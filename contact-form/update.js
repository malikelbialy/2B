// Second round of edits on the live 2B page: Netlify form, three product families, a sharper building photo.
// `was` holds the form parts that are live now, `now` holds the new ones. Every anchor must exist exactly once.
function updatePage(page, was, now, photo, certs, gifts, welcome) {
  let s = page.replace(/\r\n/g, '\n');
  const once = (a, b) => { const n = s.split(a).length - 1; if (n !== 1) throw new Error(n + ' x ' + a.slice(0, 90)); s = s.replace(a, () => b); };
  const between = (from, to, make) => { const i = s.indexOf(from), j = s.indexOf(to, i + from.length); if (i < 0 || j < 0) throw new Error('missing ' + from.slice(0, 60)); s = s.slice(0, i) + make(s.slice(i, j)) + s.slice(j); };
  const photoOf = (html, n = 0) => html.match(/<img src="(data:image[^"]+)"/g)[n].slice(10, -1);

  once(was.html.trimEnd(), now.html.trimEnd());
  once(was.js.replace(/^\n+/, ''), now.js.replace(/^\n+/, ''));

  // the building photo is stored once and used by the first screen and the inner page headers
  const urls = s.match(/url\('data:image\/\w+;base64,[A-Za-z0-9+/=]+'\)/g); if (urls.length !== 2) throw new Error('photos ' + urls.length);
  urls.forEach(u => { s = s.replace(u, () => 'var(--building)'); });
  once('aspect-ratio:1264/728', 'aspect-ratio:1312/811;margin-top:78px'); // starts under the fixed header, so the whole building shows
  const css = s.indexOf(':root{'); if (css < 0) throw new Error(':root'); s = s.slice(0, css + 6) + `--building:url('${photo}');` + s.slice(css + 6);

  once('.page-hero h1{font-size:', '.page-hero h1{color:var(--ink);font-size:'); // the white title could not be read over the light photo

  // the client's three families, in the client's own names
  const code = c => `<span dir="ltr" style="color:var(--blue);font-weight:800;">${c}</span>`;
  const grey = h => `<svg viewBox="0 0 220 160" role="img" aria-label="رسم لكوع ومشترك صرف رمادي" style="display:block;width:100%;height:${h}px;"><g fill="none" stroke="#8d969e" stroke-width="30"><path d="M62 152V88q0-34 34-34h34"/><path d="M168 152V34M168 92h40"/></g><g fill="none" stroke="#b4bcc3" stroke-width="7"><path d="M54 152V88q0-42 42-42h34"/><path d="M160 152V34M182 84h26"/></g><g fill="#737c84"><rect x="42" y="112" width="40" height="20" rx="3"/><rect x="112" y="34" width="18" height="40" rx="3"/><rect x="148" y="26" width="40" height="20" rx="3"/><rect x="148" y="126" width="40" height="20" rx="3"/><rect x="196" y="72" width="18" height="40" rx="3"/></g></svg>`;

  between('<h2>نظرة سريعة على مقاسات منتجاتنا</h2>', '<section id="products">', h => {
    const card = (visual, name, tag, sizes) => `      <div class="use-card" style="background:#fff;border:1px solid #e2ecf5;text-align:center;padding:20px;">
        ${visual}
        <h4 style="font-size:16px;margin:10px 0 6px;">${name} ${code(tag)}</h4>
        <p>${sizes}</p>
      </div>\n`;
    const img = (n, alt) => `<img src="${photoOf(h, n)}" alt="${alt}" style="width:100%;height:160px;object-fit:contain;">`;
    return `<h2>نظرة سريعة على مقاسات منتجاتنا</h2>
    </div>
    <div class="use-grid">
${card(img(0, 'مواسير ووصلات بولي خضراء'), 'منتجات البولي', '2B-PPR', 'مقاسات من 20 مم إلى 160 مم')}${card(img(1, 'مواسير ووصلات صرف بيضاء'), 'منتجات الصرف الأبيض', '2B-PPH', 'مواسير ووصلات صرف صحي بيضاء')}${card(grey(160), 'منتجات الصرف الرمادي', '2B-PVC', 'مقاسات من 48 مم إلى 160 مم')}    </div>
  </div>
</section>

`;
  });

  between('<div class="products-grid">', '<div style="text-align:center;margin-top:40px;">', h => {
    const arrow = h.match(/التفاصيل الكاملة (<svg[\s\S]*?<\/svg>)/)[1];
    const card = (visual, name, tag, text, sizes, link) => `      <div class="product-card">
        <div class="product-top" style="background:var(--sky);padding:14px;">
          ${visual}
        </div>
        <div class="product-body">
          <h3>${name} ${code(tag)}</h3>
          <p>${text}</p>
${sizes ? `          <div class="sizes">${sizes}</div>\n` : ''}          <a class="product-link" href="#" ${link} ${arrow}</a>
        </div>
      </div>\n`;
    const img = (n, alt) => `<img src="${photoOf(h, n)}" alt="${alt}" style="width:100%;height:180px;object-fit:contain;">`;
    return `<div class="products-grid">
${card(img(0, 'مواسير ووصلات بولي خضراء'), 'منتجات البولي', '2B-PPR', 'مواسير بولي بضغوط 10 و16 و20 بار مع كامل الوصلات المكملة (أكواع، جلب لحام، تي، مشترك، بسن نحاسي)، مناسبة لشبكات مياه الشرب الساخنة والباردة.', 'مقاسات من 20 مم حتى 160 مم', 'data-route="ppr-pipes">التفاصيل الكاملة')}${card(img(1, 'مواسير ووصلات صرف بيضاء'), 'منتجات الصرف الأبيض', '2B-PPH', 'مواسير ووصلات صرف صحي بيضاء من البولي بروبلين.', '', 'data-scroll="contact" data-product="1">اطلب المقاسات والأسعار')}${card(grey(180), 'منتجات الصرف الرمادي', '2B-PVC', 'مواسير وأكواع ومشتركات صرف ألماني 110-114، مطابقة للمواصفات القياسية الألمانية.', 'مقاسات من 48 مم حتى 160 مم', 'data-route="drainage">التفاصيل الكاملة')}    </div>
    `;
  });

  // accreditation certificates, under the quality section
  const q = s.indexOf('id="quality"'), end = s.indexOf('</section>', q); if (q < 0 || end < 0) throw new Error('quality');
  s = s.slice(0, end) + `  <div class="container certs" id="certificates">
    <h3>شهادات الاعتماد</h3>
    <div class="cert-list">
${certs.map(c => `      <button type="button" class="cert">
        <img src="${c.src}" alt="شهادة ${c.code} باسم توبي بلاستيكا للصناعات البلاستيكية" loading="lazy">
        <span><b dir="ltr">${c.code}</b>${c.title}<small>رقم الشهادة ${c.number}</small><small>سارية حتى ${c.until}</small><u>عرض الشهادة</u></span>
      </button>`).join('\n')}
    </div>
  </div>
  <dialog class="cert-view" id="certView" aria-label="عرض الصورة"><img alt=""><button type="button" class="btn btn-amber">إغلاق</button></dialog>
` + s.slice(end);
  once('  /* ---------- Contact form ---------- */', `  /* ---------- Certificates ---------- */
  .certs{margin-top:70px;}
  .certs h3{font-size:24px;color:var(--navy);margin-bottom:22px;}
  .cert-list{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;}
  @media (max-width:1100px){.cert-list{grid-template-columns:1fr;}}
  .cert{display:flex;align-items:center;gap:18px;padding:16px;border:1px solid #dbe5ee;border-radius:var(--radius);background:#fff;color:var(--ink);font:500 16px/1.6 'IBM Plex Sans Arabic',sans-serif;text-align:right;cursor:zoom-in;}
  .cert:hover{border-color:var(--amber);}
  .cert:focus-visible,.cert-view .btn:focus-visible{outline:3px solid var(--ink);outline-offset:3px;}
  .cert img{flex:none;width:128px;height:auto;border:1px solid #e6edf3;}
  .cert span{display:grid;gap:4px;justify-items:start;}
  .cert b{font-size:22px;color:var(--navy);}
  .cert small{color:var(--muted);font-size:14px;}
  .cert u{margin-top:8px;font-weight:700;font-size:14.5px;text-underline-offset:5px;}
  .cert-view{margin:auto;max-width:96vw;padding:14px;border:0;border-radius:12px;background:#fff;}
  .cert-view::backdrop{background:rgba(7,20,35,.82);}
  .cert-view img{display:block;width:auto;max-width:min(calc(96vw - 28px),900px);height:auto;max-height:calc(100dvh - 130px);margin:0 auto;}
  .cert-view .btn{display:flex;margin:14px auto 0;min-height:48px;justify-content:center;border:0;cursor:pointer;font-family:inherit;}
  @media (max-width:420px){.cert{gap:14px;padding:12px;}.cert img{width:112px;}}

  /* ---------- Welcome message ---------- */
  .welcome-grid{display:grid;grid-template-columns:5fr 7fr;gap:72px;align-items:start;}
  .welcome-lead{position:sticky;top:120px;}
  .welcome-lead h2{font-size:clamp(28px,3.6vw,44px);line-height:1.35;color:var(--navy);}
  .welcome-lead h2 span{display:block;}
  .welcome-lead p{margin-top:20px;font-size:18px;line-height:2;}
  .pledges{list-style:none;margin:0;padding:0;}
  .pledges li{display:grid;grid-template-columns:84px 1fr;gap:8px 16px;align-items:baseline;padding:28px 0;border-top:1px solid #c9dbe9;}
  .pledges li:first-child{border-top:0;padding-top:0;}
  .pledges b{font:800 20px/1.6 'Tajawal',sans-serif;color:#8f5400;}
  .pledges h3{font-size:22px;line-height:1.6;color:var(--navy);}
  .pledges p{grid-column:2;font-size:16.5px;line-height:1.95;color:#3d5563;}
  .welcome-end{margin-top:44px;padding-top:36px;border-top:3px solid var(--amber);font:800 clamp(22px,2.8vw,34px)/1.6 'Tajawal',sans-serif;color:var(--navy);text-wrap:balance;}
  .welcome-end span{display:block;margin-top:10px;font:500 16px/1.7 'IBM Plex Sans Arabic',sans-serif;color:#3d5563;}
  @media (max-width:960px){.welcome-grid{grid-template-columns:1fr;gap:40px;}.welcome-lead{position:static;}}
  @media (max-width:560px){.welcome-lead p{font-size:17px;}.pledges li{grid-template-columns:1fr;gap:4px;padding:24px 0;}.pledges p{grid-column:auto;margin-top:4px;}}

  /* ---------- Company gifts ---------- */
  .gifts{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;}
  .gift{position:relative;padding:0;border:0;border-radius:var(--radius);overflow:hidden;background:#e8e8e6;aspect-ratio:4/3;cursor:zoom-in;}
  .gift img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
  .gift:first-child{grid-area:span 2/span 2;aspect-ratio:auto;}
  .gift.wide{grid-column:span 2;aspect-ratio:2/1;}
  .gift:focus-visible{outline:3px solid var(--ink);outline-offset:3px;}
  @media (max-width:700px){.gifts{grid-template-columns:1fr 1fr;gap:12px;}.gift:first-child{grid-area:auto/span 2;aspect-ratio:4/3;}}

  /* ---------- Contact form ---------- */`);
  const last = s.lastIndexOf('</script>');
  s = s.slice(0, last) + `
  /* ---------- Certificates and gifts open full size ---------- */
  const certView = document.getElementById('certView');
  document.querySelectorAll('.cert,.gift').forEach(c => c.addEventListener('click', () => {
    const from = c.querySelector('img'), to = certView.querySelector('img'); to.src = from.src; to.alt = from.alt; certView.showModal();
  }));
  certView.addEventListener('click', e => { if(e.target === certView || e.target.closest('.btn')) certView.close(); });
` + s.slice(last);

  // the client's welcome message, right after the first screen
  once('<section id="about">', welcome.trimEnd() + '\n\n<section id="about">');

  // company gifts, before the branches
  once('<section id="branches">', `<section class="section-alt" id="gifts">
  <div class="container">
    <div class="head-block center">
      <h2>هدايا الشركة</h2>
      <p>شنط وساعات وكابات وتيشيرتات بشعار توبي.</p>
    </div>
    <div class="gifts">
${gifts.map(g => `      <button type="button" class="gift${g.wide ? ' wide' : ''}"><img src="${g.src}" alt="${g.alt}" loading="lazy"></button>`).join('\n')}
    </div>
  </div>
</section>

<section id="branches">`);

  // the full list of ISO standards wherever only 9001 was named
  once('</svg> ايزو 9001</div>', '</svg> ايزو 9001 و14001 و45001</div>');
  between('id="quality"', 'id="certificates"', h => { const n = h.replace(/شهادة ايزو 9001/, 'شهادات ايزو 9001 و14001 و45001').replace('نظام إدارة جودة معتمد على مستوى كل مراحل التصنيع.', 'أنظمة معتمدة لإدارة الجودة والبيئة والسلامة المهنية.'); if (n === h) throw new Error('iso item'); return n; });

  // products page
  once('<a href="#cat-ppr-pipes" class="active">مواسير ووصلات البولي</a>\n      <a href="#cat-drainage">مواسير وصرف ألماني 110-114</a>', '<a href="#cat-ppr-pipes" class="active">منتجات البولي</a>\n      <a href="#cat-pph">منتجات الصرف الأبيض</a>\n      <a href="#cat-drainage">منتجات الصرف الرمادي</a>');
  once('<div class="eyebrow">مواسير ووصلات البولي (PP-R)</div>', `<div class="eyebrow">منتجات البولي <span dir="ltr">2B-PPR</span></div>`);
  between('    <div class="detail-intro" id="cat-drainage">', '    <div class="cta-banner">', h => {
    const white = `<img src="${photoOf(h)}" alt="مواسير ووصلات صرف بيضاء" style="width:100%;height:260px;object-fit:contain;">`;
    const old = '<div class="eyebrow">مواسير وصلات صرف ألماني 110-114</div>'; if (!h.includes(old)) throw new Error('drainage eyebrow');
    return `    <div class="detail-intro" id="cat-pph">
      <div>
        <div class="eyebrow">منتجات الصرف الأبيض <span dir="ltr">2B-PPH</span></div>
        <h2 style="color:var(--navy);font-size:26px;margin-bottom:16px;">مواسير ووصلات الصرف الأبيض</h2>
        <p>مواسير ووصلات صرف صحي بيضاء من البولي بروبلين. اكتب المقاسات والكميات المطلوبة، ويتواصل معك قسم المبيعات بالمتاح والسعر.</p>
        <a class="btn btn-blue" style="margin-top:24px;" href="#" data-scroll="contact" data-product="1">اطلب المقاسات والأسعار</a>
      </div>
      <div class="detail-visual" style="background:var(--sky);padding:14px;">
        ${white}
      </div>
    </div>

` + h.replace(old, '<div class="eyebrow">منتجات الصرف الرمادي <span dir="ltr">2B-PVC</span></div>').replace(/<img src="data:image[^>]+>/, () => grey(260));
  });

  // inner pages
  once('<h1>مواسير ووصلات البولي (PP-R)</h1>', '<h1>منتجات البولي <span dir="ltr">2B-PPR</span></h1>');
  once('<h1>مواسير وصلات صرف ألماني 110-114</h1>', '<h1>منتجات الصرف الرمادي <span dir="ltr">2B-PVC</span></h1>');
  once('المنتجات</a> / مواسير وصلات صرف ألماني 110-114</div>', 'المنتجات</a> / منتجات الصرف الرمادي</div>');
  between('id="page-drainage"', '<div class="spec-block">', h => h.replace(/<div class="detail-visual">\s*<svg[\s\S]*?<\/svg>/, () => `<div class="detail-visual" style="background:var(--sky);padding:14px;">\n        ${grey(260)}`));
  s = s.replace(/data-scroll="contact" data-product="1">اطلب عرض سعر/, 'data-scroll="contact" data-product="2">اطلب عرض سعر'); // the grey family is third in the form now
  return s;
}
if (typeof module !== 'undefined') module.exports = updatePage;
