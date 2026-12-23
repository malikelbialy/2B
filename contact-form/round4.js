// Fourth round, on top of the page with the full product list: descriptions follow the company's sheet, and the company name closes the welcome message.
function updatePage4(page) {
  let s = page.replace(/\r\n/g, '\n');
  const all = (a, b, want = 1) => { const n = s.split(a).length - 1; if (n !== want) throw new Error(n + ' x ' + a); s = s.split(a).join(b); };

  all('<span>شركة 2B - للصناعات البلاستيكية</span>', '<span>شركة توبي للصناعات البلاستيكية</span>');

  // 2B-PPH
  all('صرف رمادية من البولي بروبلين PP، مع', 'صرف بجوان من البولي بروبلين، مع');
  all('صرف صحي رمادية من البولي بروبلين PP، بمقاسات', 'صرف صحي بجوان من البولي بروبلين، بمقاسات', 2);
  all('مواسير صرف صحي من البولي بروبلين PP، مناسبة', 'مواسير صرف صحي بجوان من البولي بروبلين، مناسبة');

  // 2B-PPR: the sheet has male and female threads and says nothing about brass
  all('(أكواع، جلب لحام، تي، مشترك، بسن نحاسي)', '(جلب وأكواع وتيه لحام، ووصلات بسن، ومحابس دفن)');
  all('من الوصلات بالحرارة (لحام) وبالبسن (نحاسي) تغطي', 'من وصلات اللحام والوصلات بسن تغطي');
  all('أكواع وجلب وتي لحام، وجلب ومشتركات بسن نحاسي', 'جلب وأكواع وتيه لحام، وجلب بسن ذكر وأنثى، وتيه وأكواع بسن أنثى');

  // item names, one spelling each
  all('"جلبة سن ذكر"', '"جلبة بسن ذكر"');
  all('"تيه لحام عادي"', '"تيه لحام عادية"');
  all('"بوش لحام مسلوبة"', '"بوش لحام مسلوب"');
  all('50 × 1.50\\"', '50 × 1.5\\"', 2);
  return s;
}
// In a browser tab on the live site: page as it is now -> round4.js -> page and zip.
async function build4(base) {
  const live = await (await fetch('/', { cache: 'no-store' })).text();
  const page = updatePage4(live), fields = await (await fetch(base + 'contact-form.html')).text();
  return { live: live.length, page, files: { 'index.html': page, 'contact-form.html': fields } };
}
