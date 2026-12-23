// Sixth round: codes PP.R and PPH, three clients, the gifts and two branches out, and the dealer tab renamed.
function updatePage6(page) {
  const parts = page.replace(/\r\n/g, '\n').split(/(data:[a-z]+\/[^"')\s]+)/), pics = parts.filter((_, i) => i % 2); // letters inside picture data stay as they are
  let s = parts.map((x, i) => i % 2 ? `@@pic${(i - 1) / 2}@@` : x).join('');
  const all = (a, b, want = 1) => { const n = s.split(a).length - 1; if (n !== want) throw new Error(n + ' x ' + a.slice(0, 90)); s = s.split(a).join(b); };
  const every = (re, b) => { if (!re.test(s)) throw new Error('missing ' + re); s = s.replace(re, b); };
  const cut = (from, to) => { const i = s.indexOf(from), j = s.indexOf(to, i + from.length); if (i < 0 || j < 0) throw new Error('missing ' + from.slice(0, 70)); s = s.slice(0, i) + s.slice(j); };

  /* two families now share the code PPH, so a picked item carries its family name */
  all('${base} ${z} (${code})', '${base} ${z} (${name} ${code})');
  all('i.includes(`(${f[1]})`)', 'i.includes(`(${f[0]} `)');
  all("ppr: ['منتجات البولي بروبلين', ", "ppr: ['البولي بروبلين', ");
  all('s.toLowerCase()', "s.toLowerCase().replace(/pp\\.r/g, 'ppr')");

  every(/2B-PPR|PPR/g, 'PP.R');
  every(/2B-PVC|2B-PP(?!H)|PVC/g, 'PPH');
  every(/بولي بروبلين PP رمادي/g, 'بولي بروبلين PPH');
  every(/البولي بروبلين PP(?=،)/g, 'البولي بروبلين PPH');
  every(/الصرف الرمادي(?: \(|، )أبو جوان\)?/g, 'الصرف الرمادي بجوان');

  ['شركة النيل', 'أوراسكوم', 'شركة الشعفار'].forEach(c => all(`      <div class="client-chip">${c}</div>\n`, ''));

  cut('<section class="section-alt" id="gifts">', '<section id="branches">');
  cut('  /* ---------- Company gifts ---------- */', '  /* ---------- Contact form ---------- */');

  all('.cert,.gift', '.cert');
  all('<section id="branches">', '<section class="section-alt" id="branches">');

  cut('      <div class="branch-card">\n        <span class="branch-tag">فرع 2</span>', '    </div>\n  </div>\n</section>');
  all('<span class="branch-tag">فرع 1</span>', '<span class="branch-tag">فرع القاهرة</span>');
  all('المصنع الرئيسي وفروع البيع في القاهرة', 'المصنع الرئيسي وفرع القاهرة');
  all('.branches-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;}', '.branches-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;}\n  @media (max-width:560px){.branches-grid{grid-template-columns:1fr !important;}}');

  all('<span>شركاء التوزيع</span>', '<span>انضمامك للتوزيع</span>');
  all('value="طلب شراكة توزيع"', 'value="طلب انضمام للتوزيع"');
  all('إرسال طلب الشراكة', 'إرسال طلب الانضمام');

  return s.replace(/@@pic(\d+)@@/g, (_, i) => pics[i]);
}
// In a browser tab on the live site: page as it is now -> round6.js -> page and zip.
async function build6(base) {
  const live = await (await fetch('/', { cache: 'no-store' })).text();
  const page = updatePage6(live), fields = await (await fetch(base + 'contact-form.html')).text();
  return { live: live.length, page, files: { 'index.html': page, 'contact-form.html': fields } };
}
