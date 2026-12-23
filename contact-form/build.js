// Runs in a browser tab on the live site: takes the page as it is now, applies update.js, returns the page and a zip for Netlify.
async function build2B(base) {
  const get = async p => { const r = await fetch(base + p); if (!r.ok) throw new Error(p + ' ' + r.status); return r; };
  const text = async p => (await get(p)).text();
  const photo = async p => { const b = await (await get(p)).arrayBuffer(); let s = ''; const u = new Uint8Array(b); for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return 'data:image/webp;base64,' + btoa(s); };
  const [code, wasHtml, wasJs, html, js, fields, list] = await Promise.all([text('update.js'), text('was/form.html'), text('was/form.js'), text('form.html'), text('form.js'), text('contact-form.html'), text('certs.json')]);
  const gifts = await Promise.all(JSON.parse(await text('gifts.json')).map(async g => ({ ...g, src: await photo(g.file) })));
  const certs = await Promise.all(JSON.parse(list).map(async c => ({ ...c, src: await photo(c.file) })));
  const live = await (await fetch('/', { cache: 'no-store' })).text();
  const page = new Function(code + ';return updatePage')()(live, { html: wasHtml, js: wasJs }, { html, js }, await photo('building.webp'), certs, gifts, await photo('building-side.webp'));
  return { live: live.length, page, files: { 'index.html': page, 'contact-form.html': fields } };
}
async function zipOf(files) {
  const enc = new TextEncoder(), T = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
  const rec = parts => { const b = new Uint8Array(parts.reduce((s, p) => s + p[1], 0)), v = new DataView(b.buffer); let o = 0; for (const [val, size] of parts) { size === 4 ? v.setUint32(o, val, true) : v.setUint16(o, val, true); o += size; } return b; };
  const now = new Date(), time = now.getHours() << 11 | now.getMinutes() << 5, date = (now.getFullYear() - 1980) << 9 | (now.getMonth() + 1) << 5 | now.getDate(), body = [], dir = []; let at = 0, size = 0;
  for (const [n, t] of Object.entries(files)) {
    const name = enc.encode(n), data = enc.encode(t); let crc = ~0; for (const x of data) crc = T[(crc ^ x) & 255] ^ (crc >>> 8); crc = ~crc >>> 0;
    const pack = new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
    const back = new TextDecoder().decode(await new Response(new Blob([pack]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()); if (back !== t) throw new Error('zip check ' + n);
    const common = [[20, 2], [0x0800, 2], [8, 2], [time, 2], [date, 2], [crc, 4], [pack.length, 4], [data.length, 4], [name.length, 2], [0, 2]];
    const local = rec([[0x04034b50, 4], ...common]), central = rec([[0x02014b50, 4], [20, 2], ...common, [0, 2], [0, 2], [0, 2], [0, 4], [at, 4]]);
    body.push(local, name, pack); dir.push(central, name); at += local.length + name.length + pack.length; size += central.length + name.length;
  }
  const n = Object.keys(files).length; return new Blob([...body, ...dir, rec([[0x06054b50, 4], [0, 2], [0, 2], [n, 2], [n, 2], [size, 4], [at, 4], [0, 2]])], { type: 'application/zip' });
}
