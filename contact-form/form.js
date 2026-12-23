
  /* ---------- Contact form ----------
     الطلبات تصل إلى هذا البريد عن طريق FormSubmit، بعد تأكيده مرة واحدة من البريد نفسه. */
  const ASK_EMAIL = '2b.plasticindustries1@gmail.com';
  const ASK = {
    quote:     { send: 'إرسال طلب عرض السعر', text: 'المقاسات والكميات', hint: 'مثال: 200 متر ماسورة 25 مم ضغط 20 بار، و40 كوع 25', msg: 'اكتب المقاسات والكميات لنحسب السعر.', done: 'سيتواصل معك قسم المبيعات بعرض السعر' },
    job:       { send: 'إرسال طلب التوظيف', text: 'نبذة عن خبرتك', hint: 'أماكن عملك السابقة، وموعد استعدادك للبدء', msg: 'اكتب نبذة قصيرة عن خبرتك.', file: 'السيرة الذاتية', types: '.pdf,.doc,.docx,.jpg,.jpeg,.png', done: 'سنراجع طلبك، وإذا ناسبك أحد الشواغر نتواصل معك' },
    dealer:    { send: 'إرسال طلب الشراكة', text: 'نشاطك الحالي', hint: 'مثال: تجارة أدوات صحية، ولدينا مخزن في المنيا', msg: 'اكتب نشاطك الحالي لنرشح لك المنتجات المناسبة.', done: 'ستتواصل معك إدارة المبيعات' },
    complaint: { send: 'إرسال الشكوى', text: 'تفاصيل المشكلة', hint: 'ما الذي حدث، وما مقاس المنتج', msg: 'اكتب تفاصيل المشكلة لنتمكن من حلها.', file: 'صورة المشكلة', types: 'image/*,.pdf', done: 'ستراجع خدمة العملاء الشكوى وتتواصل معك' }
  };
  const askForm = document.getElementById('askForm'), askEl = id => document.getElementById(id);
  const askTopic = () => askForm.querySelector('.topics input:checked');

  function drawAsk(){
    const key = askTopic().dataset.topic, t = ASK[key];
    askForm.querySelectorAll('[data-for]').forEach(p => {
      const on = p.dataset.for.split(' ').includes(key); p.hidden = !on;
      p.querySelectorAll('input,select').forEach(i => { i.disabled = !on; });
    });
    askEl('aTextLabel').textContent = t.text; askEl('aText').placeholder = t.hint; askEl('aText').dataset.msg = t.msg;
    if(t.file){ askEl('aFileLabel').innerHTML = `${t.file} <small>اختياري، حتى 10 ميجابايت</small>`; askEl('aFile').accept = t.types; askEl('aFile').value = ''; }
    askEl('askSend').textContent = t.send; askEl('askNote').textContent = '';
    askForm.querySelectorAll('.bad').forEach(b => b.remove()); askForm.querySelectorAll('[aria-invalid]').forEach(i => i.removeAttribute('aria-invalid'));
  }
  const askDigits = v => v.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d+]/g, '');
  function askCheck(i){
    const v = i.value.trim(); let bad = '';
    if(i.type === 'file') bad = i.files[0] && i.files[0].size > 10 * 1024 * 1024 ? 'حجم الملف أكبر من 10 ميجابايت. اختر ملفًا أصغر.' : '';
    else if(i.required && !v) bad = i.dataset.msg;
    else if(i.type === 'tel' && !/^(\+?\d{10,14})$/.test(askDigits(v))) bad = i.dataset.msg;
    else if(i.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) bad = i.dataset.msg;
    let note = i.parentElement.querySelector('.bad');
    if(!bad){ if(note) note.remove(); i.removeAttribute('aria-invalid'); i.removeAttribute('aria-describedby'); return true; }
    if(!note){ note = document.createElement('span'); note.className = 'bad'; note.id = i.id + 'Bad'; i.after(note); }
    note.textContent = bad; i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', note.id); return false;
  }
  const askFields = () => [...askForm.querySelectorAll('.f input,.f select,.f textarea')].filter(i => !i.disabled);
  const askWords = () => askFields().filter(i => i.type !== 'file' && i.value.trim()).map(i => `${i.name === 'email' ? 'البريد الإلكتروني' : i.name}: ${i.value.trim()}`);

  function askFinish(){
    const name = askEl('aName').value.trim().split(/\s+/)[0], t = ASK[askTopic().dataset.topic];
    askEl('askDoneTitle').textContent = `شكرًا ${name}، وصلنا طلبك`;
    askEl('askDoneText').textContent = `${t.done} على ${askEl('aPhone').value.trim()} خلال ساعات العمل، من السبت إلى الخميس من 8 صباحًا إلى 6 مساءً.`;
    askForm.hidden = true; askEl('askDone').hidden = false; askEl('askDone').focus();
  }
  askForm.addEventListener('change', e => { if(e.target.closest('.topics')) drawAsk(); else if(e.target.hasAttribute('aria-invalid') || e.target.type === 'file') askCheck(e.target); });
  askForm.addEventListener('input', e => { if(e.target.hasAttribute('aria-invalid')) askCheck(e.target); });
  askForm.addEventListener('submit', async e => {
    e.preventDefault();
    const wrong = askFields().filter(i => !askCheck(i)); if(wrong.length){ wrong[0].focus(); return; }
    if(askForm.elements._honey.value) return;
    const btn = askEl('askSend'), label = btn.textContent, topic = askTopic().value;
    const extra = { _subject: `${topic} من الموقع: ${askEl('aName').value.trim()}`, _template: 'table', _captcha: 'false' };
    btn.disabled = true; btn.textContent = 'جارٍ الإرسال…'; askEl('askNote').textContent = '';
    if(askEl('aFile').files.length && !askEl('aFile').disabled){ // الملفات تُرسل بصفحة كاملة، ثم يعود الزائر إلى هنا
      sessionStorage.setItem('asked', JSON.stringify([askEl('aName').value, askEl('aPhone').value, askTopic().dataset.topic]));
      extra._next = location.origin + location.pathname + '?sent=1';
      for(const k in extra){ const h = document.createElement('input'); h.type = 'hidden'; h.name = k; h.value = extra[k]; askForm.append(h); }
      askForm.action = 'https://formsubmit.co/' + ASK_EMAIL; askForm.submit(); return;
    }
    const data = new FormData(askForm); data.delete('attachment'); data.delete('_honey'); for(const k in extra) data.append(k, extra[k]);
    try {
      const r = await fetch('https://formsubmit.co/ajax/' + ASK_EMAIL, { method: 'POST', headers: { Accept: 'application/json' }, body: data });
      const j = await r.json(); if(!r.ok || String(j.success) !== 'true') throw new Error(j.message || r.status);
      askFinish();
    } catch(err) {
      const wa = 'https://wa.me/201040200024?text=' + encodeURIComponent([topic, ...askWords()].join('\n'));
      askEl('askNote').innerHTML = `تعذّر إرسال الطلب. تحقق من الاتصال وحاول مرة أخرى، أو <a href="${wa}" target="_blank" rel="noopener">أرسله عبر واتساب</a>.`;
    }
    btn.disabled = false; btn.textContent = label;
  });
  askEl('askAgain').addEventListener('click', () => { askForm.reset(); askForm.hidden = false; askEl('askDone').hidden = true; drawAsk(); askEl('aName').focus(); });
  // زر "اطلب عرض سعر" في أي صفحة منتج يفتح النموذج على المنتج نفسه
  document.querySelectorAll('[data-product]').forEach(a => a.addEventListener('click', () => {
    askForm.hidden = false; askEl('askDone').hidden = true; askForm.querySelector('[data-topic=quote]').checked = true; drawAsk();
    if(a.dataset.product) askEl('aProduct').selectedIndex = +a.dataset.product;
  }));
  drawAsk();
  if(new URLSearchParams(location.search).has('sent')) window.addEventListener('DOMContentLoaded', () => {
    let was = null; try { was = JSON.parse(sessionStorage.getItem('asked')); sessionStorage.removeItem('asked'); } catch(e) { /* private mode */ }
    if(!was) return;
    askEl('aName').value = was[0]; askEl('aPhone').value = was[1]; askForm.querySelector(`[data-topic=${was[2]}]`).checked = true;
    askFinish(); setTimeout(() => document.getElementById('contact').scrollIntoView(), 80);
  });
