// Eighth round: "من نحن" comes first, then the welcome message. Backgrounds swap with them so the bands still alternate.
function updatePage8(page) {
  const s = page.replace(/\r\n/g, '\n'), W = '<section class="section-alt" id="welcome"', A = '<section id="about">', V = '<section class="section-alt">';
  const w = s.indexOf(W), a = s.indexOf(A), v = s.indexOf(V, a);
  if (w < 0 || a < w || v < a) throw new Error('order');
  return s.slice(0, w) + s.slice(a, v).replace(A, '<section class="section-alt" id="about">') + s.slice(w, a).replace(W, '<section id="welcome"') + s.slice(v);
}
async function build8(base) {
  const page = updatePage8(await (await fetch('/', { cache: 'no-store' })).text());
  return { page, files: { 'index.html': page, 'contact-form.html': await (await fetch(base + 'contact-form.html')).text() } };
}
