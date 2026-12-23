// Twelfth round: the whole badge row under the company name goes. Certificates and addresses stay in their own sections.
function updatePage12(page) {
  const re = /\s*<div class="badge-row">\s*(?:<div class="badge">(?:(?!<\/div>)[\s\S])*<\/div>\s*)+<\/div>/, i = page.indexOf('<p class="tagline">'), j = page.indexOf('<div class="story">', i);
  const lead = page.slice(i, j);
  if (i < 0 || j < 0 || !re.test(lead)) throw new Error('badges');
  return page.slice(0, i) + lead.replace(re, '') + page.slice(j);
}
async function build12(base) {
  const page = updatePage12(await (await fetch('/', { cache: 'no-store' })).text());
  return { page, files: { 'index.html': page, 'contact-form.html': await (await fetch(base + 'contact-form.html')).text() } };
}
