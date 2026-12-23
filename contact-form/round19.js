// Nineteenth round: reworded line under the company name.
function updatePage19(page) {
  const old = '<p class="tagline">لنظام التغذية المائية وحلول الصرف الصحي</p>';
  if (page.split(old).length !== 2) throw new Error('tagline');
  return page.replace(old, '<p class="tagline">أنظمة تغذية المياه وحلول الصرف الصحي</p>');
}
async function build19(base) {
  const text = async p => (await fetch(base + p)).text(), live = await (await fetch('/', { cache: 'no-store' })).text(), old = !live.includes('لنظام التغذية المائية وحلول الصرف الصحي');
  const page = updatePage19(old ? (await new Function(await text('round18.js') + ';return build18')()(base)).page : live);
  return { old, page, files: { 'index.html': page, 'contact-form.html': await text('contact-form.html') } };
}
