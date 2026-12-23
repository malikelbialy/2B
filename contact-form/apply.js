// Puts the contact form into the 2B page. Takes the page's HTML and the form parts, returns the new HTML.
// Every anchor must exist exactly once, so a changed page stops the build instead of breaking quietly.
function applyForm(page, part) {
  let s = page.replace(/\r\n/g, '\n');
  const once = (a, b) => { const n = s.split(a).length - 1; if (n !== 1) throw new Error(n + ' x ' + a.slice(0, 80)); s = s.replace(a, () => b); };

  // the right-hand column of the contact section becomes the form
  const sec = s.indexOf('<section class="section-navy" id="contact">'), from = s.indexOf('    <div>\n      <div class="eyebrow"', sec), to = s.indexOf('    <div class="contact-card">', from);
  if (sec < 0 || from < 0 || to < 0) throw new Error('contact section');
  s = s.slice(0, from) + part.html.trimEnd() + '\n' + s.slice(to);

  once('  /* ---------- Floating WhatsApp/Call ---------- */', part.css.replace(/^\n+|\n+$/g, '') + '\n\n  /* ---------- Floating WhatsApp/Call ---------- */');
  once('  .about-media .ring-decor{', '  #page-home{overflow-x:clip;}\n  .about-media .ring-decor{'); // the ring pushed the page 16px sideways on phones
  once('<b>السبت - الخميس</b><span>8:00 ص - 6:00 م</span>', '<b>السبت - الخميس</b><span dir="rtl" style="direction:rtl">8:00 ص - 6:00 م</span>'); // hours in reading order

  // quote buttons open the form, on the right product when they sit on a product page
  once('<a class="btn btn-amber" href="#" data-scroll="contact">اطلب عرض سعر</a>\n      <button', '<a class="btn btn-amber" href="#" data-scroll="contact" data-product="">اطلب عرض سعر</a>\n      <button');
  for (const [id, i] of [['page-ppr-pipes', 0], ['page-drainage', 1]]) {
    const q = 'data-scroll="contact">اطلب عرض سعر', at = s.indexOf(q, s.indexOf(`id="${id}"`)); if (at < 0) throw new Error(id);
    s = s.slice(0, at) + `data-scroll="contact" data-product="${i}">اطلب عرض سعر` + s.slice(at + q.length);
  }

  // the WhatsApp button gets the real icon
  const f = s.indexOf('<a class="fab whatsapp"'), g = s.indexOf('<svg', f), h = s.indexOf('</svg>', g) + 6;
  s = s.slice(0, g) + '<img src="data:image/svg+xml;base64,' + btoa(part.icon.replace('<svg ', '<svg fill="#fff" ')) + '" alt="">' + s.slice(h);

  const end = s.lastIndexOf('</script>');
  return s.slice(0, end) + part.js.replace(/^\n+/, '') + s.slice(end);
}
if (typeof module !== 'undefined') module.exports = applyForm;
