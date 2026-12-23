/* FlyAll homepage concepts: concept 4, round 2 (2026-12-23). Loaded by index.html before its main script. */
window.flyV4 = ({ secH, swapT, DEALS, DEST, PERKS, GOODS, I, n, chip }) => {
  /* ---------- concept 4, round 2 (designer, 2026-12-23) ---------- */
  const PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  const v4grad = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="v4grad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1B5ECE"/><stop offset=".5" stop-color="#824AEA"/><stop offset="1" stop-color="#F63DE4"/></linearGradient></defs></svg>';
  const v4bk = () => `<section class="sec" data-only="guest">${v4grad}<div class="v4b"><h3>זול יותר מ־Booking. <span class="gr">בהתחייבות</span></h3><p>מצאתם זול יותר? <a href="#" onclick="return false">פנו אלינו</a></p><div class="v4b__ph"><img src="media/crete.jpg" alt="" loading="lazy"><div class="bt__tag bt__tag--bk"><div class="bt__in"><i></i><small>Booking</small><b><s>₪1,240</s></b></div></div><div class="bt__tag bt__tag--fa"><div class="bt__in"><i></i><small>FlyAll</small><b>₪1,090</b></div></div><div class="v4b__l"><span><svg viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h4"/></svg><b>תשלומים</b>סוגרים היום</span><span><svg viewBox="0 0 24 24"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-2 2.5-5 2.5"/></svg><b>בעברית</b>שירות לקוחות</span><span><svg viewBox="0 0 24 24"><path d="M21 3 3 10.5l6.5 3L12.5 20z"/><path d="M21 3 9.5 13.5"/></svg><b>פי 2 באל על</b>בכרטיס FlyAll</span></div></div></div></section>`;
  const v4deals = () => `<section class="sec">${secH(swapT('המבצעים <span class="gr">החמים</span>', 'מבצעים <span class="gr">לנקודות שלך</span>'), '', 'לכל המבצעים')}<div class="v4d" id="v4d">${DEALS.map((d, k) => `<article class="v4d__i"><img src="${d.img}" alt="" loading="lazy"><div class="v4d__top">${d.t ? `<span class="tag">${d.t}</span>` : '<span></span>'}<span class="v4d__n">${k + 1} / ${DEALS.length}</span></div><div class="v4d__b"><b>${d.n}</b><small>${d.l}</small><span data-only="member">${chip(d.m, true)}</span><button type="button" class="v4go">${d.goM ? swapT(d.go, d.goM) : d.go}${I.chev}</button></div><span class="v4d__sh"></span></article>`).join('')}</div><div class="v4dots" id="v4dots">${DEALS.map((d, k) => `<i${k ? '' : ' class="on"'}></i>`).join('')}</div></section>`;
  const v4sol = () => `<section class="sec">${secH('בואו נראה איך זה שם', swapT('המלצות של סול, סוכנת ה־AI של FlyAll', 'המלצות של סול, והכול אפשר לשלם בנקודות'))}<div class="v4s" id="v4s"><div class="v4s__st">${DEST.map((d, k) => `<div class="v4s__f${k ? '' : ' on'}"><img src="${d.img}" alt="" loading="lazy"></div>`).join('')}<div class="v4s__bar">${DEST.map((d, k) => `<i${k ? '' : ' class="on"'}></i>`).join('')}</div><div class="v4s__who"><img src="media/sol-avatar.jpg" alt=""><span><b>סול</b><small>ממליצה לכם</small></span></div><p class="v4s__q"></p><div class="v4s__ft"><b></b><small></small><button type="button" class="v4go">לראות מלונות${I.chev}</button></div><button type="button" class="v4s__tap v4s__tap--p" aria-label="הקודם"></button><button type="button" class="v4s__tap v4s__tap--n" aria-label="הבא"></button></div><div class="v4s__th">${DEST.map((d, k) => `<button type="button"${k ? '' : ' class="on"'}><span><img src="${d.img}" alt="" loading="lazy"></span>${d.n}</button>`).join('')}</div></div></section>`;
  const v4addons = () => `<section class="sec">${secH(swapT('גם הדרך הופכת לחוויה', 'עם הנקודות שלך, גם הדרך הופכת לחוויה'))}<div class="v4p" id="v4p"><div class="v4p__h"><i><svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18"/></svg></i><span><b>התוספות לנסיעה</b><small>מוסיפים בהזמנה, בכסף או בכסף FlyAll</small></span></div><ul>${PERKS.map((u, k) => `<li data-p="${u.p}"><img src="${u.img}" alt="" loading="lazy"><span>${u.n}<small>₪${n(u.p)} או ${n(u.p)} כסף FlyAll</small></span><button type="button" aria-label="להוסיף ${u.n}"><svg class="pl" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><svg class="ok" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></button></li>`).join('')}</ul></div></section>
    <section class="sec" style="padding-top:36px">${secH(swapT('נשלח עד הבית', 'בנקודות שלך, עד הבית'), '', 'לחנות המוצרים')}<div class="v4g">${GOODS.map(u => `<button type="button" class="v4g__t"><img src="${u.img}" alt="" loading="lazy"><i>${PLUS}</i><p>${u.n}<small>₪${n(u.p)}<span class="v4g__or"> או ${n(u.p)} כסף FlyAll</span></small></p></button>`).join('')}</div></section>`;
  const V4A = [
    { n:'ספורט', c:5, p:5400, img:'media/0_Football_Soccer_720x1280.jpg' },
    { n:'הופעות', c:2, p:5200, img:'media/0_Concert_Crowd_720x1280.jpg', v:'media/confetti.mp4' },
    { n:'פסטיבלים', c:2, p:6100, img:'media/0_Festival_Music_Festival_720x1280.jpg' },
  ];
  const v4card = () => `<section class="sec" data-only="guest"><div class="v4c"><div class="v4c__st"><span class="v4c__w"><img class="v4c__card" src="media/flyall-card.png" alt="כרטיס FlyAll"><button type="button" class="v4c__btn">מצטרפים ל־FlyAll</button></span></div><div class="mc__in"><h3>הכרטיס שנותן כסף חזרה <b>לטיסות חינם בכל חברות התעופה</b></h3><div class="mc__g"><p><span class="mc__l"><img src="media/wolt.png" alt="Wolt"><svg viewBox="0 0 24 24" role="img" aria-label="+"><path d="M12 4v16M4 12h16"/></svg></span><b>לשנה שלמה במתנה</b><small>הטבה בשווי ₪348</small></p><p><span class="mc__l">₪0</span><b>דמי כרטיס לשנה ראשונה</b><small>מותנה בחיוב של ₪1 בחודש</small></p></div><p class="fine">אי עמידה בפירעון ההלוואה או האשראי עלולה לגרור חיוב בריבית פיגורים והליכי הוצאה לפועל. המלווה: כאל מימון בע״מ. הנפקת הכרטיס ומסגרתו כפופה לאישור המנפיק.</p></div></div></section>`;
  const v4all = () => `<section class="sec"><div class="v4a"><p class="as__mark"><b>Allstars</b><small>by FlyAll</small></p><h3 class="asb__h">הכוכבים הגדולים בעולם <b>עכשיו במרחק נגיעה</b></h3><div class="v4a__l">${V4A.map(a => `<article class="v4a__c">${a.v ? `<video src="${a.v}" poster="${a.img}" muted loop autoplay playsinline preload="auto" aria-hidden="true"></video>` : `<img src="${a.img}" alt="" loading="lazy">`}<h4>${a.n}</h4><span class="v4a__n">${a.c} חוויות</span><p class="v4a__p">החל מ־<b>₪${n(a.p)}</b> · ${swapT('או בנקודות', 'או בנקודות שלך')}</p><button type="button" class="v4a__go" aria-label="לחוויות ${a.n}"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button></article>`).join('')}</div></div></section>`;
  let v4run = 0;
  const v4go = () => {
    clearInterval(v4run);
    const scr = document.getElementById('screen');
    /* the cover-flow: each card is scaled and turned by its distance from the middle */
    const d = document.getElementById('v4d'), dots = document.querySelectorAll('#v4dots i');
    if (d) { const it = [...d.children];
      const lay = () => { const c = d.getBoundingClientRect(), mid = c.left + c.width / 2; let best = 0, bd = 9;
        it.forEach((x, k) => { const r = x.getBoundingClientRect(), t = (r.left + r.width / 2 - mid) / r.width, a = Math.min(Math.abs(t), 1.4);
          x.style.transform = `scale(${(1 - a * .17).toFixed(3)}) rotateY(${(-t * 22).toFixed(1)}deg)`; x.style.zIndex = String(20 - Math.round(a * 10)); x.style.setProperty('--dim', (a * .45).toFixed(2));
          if (a < bd) { bd = a; best = k; } });
        dots.forEach((o, k) => o.classList.toggle('on', k === best)); };
      d.addEventListener('scroll', () => requestAnimationFrame(lay), { passive: true }); lay(); }
    /* Sol's stories: 5 s each, tap the sides to move, tap a circle to jump */
    const sv = document.getElementById('v4s');
    if (sv) { const fr = sv.querySelectorAll('.v4s__f'), bars = sv.querySelectorAll('.v4s__bar i'), th = sv.querySelectorAll('.v4s__th button'), q = sv.querySelector('.v4s__q'), fb = sv.querySelector('.v4s__ft b'), fs = sv.querySelector('.v4s__ft small'); let i = 0;
      const go = k => { i = (k + DEST.length) % DEST.length; const x = DEST[i];
        fr.forEach((f, j) => f.classList.toggle('on', j === i)); th.forEach((b, j) => b.classList.toggle('on', j === i));
        bars.forEach((b, j) => { b.className = j < i ? 'done' : ''; }); void bars[i].offsetWidth; bars[i].className = 'on';
        q.textContent = `${x.l}. ${x.n} מחכה לכם`; fb.textContent = x.n; fs.textContent = `החל מ־₪${n(x.p)} לאדם ללילה`; };
      const tick = () => { clearInterval(v4run); v4run = setInterval(() => { if (!sv.isConnected) return clearInterval(v4run); const r = sv.getBoundingClientRect(), v = scr.getBoundingClientRect(); if (r.bottom < v.top || r.top > v.bottom) return; go(i + 1); }, 5000); };
      sv.querySelector('.v4s__tap--n').onclick = () => { go(i + 1); tick(); };
      sv.querySelector('.v4s__tap--p').onclick = () => { go(i - 1); tick(); };
      th.forEach((b, j) => { b.onclick = () => { go(j); tick(); }; });
      go(0); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) tick(); }
    /* the add-ons: tap to pick */
    const pp = document.getElementById('v4p');
    if (pp) pp.querySelectorAll('li button').forEach(b => { b.onclick = () => { b.parentElement.classList.toggle('on');  }; });
  };
  return { v4bk, v4card, v4deals, v4all, v4sol, v4addons, v4go };
};
