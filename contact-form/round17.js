// Seventeenth round: the company's stand picture becomes the first screen, edge to edge under the header, in place of the large logo.
function updatePage17(page, picture) {
  let s = page;
  const one = (re, put, name) => { if ((s.match(new RegExp(re.source, 'g')) || []).length !== 1) throw new Error(name); s = s.replace(re, put); };
  one(/(<section class="hero" id="home">\s*<h1>)<img src="data:[^"]*"[^>]*>/, (_, open) => `${open}<img src="${picture}" width="1920" height="1080" fetchpriority="high" alt="توبي بلاستيكا للصناعات البلاستيكية: مواسير وقطع وصلات مياه الشرب والصرف الصحي">`, 'picture');
  one(/\.hero\{aspect-ratio:auto;padding:56px 24px 40px;justify-content:center;background:#fff;\}/, '.hero{aspect-ratio:auto;padding:0;background:#dfe5ea;}', 'box');
  one(/\.hero h1\{max-width:none;line-height:0;\}/, '.hero h1{width:100%;max-width:none;line-height:0;}', 'title');
  // fills the first screen; on short windows at most a tenth goes from the ceiling and from the floor, never the products
  one(/\.hero h1 img\{width:auto;height:auto;max-width:min\(100%,70vw\);max-height:clamp\([^;]*;\}/, '.hero h1 img{display:block;width:100%;height:auto;max-height:max(calc(100svh - 78px),46vw);object-fit:cover;}', 'size');
  return s;
}
async function build17(base) {
  const get = p => fetch(base + p), live = await (await fetch('/', { cache: 'no-store' })).text(), old = !live.includes('id="catalogBtn"');
  const picture = await new Promise(async ok => { const r = new FileReader(); r.onload = () => ok(r.result.replace(/^data:[^;]*/, 'data:image/webp')); r.readAsDataURL(await (await get('stand-hero.webp')).blob()); });
  const page = updatePage17(old ? (await new Function(await (await get('round16.js')).text() + ';return build16')()(base)).page : live, picture);
  return { old, page, files: { 'index.html': page, 'contact-form.html': await (await get('contact-form.html')).text() } };
}
