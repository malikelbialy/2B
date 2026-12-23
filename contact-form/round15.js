// Fifteenth round: new closing line in «من نحن», and the ISO certificates move inside a «الشهادات» button in the quality section.
function updatePage15(page) {
  let s = page;
  const one = (re, put, name) => { if ((s.match(new RegExp(re.source, 'g')) || []).length !== 1) throw new Error(name); s = s.replace(re, put); };
  one(/<p class="welcome-end">[^<]*<span>[^<]*<\/span><\/p>/, '<p class="welcome-end">في 2B.. الجودة أمانة، والالتزام بمعايير الجودة الألمانية.<span>توبي</span></p>', 'closing line');
  one(/<h4>شهادات ايزو 9001 و14001 و45001<\/h4>/, '<h4><button type="button" class="btn btn-blue certs-open" id="certsOpen" aria-haspopup="dialog">الشهادات</button></h4>', 'button');
  one(/<div class="container certs" id="certificates">\s*<h3>شهادات الاعتماد<\/h3>/, '<dialog class="certs" id="certsBox" aria-labelledby="certsTitle">\n    <div class="certs-head"><h3 id="certsTitle">الشهادات</h3><button type="button" class="certs-close">إغلاق</button></div>', 'box');
  one(/<\/div>(\s*<dialog class="cert-view")/, '</dialog>$1', 'box end');
  one(/\.certs\{margin-top:70px;\}\s*\.certs h3\{[^}]*\}/, `.certs-open{min-height:46px;padding:0 26px;margin-bottom:10px;border:0;cursor:pointer;font-family:inherit;}
  .certs{width:min(1180px,96vw);max-width:none;max-height:calc(100dvh - 32px);margin:auto;padding:0 28px 28px;border:0;border-radius:var(--radius);background:#fff;color:var(--ink);overflow:auto;}
  .certs::backdrop{background:rgba(7,20,35,.82);}
  .certs-head{position:sticky;top:0;z-index:1;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:20px 0 16px;background:#fff;}
  .certs h3{font-size:24px;color:var(--navy);}
  .certs .cert b{font-size:19px;white-space:nowrap;}
  .certs-close{min-height:46px;padding:0 20px;border:1.5px solid #cfdce6;border-radius:10px;background:#fff;color:var(--ink);font:600 15px 'IBM Plex Sans Arabic',sans-serif;cursor:pointer;}
  .certs-close:hover{border-color:var(--ink);}
  .certs-close:focus-visible{outline:3px solid var(--ink);outline-offset:3px;}
  @media (max-width:560px){.certs{padding:0 14px 16px;}}`, 'styles');
  one(/(certView\.addEventListener\('click', e => \{[^\n]*certView\.close\(\); \}\);)/, `$1
  const certsBox = document.getElementById('certsBox');
  document.getElementById('certsOpen').addEventListener('click', () => certsBox.showModal());
  certsBox.addEventListener('click', e => { if(e.target === certsBox || e.target.closest('.certs-close')) certsBox.close(); });`, 'script');
  return s;
}
async function build15(base) {
  const text = async p => (await fetch(base + p)).text(), live = await (await fetch('/', { cache: 'no-store' })).text(), old = live.includes('class="pledges"');
  const page = updatePage15(old ? new Function(await text('round14.js') + ';return updatePage14')()(live) : live);
  return { old, page, files: { 'index.html': page, 'contact-form.html': await text('contact-form.html') } };
}
