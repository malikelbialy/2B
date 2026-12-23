// Third round, on top of the page that is live since 23 Dec: the full product list, and the white and grey families the right way round.
function updatePage(page, css, js, products) {
  let s = page.replace(/\r\n/g, '\n');
  const once = (a, b) => { const n = s.split(a).length - 1; if (n !== 1) throw new Error(n + ' x ' + a.slice(0, 90)); s = s.replace(a, () => b); };
  const all = (a, b, want) => { const n = s.split(a).length - 1; if (n !== want) throw new Error(n + ' x ' + a.slice(0, 90)); s = s.split(a).join(b); };
  const between = (from, to, make) => { const i = s.indexOf(from), j = s.indexOf(to, i + from.length); if (i < 0 || j < 0) throw new Error('missing ' + from.slice(0, 60)); s = s.slice(0, i) + make(s.slice(i, j)) + s.slice(j); };
  const code = c => `<span dir="ltr" style="color:var(--blue);font-weight:800;">${c}</span>`;

  // home: sizes and cards
  all(`منتجات الصرف الأبيض ${code('2B-PPH')}`, `منتجات الصرف الأبيض ${code('2B-PVC')}`, 2);
  all(`منتجات الصرف الرمادي ${code('2B-PVC')}`, `منتجات الصرف الرمادي ${code('2B-PPH')}`, 2);
  once('<p>مقاسات من 20 مم إلى 160 مم</p>', '<p>مقاسات من 20 مم إلى 63 مم</p>');
  once('<p>مواسير ووصلات صرف صحي بيضاء</p>', '<p>مقاسات من 1 بوصة إلى 6 بوصة</p>');
  once('<p>مقاسات من 48 مم إلى 160 مم</p>', '<p>مقاسات من 32 مم إلى 160 مم</p>');
  once('مواسير بولي بضغوط 10 و16 و20 بار مع كامل الوصلات المكملة', 'مواسير بولي بضغط PN20 وPN16 مع كامل الوصلات المكملة');
  once('مقاسات من 20 مم حتى 160 مم', 'مقاسات من 20 مم حتى 63 مم');
  once('<p>مواسير ووصلات صرف صحي بيضاء من البولي بروبلين.</p>', '<p>مواسير وأكواع ومشتركات صرف بيضاء من الـ PVC، مع الجلب والهوايات وطبات التسليك.</p>\n          <div class="sizes">مقاسات من 1 بوصة حتى 6 بوصة</div>');
  between('<div class="products-grid">', '<div style="text-align:center;margin-top:40px;">', h => {
    const n = h.replace('data-scroll="contact" data-product="1">اطلب المقاسات والأسعار', 'data-route="@">التفاصيل الكاملة').replace('data-route="drainage"', 'data-route="grey"').replace('data-route="@"', 'data-route="drainage"')
      .replace('مواسير وأكواع ومشتركات صرف ألماني 110-114، مطابقة للمواصفات القياسية الألمانية.', 'مواسير وأكواع ومشتركات صرف رمادية من البولي بروبلين PP، مع الجلب والهوايات والسيفونات.').replace('مقاسات من 48 مم حتى 160 مم', 'مقاسات من 32 مم حتى 160 مم');
    if ((n.match(/data-route="(drainage|grey)"/g) || []).length !== 2 || n.includes('ألماني')) throw new Error('cards'); return n;
  });

  // products page
  once('<option>منتجات الصرف الأبيض (2B-PPH)</option><option>منتجات الصرف الرمادي (2B-PVC)</option>', '<option>منتجات الصرف الأبيض (2B-PVC)</option><option>منتجات الصرف الرمادي (2B-PPH)</option>');
  once('<a href="#cat-drainage">منتجات الصرف الرمادي</a>', '<a href="#cat-drainage">منتجات الصرف الرمادي</a>\n      <a href="#cat-all">كل الأصناف والمقاسات</a>');
  once('متوفرة بثلاث درجات ضغط رئيسية (10، 16، 20 بار) بالإضافة إلى مواسير معزولة للتوصيلات الخارجية.', 'متوفرة بضغط PN20 من 20 مم إلى 63 مم، وضغط PN16 بمقاس 32 مم.');
  once('مواسير بولي بضغوط متعددة مع كامل الوصلات المكملة', 'مواسير بولي مع كامل الوصلات المكملة');
  let white = '', grey = '';
  between('<div class="detail-intro" id="cat-pph">', '<div class="cta-banner">', h => {
    const cut = h.indexOf('<div class="detail-intro" id="cat-drainage">'); if (cut < 0) throw new Error('intros');
    const seen = x => x.slice(x.indexOf('<div class="detail-visual"')).match(/<div class="detail-visual"[^>]*>([\s\S]*?)<\/div>/)[1].trim();
    white = seen(h.slice(0, cut)); grey = seen(h.slice(cut)); if (!white.startsWith('<img') || !grey.startsWith('<svg')) throw new Error('visuals');
    const intro = (id, name, tag, title, text, points, route, visual) => `<div class="detail-intro" id="${id}">
      <div>
        <div class="eyebrow">${name} <span dir="ltr">${tag}</span></div>
        <h2 style="color:var(--navy);font-size:26px;margin-bottom:16px;">${title}</h2>
        <p>${text}</p>
        <ul style="color:var(--muted);font-size:14px;margin-top:14px;padding-right:18px;list-style:disc;">
${points.map(p => `          <li>${p}</li>`).join('\n')}
        </ul>
        <a class="btn btn-blue" style="margin-top:24px;" href="#" data-route="${route}">التفاصيل الكاملة والمقاسات</a>
      </div>
      <div class="detail-visual" style="background:var(--sky);padding:14px;">
        ${visual}
      </div>
    </div>\n\n    `;
    return intro('cat-pph', 'منتجات الصرف الأبيض', '2B-PVC', 'مواسير صرف بيضاء مطابقة للمواصفات الألمانية', 'مواسير وأكواع ومشتركات صرف صحي من الـ PVC مصنّعة طبقًا للمواصفات القياسية الألمانية، بمقاسات من 1 بوصة حتى 6 بوصة.', ['أكواع 45 و87.5 و90 درجة، وأكواع بباب', 'مشتركات عادية ومسلوبة وواي وصليبة', 'جلب وبوش وبيبة وهوايات وطبات تسليك'], 'drainage', white)
      + intro('cat-drainage', 'منتجات الصرف الرمادي', '2B-PPH', 'مواسير ووصلات الصرف الرمادي', 'مواسير وأكواع ومشتركات صرف صحي رمادية من البولي بروبلين PP، بمقاسات من 32 مم حتى 160 مم.', ['أكواع عادية ومفتوحة، وبباب للتسليك', 'مشتركات عادية ومسلوبة وواي وصليبة وشجرة', 'جلب إصلاح وهوايات وبيبة وسيفون S'], 'grey', grey)
      + `<div class="cat" id="cat-all" style="margin-bottom:70px;">
      <h2 class="cat-h">كل الأصناف والمقاسات</h2>
      <p class="cat-note">213 صنفًا. اضغط على المقاسات التي تحتاجها لتضيفها إلى طلب عرض السعر.</p>
      <div class="cat-tools"><input type="search" placeholder="ابحث باسم الصنف أو المقاس، مثل: كوع 110" aria-label="ابحث في الأصناف">
        <div class="cat-fams" role="group" aria-label="نوع المنتج"><button type="button" data-show="" aria-pressed="true">الكل</button><button type="button" data-show="ppr" aria-pressed="false">البولي</button><button type="button" data-show="white" aria-pressed="false">الصرف الأبيض</button><button type="button" data-show="grey" aria-pressed="false">الصرف الرمادي</button></div></div>
      <div class="cat-list"></div>
    </div>\n\n    `;
  });

  // detail pages: the old size tables give way to the new list
  const list = fam => `<div class="cat" data-fam="${fam}" style="margin-bottom:60px;">
      <h2 class="cat-h">الأصناف والمقاسات</h2>
      <p class="cat-note">اضغط على المقاسات التي تحتاجها لتضيفها إلى طلب عرض السعر.</p>
      <div class="cat-tools"><input type="search" placeholder="ابحث باسم الصنف أو المقاس" aria-label="ابحث في الأصناف"></div>
      <div class="cat-list"></div>
    </div>\n\n    `;
  const swap = (h, fam) => { const i = h.indexOf('<div class="spec-block">'), u = h.match(/<div class="use-grid">[\s\S]*?<\/div>\s*<\/div>/), c = h.indexOf('<div class="cta-banner"'); if (i < 0 || !u || c < 0) throw new Error('tables ' + fam); return h.slice(0, i) + list(fam) + u[0].replace('<div class="use-grid">', '<div class="use-grid" style="margin-bottom:0;">') + '\n\n    ' + h.slice(c); };
  between('id="page-ppr-pipes"', '<div class="page" id="page-drainage"', h => {
    const n = swap(h, 'ppr').replace('مواسير بولي بروبلين بضغوط ومقاسات متعددة', 'مواسير بولي بروبلين بمقاسات من 20 مم حتى 63 مم').replace('تتوفر بثلاث درجات ضغط رئيسية لتناسب مختلف احتياجات المشروع، بالإضافة إلى نوع معزول حراريًا للتركيبات الخارجية.', 'تتوفر بضغط PN20 وPN16.');
    if (/معزول|ثلاث درجات/.test(n)) throw new Error('ppr text'); return n;
  });
  const p0 = s.indexOf('<div class="page" id="page-drainage"'), p1 = s.indexOf('<footer', p0); const old = s.slice(p0, p1); if (p0 < 0 || p1 < 0) throw new Error('drainage page');
  const tail = old.slice(old.lastIndexOf('</section>')); let body = swap(old.slice(0, old.lastIndexOf('</section>')), 'white');
  const sub = (h, pairs) => { pairs.forEach(([a, b]) => { if (!h.includes(a)) throw new Error('page text ' + a.slice(0, 50)); h = h.split(a).join(b); }); return h; };
  const vis = (h, v) => h.replace(/(<div class="detail-visual"[^>]*>)[\s\S]*?(<\/div>)/, (_, a, z) => `${a}\n        ${v}\n      ${z}`);
  const w = vis(sub(body, [['منتجات الصرف الرمادي', 'منتجات الصرف الأبيض'], ['data-product="2"', 'data-product="1"'], ['بمقاسات من 48 مم حتى 160 مم', 'بمقاسات من 1 بوصة حتى 6 بوصة'], ['مقاسات من 48 حتى 160 مم', 'مقاسات من 1 حتى 6 بوصة']]), white);
  const g = vis(sub(body, [['id="page-drainage"', 'id="page-grey"'], ['2B-PVC', '2B-PPH'], ['data-fam="white"', 'data-fam="grey"'], ['مواسير وأكواع ومشتركات صرف صحي مصنّعة طبقًا للمواصفات القياسية الألمانية، بمقاسات من 48 مم حتى 160 مم.', 'مواسير وأكواع ومشتركات صرف صحي رمادية من البولي بروبلين PP، بمقاسات من 32 مم حتى 160 مم.'], ['تصريف آمن ومطابق للمواصفات القياسية', 'صرف داخلي ورأسي بكامل وصلاته'], ['مواسير صرف صحي مصنّعة طبقًا للمواصفات القياسية الألمانية، مناسبة', 'مواسير صرف صحي من البولي بروبلين PP، مناسبة'], ['مقاسات من 48 حتى 160 مم', 'مقاسات من 32 حتى 160 مم']]).replace(/\s*<div class="badge">(?:(?!<\/div>)[\s\S])*مطابقة للمواصفات الألمانية<\/div>/, ''), grey);
  if (/ألماني/.test(g)) throw new Error('grey german');
  const end = s.slice(p0, p1).slice(old.lastIndexOf('</section>'));
  s = s.slice(0, p0) + w + tail + g + tail + s.slice(p1);

  once("const routes = ['home','products','ppr-pipes','drainage'];", "const routes = ['home','products','ppr-pipes','drainage','grey'];");
  once('  /* ---------- Welcome message ---------- */', css + '  /* ---------- Welcome message ---------- */');
  s = s.slice(0, s.indexOf('<footer')) + '<div class="pick" id="pick" role="status" hidden><span></span><button type="button" class="go">اطلب السعر</button><button type="button" class="off">إلغاء</button></div>\n\n' + s.slice(s.indexOf('<footer'));
  s = s.split('الصرف الرمادي').join('الصرف بجوان'); // the client's name for this family
  const last = s.lastIndexOf('</script>');
  return s.slice(0, last) + js.replace('__PRODUCTS__', () => products) + s.slice(last);
}
