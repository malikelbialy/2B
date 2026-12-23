// Eighteenth round: new line under the company name, larger and bolder.
function updatePage18(page) {
  let s = page;
  const one = (re, put, name) => { if ((s.match(new RegExp(re.source, 'g')) || []).length !== 1) throw new Error(name); s = s.replace(re, put); };
  one(/<p class="tagline">لصناعة مواسير ووصلات مياه الشرب والصرف<\/p>/, '<p class="tagline">لنظام التغذية المائية وحلول الصرف الصحي</p>', 'tagline');
  one(/\.welcome-lead p\.tagline\{[^}]*\}/, '.welcome-lead p.tagline{margin-top:16px;font:800 clamp(21px,2.2vw,27px)/1.6 Tajawal,sans-serif;color:var(--navy);text-wrap:balance;}', 'style');
  return s;
}
async function build18(base) {
  const text = async p => (await fetch(base + p)).text(), live = await (await fetch('/', { cache: 'no-store' })).text(), old = !live.includes('width="1920" height="1080"');
  const page = updatePage18(old ? (await new Function(await text('round17.js') + ';return build17')()(base)).page : live);
  return { old, page, files: { 'index.html': page, 'contact-form.html': await text('contact-form.html') } };
}
