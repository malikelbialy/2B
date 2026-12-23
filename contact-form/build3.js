// In a browser tab on the live site: page as it is now -> round3.js -> page and zip.
async function build3(base) {
  const text = async p => { const r = await fetch(base + p); if (!r.ok) throw new Error(p + ' ' + r.status); return r.text(); };
  const [code, css, js, products, fields] = await Promise.all(['round3.js', 'catalog.css', 'catalog.js', 'products.json', 'contact-form.html'].map(text));
  const live = await (await fetch('/', { cache: 'no-store' })).text();
  const page = new Function(code + ';return updatePage')()(live, css, js, products.trim());
  return { live: live.length, page, files: { 'index.html': page, 'contact-form.html': fields } };
}
