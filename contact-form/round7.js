// Seventh round: the white family is PVC, the grey one stays PPH. Works on the page before or after round 6.
function updatePage7(page) {
  const parts = page.replace(/\r\n/g, '\n').split(/(data:[a-z]+\/[^"')\s]+)/), pics = parts.filter((_, i) => i % 2);
  let s = parts.map((x, i) => i % 2 ? `@@pic${(i - 1) / 2}@@` : x).join('');
  const swap = (re, want) => { const n = (s.match(re) || []).length; if (n !== want) throw new Error(n + ' x ' + re); s = s.replace(re, m => m.replace('PPH', 'PVC')); };
  swap(/منتجات الصرف الأبيض ?<span dir="ltr"[^>]*>PPH/g, 3);
  swap(/fam-white"><b dir="ltr">PPH/g, 1);
  swap(/PPH أبيض/g, 3);
  swap(/من الـ PPH/g, 2);
  swap(/منتجات الصرف الأبيض \(PPH\)/g, 1);
  swap(/'الصرف الأبيض', 'PPH'/g, 1);
  return s.replace(/@@pic(\d+)@@/g, (_, i) => pics[i]);
}
async function build7(base) {
  const text = async p => (await fetch(base + p)).text(), live = await (await fetch('/', { cache: 'no-store' })).text();
  const done6 = !live.includes('id="gifts"');
  const page = updatePage7(done6 ? live : new Function(await text('round6.js') + ';return updatePage6')()(live));
  return { done6, page, files: { 'index.html': page, 'contact-form.html': await text('contact-form.html') } };
}
