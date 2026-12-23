// Eleventh round: the Sohag address goes from the branches and contact sections too, which leaves the Cairo branch.
function updatePage11(page) {
  let s = page;
  const all = (re, b) => { const n = (s.match(re) || []).length; if (n !== 1) throw new Error(n + ' x ' + re); s = s.replace(re, b); };
  all(/\s*<div class="branch-card main">(?:(?!<\/div>)[\s\S])*سوهاج الجديدة(?:(?!<\/div>)[\s\S])*<\/div>/g, '');
  all(/المصنع الرئيسي وفرع القاهرة/g, 'فرع القاهرة');
  all(/<span class="branch-tag">فرع القاهرة<\/span>\s*/g, '');
  all(/<div class="branches-grid">/g, '<div class="branches-grid" style="grid-template-columns:minmax(0,560px);">');
  all(/\s*<div class="contact-row">\s*<div class="ic">(?:(?!<\/div>)[\s\S])*<\/div>\s*<div><b>سوهاج الجديدة<\/b>(?:(?!<\/div>)[\s\S])*<\/div>\s*<\/div>/g, '');
  if (s.replace(/data:[a-z]+\/[^"')\s]+/g, '').includes('سوهاج')) throw new Error('still there');
  return s;
}
async function build11(base) {
  const text = async p => (await fetch(base + p)).text();
  let s = await (await fetch('/', { cache: 'no-store' })).text();
  if (!s.includes('id="aboutTitle"')) throw new Error('older page');
  if (s.includes('</svg> مصنع سوهاج الجديدة')) s = new Function(await text('round10.js') + ';return updatePage10')()(s);
  const page = updatePage11(s);
  return { page, files: { 'index.html': page, 'contact-form.html': await text('contact-form.html') } };
}
