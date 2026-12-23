
  /* ---------- Product list: every size from the company's own sheet ---------- */
  const FAMS = { ppr: ['منتجات البولي', '2B-PPR'], white: ['الصرف الأبيض', '2B-PVC'], grey: ['الصرف الرمادي', '2B-PPH'] };
  const PRODUCTS = __PRODUCTS__;
  const picked = new Map(), pickBar = document.getElementById('pick');
  const plain = s => s.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[*x]/g, '×').replace(/ملي|مل|mm/g, 'مم').replace(/تيه|تي(?= |$)/g, 'تي').replace(/\s*×\s*/g, '×').trim();
  const fits = (words, text) => words.every(w => /^[\d.]+$/.test(w) ? new RegExp(`(^|[^\\d.])${w.replace('.', '\\.')}(?![\\d.])`).test(text) : text.includes(w));
  function drawCat(box){
    const only = box.dataset.fam, fam = only || box.dataset.show || '', words = plain(box.querySelector('input')?.value || '').split(/\s+/).filter(Boolean);
    let html = '';
    Object.entries(FAMS).forEach(([f, [name, code]]) => {
      if(fam && fam !== f) return;
      const parts = ['مواسير', 'وصلات'].map(kind => {
        const rows = PRODUCTS[f][kind].map(([base, sizes]) => [base, sizes.filter(z => fits(words, plain(`${name} ${code} ${kind} ${base} ${z}`)))]).filter(r => r[1].length);
        return rows.length ? `<h4>${kind}</h4>` + rows.map(([base, sizes]) => `<div class="cat-row"><b>${base}</b><div>${sizes.map(z => { const full = `${base} ${z} (${code})`; return `<button type="button" data-item='${full}' aria-pressed="${picked.has(full)}" aria-label='${base} ${z}'><bdi${/^[\d× /."]+$/.test(z) ? ' dir="ltr"' : ''}>${z}</bdi></button>`; }).join('')}</div></div>`).join('') : '';
      }).join('');
      if(parts) html += (only ? '' : `<h3>${name} <span dir="ltr">${code}</span></h3>`) + parts;
    });
    box.querySelector('.cat-list').innerHTML = html || '<p class="cat-none">لا يوجد صنف بهذا الاسم أو المقاس. جرّب كلمة واحدة مثل «كوع»، أو مقاسًا مثل 110.</p>';
  }
  const cats = document.querySelectorAll('.cat');
  function drawPick(){
    document.querySelectorAll('[data-item]').forEach(b => b.setAttribute('aria-pressed', picked.has(b.dataset.item)));
    pickBar.hidden = !picked.size;
    pickBar.querySelector('span').textContent = picked.size === 1 ? 'صنف واحد' : picked.size === 2 ? 'صنفان' : `${picked.size} ${picked.size < 11 ? 'أصناف' : 'صنفًا'}`;
  }
  cats.forEach(box => {
    drawCat(box);
    box.addEventListener('input', () => drawCat(box));
    box.addEventListener('click', e => {
      const f = e.target.closest('[data-show]'), b = e.target.closest('[data-item]');
      if(f && f !== box){ box.dataset.show = f.dataset.show; box.querySelectorAll('.cat-fams button').forEach(x => x.setAttribute('aria-pressed', x === f)); drawCat(box); }
      if(b){ picked.has(b.dataset.item) ? picked.delete(b.dataset.item) : picked.set(b.dataset.item, b.closest('.cat')); drawPick(); }
    });
  });
  pickBar.querySelector('.off').addEventListener('click', () => { picked.clear(); drawPick(); });
  pickBar.querySelector('.go').addEventListener('click', () => {
    const items = [...picked.keys()], codes = Object.values(FAMS).map(f => items.some(i => i.includes(f[1])));
    if(!askEl('askDone').hidden){ askEl('askDone').hidden = true; askForm.hidden = false; }
    askForm.querySelector('.topics input[data-topic=quote]').checked = true; drawAsk();
    askEl('aProduct').selectedIndex = codes.filter(Boolean).length > 1 ? 3 : codes.indexOf(true);
    askEl('aText').value = items.map(i => `${i}، الكمية: `).join('\n'); askEl('aText').rows = Math.min(12, Math.max(4, items.length + 1));
    picked.clear(); drawPick(); showPage('home'); nav.classList.remove('open');
    setTimeout(() => document.getElementById('contact').scrollIntoView(), 60);
  });
