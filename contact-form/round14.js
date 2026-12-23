// Fourteenth round: the five pledges, the values section, the sizes table and the products intro go. «المنتجات» becomes that section's title.
function updatePage14(page) {
  const cut = (text, re, name, put = '') => { if ((text.match(new RegExp(re.source, 'g')) || []).length !== 1) throw new Error(name); return text.replace(re, put); };
  page = cut(page, /\s*<p class="vow">(?:(?!<\/p>)[\s\S])*<\/p>\s*<ol class="pledges">(?:(?!<\/ol>)[\s\S])*<\/ol>/, 'pledges');
  page = cut(page, /<section>\s*<div class="container">\s*<div class="head-block center">\s*<div class="eyebrow">قيمنا<\/div>(?:(?!<\/section>)[\s\S])*<\/section>\s*/, 'values');
  page = cut(page, /<section class="section-alt">\s*<div class="container">\s*<div class="head-block center">\s*<div class="eyebrow">المواصفات والمقاسات<\/div>(?:(?!<\/section>)[\s\S])*<\/section>\s*/, 'sizes');
  return cut(page, /<div class="eyebrow">المنتجات<\/div>\s*<h2>مواسير ووصلات لكل احتياجاتك<\/h2>\s*<p>(?:(?!<\/p>)[\s\S])*<\/p>/, 'products', '<h2>المنتجات</h2>');
}
async function build14(base) {
  const page = updatePage14(await (await fetch('/', { cache: 'no-store' })).text());
  return { page, files: { 'index.html': page, 'contact-form.html': await (await fetch(base + 'contact-form.html')).text() } };
}
