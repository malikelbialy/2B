// Thirteenth round: the ISO certificates, their viewer and the ISO line go from the whole page.
function updatePage13(page) {
  let s = page;
  const cut = (from, to) => { const i = s.indexOf(from), j = s.indexOf(to, i + from.length); if (i < 0 || j < 0 || s.indexOf(from, i + 1) >= 0) throw new Error('cut ' + from.slice(0, 60)); s = s.slice(0, i) + s.slice(j); };
  const one = (re, b) => { const n = (s.match(new RegExp(re.source, 'g')) || []).length; if (n !== 1) throw new Error(n + ' x ' + re.source.slice(0, 60)); s = s.replace(re, b); };
  cut('  <div class="container certs" id="certificates">', '</section>');
  cut('  /* ---------- Certificates ---------- */', '  /* ---------- Product list ---------- */');
  const js = s.search(/\n {2}\/\* -+ Certificates and gifts open full size -+ \*\//), end = "certView.close(); });\n", stop = s.indexOf(end, js);
  if (js < 0 || stop < 0) throw new Error('viewer');
  s = s.slice(0, js) + s.slice(stop + end.length - 1);
  one(/<li>\s*<div class="num">1<\/div>\s*<div><h4>شهادات ايزو[^<]*<\/h4><p>[^<]*<\/p><\/div>\s*<\/li>\s*/, '');
  one(/<div class="num">2<\/div>(?=\s*<div><h4>ضمان 10)/, '<div class="num">1</div>');
  one(/<div class="num">3<\/div>(?=\s*<div><h4>استشارات)/, '<div class="num">2</div>');
  one(/\.quality-list\{display:grid;grid-template-columns:repeat\(3,1fr\)/, '.quality-list{display:grid;grid-template-columns:repeat(2,1fr)');
  if (/certView|class="cert|\bISO\b|[اأ]يزو/.test(s.replace(/data:[a-z]+\/[^"')\s]+/g, ''))) throw new Error('left over');
  return s;
}
async function build13(base) {
  const text = async p => (await fetch(base + p)).text();
  let s = (await (await fetch('/', { cache: 'no-store' })).text()).replace(/\r\n/g, '\n');
  const old = s.includes('<div class="badge-row">\n        <div class="badge"><svg') || /class="tagline">[^<]*<\/p>\s*<div class="badge-row">/.test(s);
  if (old) s = new Function(await text('round12.js') + ';return updatePage12')()(s);
  const page = updatePage13(s);
  return { old, page, files: { 'index.html': page, 'contact-form.html': await text('contact-form.html') } };
}
