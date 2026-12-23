// Sixteenth round: a «عرض الكتالوج» button beside «عرض كل المنتجات بالتفصيل». It opens nothing until the company sends its catalogue.
function updatePage16(page) {
  let s = page;
  const one = (re, put, name) => { if ((s.match(new RegExp(re.source, 'g')) || []).length !== 1) throw new Error(name); s = s.replace(re, put); };
  one(/<div style="text-align:center;margin-top:40px;">(\s*)(<a class="btn btn-blue" href="#" data-route="products">عرض كل المنتجات بالتفصيل<\/a>)/, '<div class="products-more">$1$2$1<button type="button" class="btn btn-outline" id="catalogBtn">عرض الكتالوج</button>', 'button');
  one(/\.certs-open\{/, `.products-more{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin-top:40px;}
  .products-more button{background:none;font-family:inherit;cursor:pointer;}
  .products-more button:hover{border-color:var(--ink);}
  @media (max-width:560px){.products-more .btn{flex:1 1 100%;justify-content:center;}}
  .certs-open{`, 'styles');
  return s;
}
async function build16(base) {
  const text = async p => (await fetch(base + p)).text(), live = await (await fetch('/', { cache: 'no-store' })).text(), old = !live.includes('id="certsOpen"');
  const page = updatePage16(old ? (await new Function(await text('round15.js') + ';return build15')()(base)).page : live);
  return { old, page, files: { 'index.html': page, 'contact-form.html': await text('contact-form.html') } };
}
