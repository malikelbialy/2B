// Tenth round: the Sohag factory badge goes; the address stays in the branches and contact sections.
function updatePage10(page) {
  const re = /\s*<div class="badge"><svg(?:(?!<\/svg>)[\s\S])*<\/svg> مصنع سوهاج الجديدة<\/div>/g;
  if ((page.match(re) || []).length !== 1) throw new Error('badge');
  return page.replace(re, '');
}
async function build10(base) {
  const text = async p => (await fetch(base + p)).text(), live = await (await fetch('/', { cache: 'no-store' })).text(), merged = live.includes('id="aboutTitle"');
  const page = updatePage10(merged ? live : new Function(await text('round9.js') + ';return updatePage9')()(live));
  return { merged, page, files: { 'index.html': page, 'contact-form.html': await text('contact-form.html') } };
}
