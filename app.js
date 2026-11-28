'use strict';
/* Photos and videos are normal files in the assets folder. (A() only matters for the single-file preview.) */
const A = p => (window.__A && __A[p]) || p;
'use strict';
/* ====== EDIT THESE ====== */
const CONTACT_EMAIL = 'rizaihussain43@gmail.com';                         // your real email, e.g. 'you@example.com' (needed for the contact form)
const DRIVERGUARD_URL = 'https://driverguard-w8pqhfng.manus.space';
const HOSPITAL_URL = 'https://shifahospita-3hfxejam.manus.space/';
const FIGMA_URL = '';                             // paste your Figma share link here when ready
/* ======================== */
const AI = 'Imagined and created with ChatGPT and Gemini, turning an idea into a polished visual.';
const PI = 'assets/images/projects/', GI = 'assets/images/gallery/';
const PROJECTS = [
{ n:'DriverGuard AI', t:'AI-powered driver monitoring', s:'Warns drowsy drivers in three stages.', u:DRIVERGUARD_URL,
  card:['driverguard-1','driverguard-3','driverguard-4'], all:['driverguard-1','driverguard-2','driverguard-3','driverguard-4'],
  d:'A browser-based prototype for people who drive for long hours. It uses the webcam to watch for signs of drowsiness and warns the driver in three stages. It is an assistive prototype and does not replace safe driving.',
  f:['Detects the face, eyes, head position and yawning','Three warning stages: gentle wake-up, four-nod wake-up, critical warning','Audio and voice alerts; video stays in the browser'] },
{ wide:true, n:'Shifakhana Sahib az-Zaman', t:'Hospital website', s:'Services and visitor information for a hospital in Quetta.', u:HOSPITAL_URL,
  card:['hospital-1','hospital-2','hospital-3'], all:['hospital-1','hospital-2','hospital-3'],
  d:'A website for a hospital in Quetta that presents its services and the essential information visitors need, with quick ways to call or get directions.',
  f:['Open-24-hours information, services and doctors','Services: laboratory, medical store, blood bank, wards and rooms','Appointment request form (front-end only; it does not confirm bookings)'] },
{ n:'Figma Design Work', t:'UI/UX design', s:'StudyNest, a study planner app, designed in Figma.', u:FIGMA_URL,
  card:['figma-2','figma-1','figma-4'], all:['figma-2','figma-1','figma-3','figma-4'],
  d:'UI/UX design for StudyNest, a study planner app for organising tasks, study sessions and progress, designed screen by screen in Figma.',
  f:['Sign-in screen with email, Google, Microsoft and Apple options','Dashboard, task list with filters, and progress by subject','Reusable button states and consistent purple styling'] }
];
const GALLERY = [
{ k:'Poster', s:'ChatGPT + Gemini', t:'AI Future Leaders Academy', d:'A course poster for an academy teaching AI, Python and Cybersecurity, with fees, location and contact details.', im:['poster-ai-academy.jpg'] },
{ k:'Poster', c:'Every detail was designed and edited by hand in Canva, from the first layout to the final touch.', s:'made in Canva', t:'Novara V8 Elite', d:'A product poster for a sports car: a dark city skyline, three key selling points and contact details.', im:['novara-poster.jpg'] },
{ k:'Business Card', s:'ChatGPT + Gemini', t:'Novelle Motors Business Card', d:'A two-sided black-and-gold business card for a luxury car brand: the brand side with a tagline, and the contact side.', im:['novelle-card-front.jpg','novelle-card-back.jpg'] },
{ k:'Video', c:'Crafted in Canva, a small moment of motion that gives the brand its entrance.', s:'made in Canva', t:'Novelle Motors Logo Animation', d:'A short animated logo reveal for the Novelle Motors brand, made to go with the business card.', v:'assets/videos/logo-animation.mp4', im:['logo-animation-poster.jpg'] },
{ k:'Video', c:'Scenes generated with Meta AI, PixVerse and Hailuo AI, then edited in CapCut to bring the story together.', s:'AI + CapCut', t:'Promo Video', d:'A short promotional video, about 25 seconds, in portrait format.', v:'assets/videos/promo.mp4', im:['promo-poster.jpg'] },
{ k:'Poster', s:'ChatGPT + Gemini', t:'The Future of Work, Version 1', d:'A motivational poster about flexibility, adaptability, continuous learning and growth, built from real-life work scenes.', im:['poster-future-work-1.jpg'] },
{ k:'Poster', s:'ChatGPT + Gemini', t:'The Future of Work, Version 2', d:'A second take on the same message in a glowing, futuristic style with the quote at the centre.', im:['poster-future-work-2.jpg'] }
];
let CB = null;
const $ = s => document.querySelector(s), root = document.documentElement;

/* dialogs */
function openDlg(d, html) { d.querySelector('.mb').innerHTML = html; d.showModal(); if (CB) d.appendChild(CB); }
document.querySelectorAll('dialog').forEach(d => {
  d.querySelector('.x').onclick = () => d.close();
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => { d.querySelector('.mb').innerHTML = ''; if (CB) document.body.appendChild(CB); });
});


/* ===== stage: hero -> project cards -> the normal page ===== */
document.querySelectorAll('img[data-m]').forEach(i => { i.src = A(i.dataset.m); });
const stage = $('#stage'), html = document.documentElement, rmotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const CASES = [
  { p: PROJECTS[0], title: 'DRIVERGUARD AI', rows: ['AI DRIVER MONITORING', 'FACE DETECTION', 'CLASS PROJECT'] },
  { p: PROJECTS[1], title: 'SHIFAKHANA', rows: ['HOSPITAL WEBSITE', 'QUETTA', 'WEB DESIGN'] },
  { p: PROJECTS[2], title: 'STUDYNEST', rows: ['UI/UX DESIGN', 'STUDY PLANNER APP', 'FIGMA'] }
];
const proj = $('#proj'), tagEls = [...document.querySelectorAll('.tag')];
const FLAG = '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M5 22V3" fill="none"/><path d="M5 4h13l-3 4.5 3 4.5H5Z"/></svg>';
$('#lvmap').innerHTML = CASES.map((c, i) => `<button type="button" class="lvb" data-i="${i}" aria-label="Project ${i + 1}: ${c.p.n}"><span class="lvi">${String(i + 1).padStart(2, '0')}</span></button>`).join('') + `<span class="lvflag" id="lvflag">${FLAG}</span>`;
let mode = 'hero', idx = 0, busy = false, lockT = 0;
function setActiveTag() {
  let k = 1; if (mode === 'case') k = 2;
  else if (mode === 'free') { const y = innerHeight * .45; k = $('#contact').getBoundingClientRect().top < y ? 4 : ($('#about').getBoundingClientRect().top < y ? 3 : 2); }
  tagEls.forEach((t, j) => t.setAttribute('aria-current', String(j + 1 === k)));
}
const setMode = m => { mode = m; stage.dataset.mode = m; setActiveTag(); };
addEventListener('scroll', () => { if (mode === 'free') setActiveTag(); }, { passive: true });
function fillCase(i) {
  const c = CASES[i], p = c.p, last = i === CASES.length - 1, im = p.card.slice(0, 3), src = k => A(PI + im[k] + '.webp');
  $('#cLv').textContent = 'LEVEL ' + String(i + 1).padStart(2, '0'); $('#cType').textContent = p.t;
  $('#shots').innerHTML = `<figure class="shot shot-a"><img src="${src(0)}" alt="${p.n} screenshot" draggable="false"></figure><figure class="shot shot-b"><img src="${src(1)}" alt="" draggable="false"></figure><figure class="shot shot-c"><img src="${src(2)}" alt="" draggable="false"></figure>`;
  $('#cT').textContent = c.title; $('#cR').innerHTML = c.rows.map(r => `<li>${r}</li>`).join(''); $('#cD').textContent = p.s;
  const g = $('#cG'); if (p.u) { g.href = p.u; g.hidden = false; } else { g.hidden = true; g.removeAttribute('href'); }
  $('#cMore').textContent = p.u ? 'click the card for the details' : 'a design project, click the card for the details';
  document.querySelectorAll('.lvb').forEach((b, j) => b.setAttribute('aria-current', String(j === i))); $('#lvflag').style.setProperty('--i', i);
  $('#nextL').innerHTML = last ? 'keep<br> exploring' : 'next<br> case'; $('#prevL').innerHTML = i === 0 ? 'back<br> home' : 'previous<br> case';
}
const release = ms => setTimeout(() => { busy = false; }, rmotion ? 0 : ms);
function toCase(i = 0) { busy = true; idx = i; fillCase(i); setMode('case'); release(1500); }
function toHero() { busy = true; setMode('hero'); release(1300); }
function swapTo(n) { busy = true; proj.classList.add('swap'); setTimeout(() => { idx = n; fillCase(n); proj.classList.add('swap-in'); proj.classList.remove('swap'); void proj.offsetWidth; proj.classList.remove('swap-in'); release(500); }, rmotion ? 0 : 380); }
function jump(m) { stage.classList.add('instant'); setMode(m); void stage.offsetWidth; setTimeout(() => stage.classList.remove('instant'), 80); }
function unlock(target) {
  if (mode === 'hero') { idx = 0; fillCase(0); jump('free'); } else setMode('free');
  html.classList.add('free');
  requestAnimationFrame(() => requestAnimationFrame(() => { const el = document.querySelector(target); if (el) smoothTo(el.getBoundingClientRect().top + scrollY); }));
}
/* our own smooth scroll, so it behaves the same on every phone and laptop */
function smoothTo(y) {
  const s = scrollY, d = y - s, t0 = performance.now(), dur = rmotion ? 0 : Math.min(1100, 500 + Math.abs(d) * .25);
  (function step(t) { const k = dur ? Math.min(1, (t - t0) / dur) : 1, e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; scrollTo({ top: s + d * e, behavior: 'instant' }); if (k < 1) requestAnimationFrame(step); })(t0);
}
function relock() { html.classList.remove('free'); scrollTo({ top: 0, behavior: 'instant' }); idx = CASES.length - 1; fillCase(idx); setMode('case'); }
function next() { if (busy) return; if (mode === 'hero') return toCase(0); if (mode === 'case') return idx < CASES.length - 1 ? swapTo(idx + 1) : unlock('#about'); }
function prev() { if (busy) return; if (mode === 'case') return idx === 0 ? toHero() : swapTo(idx - 1); }
function go(t) {
  if (t === 'hero') { if (mode === 'hero') return; if (mode === 'free') { html.classList.remove('free'); scrollTo({ top: 0, behavior: 'instant' }); } busy = false; toHero(); }
  else if (t === 'cases') { if (mode === 'hero') toCase(0); else if (mode === 'free') relock(); }
  else unlock('#' + t);
}
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); go(g.dataset.go); } });
$('#next').onclick = next; $('#prev').onclick = prev;
$('#lvmap').addEventListener('click', e => { const b = e.target.closest('.lvb'); if (b && mode === 'case' && !busy && +b.dataset.i !== idx) swapTo(+b.dataset.i); });
/* project details open on top, like the old Projects section */
const openProj = i => { const p = CASES[i].p;
  openDlg($('#pm'), `<div class="mi">${p.all.map((s, k) => `<img src="${A(PI + s + '.webp')}" alt="${p.n} screenshot ${k + 1}">`).join('')}</div><div class="mt"><small class="ts">${p.t}</small><h3 id="pt">${p.n}</h3><p>${p.d}</p><ul class="feat">${p.f.map(f => `<li>${f}</li>`).join('')}</ul>${p.u ? `<a class="vl" href="${p.u}" target="_blank" rel="noopener">View website &#8599;</a>` : ''}</div>`); };
$('#cart').addEventListener('click', e => { if (e.target.closest('.go') || busy) return; openProj(idx); });
$('#cart').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!busy) openProj(idx); } });
addEventListener('wheel', e => {
  if (mode === 'free') { if (scrollY <= 0 && e.deltaY < -12) { e.preventDefault(); relock(); } return; }
  if (e.target.closest('dialog[open]')) return;
  e.preventDefault(); if (busy || Date.now() < lockT || Math.abs(e.deltaY) < 18) return;
  lockT = Date.now() + 900; e.deltaY > 0 ? next() : prev();
}, { passive: false });
let t0y = 0, t0x = 0;
addEventListener('touchstart', e => { t0y = e.touches[0].clientY; t0x = e.touches[0].clientX; }, { passive: true });
addEventListener('touchmove', e => { if (mode !== 'free' && !e.target.closest('dialog[open]')) e.preventDefault(); }, { passive: false });
addEventListener('touchend', e => {
  const dy = t0y - e.changedTouches[0].clientY, dx = t0x - e.changedTouches[0].clientX;
  if (mode === 'free') { if (scrollY <= 0 && dy < -40) relock(); return; }
  if (busy || e.target.closest('dialog[open]')) return; const v = Math.abs(dy) >= Math.abs(dx) ? dy : dx; if (v > 40) next(); else if (v < -40) prev();
});
addEventListener('keydown', e => {
  if (mode === 'free' || e.target.closest('input,textarea') || document.querySelector('dialog[open]')) return;
  if (['ArrowDown', 'PageDown', 'ArrowRight'].includes(e.key) || (e.key === ' ' && !e.target.closest('#cart'))) { e.preventDefault(); next(); }
  else if (['ArrowUp', 'PageUp', 'ArrowLeft'].includes(e.key)) { e.preventDefault(); prev(); }
});
fillCase(0); setActiveTag();
/* the "completed" stamp lands when the Education row scrolls into view */
const stampEl = $('.stamp'); if (stampEl) new IntersectionObserver(([en]) => { if (en.isIntersecting) stampEl.classList.add('on'); }, { threshold: .7 }).observe(stampEl.parentElement);
/* entrance: once the fonts are ready, everything arrives (transitions started by the "in" class) */
const enter = () => html.classList.add('in');
Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]).then(() => requestAnimationFrame(enter)); setTimeout(enter, 4000);

/* gallery: stacked swipe carousel (videos and posters) with a description beside it */
const gs = $('#gstack'), gt = $('#gtext'), GN = GALLERY.length; let gc = 0, gvis = true, gtm;
gs.innerHTML = GALLERY.map((g, i) => `<div class="gc" data-i="${i}"><div class="gf"><span class="pic" data-s="${g.s}">${g.v ? `<video muted loop playsinline preload="metadata" poster="${A(GI+g.im[0])}" src="${A(g.v)}"></video>` : `<img src="${A(GI+g.im[0])}" alt="${g.t}" draggable="false">`}</span></div></div>`).join('');
const gcards = [...gs.querySelectorAll('.gc')];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const openGal = i => { const g = GALLERY[i]; gs.querySelectorAll('video').forEach(v => v.pause());
  const media = g.v ? `<video controls autoplay playsinline preload="metadata" poster="${A(GI+g.im[0])}" src="${A(g.v)}"></video>` : g.im.map(s => `<img src="${A(GI+s)}" alt="${g.t}">`).join('');
  openDlg($('#gm'), `<div class="mi">${media}</div><div class="mt"><small class="ts">Creative Gallery</small><h3 id="gt">${g.t}</h3><p>${g.d}</p><p class="ai">${g.c || AI}</p></div>`); };
const gText = (i, instant) => { const g = GALLERY[i], set = () => { gt.innerHTML = `<small class="ts">${g.k}</small><h3>${g.t}</h3><p>${g.d}</p><p class="ai">${g.c || AI}</p><p class="gh">${g.v ? 'Plays silently here. Click to watch with sound.' : 'Click to open the full view.'}</p>`; gt.classList.remove('sw'); };
  clearTimeout(gtm); if (instant) return set(); gt.classList.add('sw'); gtm = setTimeout(set, 220); };
const gSync = () => gcards.forEach(c => { const v = c.querySelector('video'); if (!v) return; if (c.dataset.pos === '0' && gvis && !calm && !$('#gm').open) v.play().catch(() => {}); else v.pause(); });
function gLayout(first) {
  gcards.forEach((c, i) => { const o = (i - gc + GN) % GN; c.dataset.pos = o; c.setAttribute('aria-hidden', o ? 'true' : 'false'); });
  $('#gcnt').textContent = `${String(gc + 1).padStart(2, '0')} / ${String(GN).padStart(2, '0')}`; $('#gbar').style.width = ((gc + 1) / GN * 100) + '%';
  gs.setAttribute('aria-label', `Creative gallery, item ${gc + 1} of ${GN}: ${GALLERY[gc].t}. Swipe with two fingers on a laptop or one finger on a phone.`);
  gText(gc, first); gSync();
}
function gGo(d) {
  const old = gcards[gc], cls = d > 0 ? 'outL' : 'outR';
  clearTimeout(old._t); old.classList.remove('outL', 'outR'); old.classList.add(cls);
  gc = (gc + d + GN) % GN;
  const nf = gcards[gc]; clearTimeout(nf._t); nf.classList.remove('outL', 'outR'); nf.style.opacity = '';
  gLayout();
  old._t = setTimeout(() => { old.classList.add('dr'); old.classList.remove(cls); old.style.opacity = '0'; void old.offsetWidth; old.classList.remove('dr'); old.style.opacity = ''; }, 520);
}
gLayout(true);
new IntersectionObserver(([en]) => { gvis = en.isIntersecting; gSync(); }, { threshold: .35 }).observe(gs);
$('#gm').addEventListener('close', gSync);
/* one finger on mobile (or mouse drag) */
let gpx = 0, gdx = 0, gdrag = false, gmv = false;
gs.addEventListener('pointerdown', e => { if (!e.target.closest('.gc')) return; gdrag = true; gmv = false; gpx = e.clientX; gdx = 0; });
addEventListener('pointermove', e => { if (!gdrag) return; gdx = e.clientX - gpx; if (Math.abs(gdx) > 6) { gmv = true; const f = gcards[gc]; f.classList.add('dr'); f.style.transform = `translateX(${gdx}px) rotate(${gdx / 40}deg)`; } });
const gEnd = () => { if (!gdrag) return; gdrag = false; const f = gcards[gc]; f.classList.remove('dr'); f.style.transform = ''; if (gmv && Math.abs(gdx) > 70) gGo(gdx < 0 ? 1 : -1); };
addEventListener('pointerup', gEnd); addEventListener('pointercancel', gEnd);
if (fine && !calm) {
  gs.addEventListener('mousemove', e => { const pic = gs.querySelector('.gc[data-pos="0"] .pic'); if (!pic) return; const r = pic.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; pic.style.setProperty('--ry', (x * 14).toFixed(1) + 'deg'); pic.style.setProperty('--rx', (-y * 14).toFixed(1) + 'deg'); });
  gs.addEventListener('mouseleave', () => gs.querySelectorAll('.pic').forEach(p => { p.style.setProperty('--rx', '0deg'); p.style.setProperty('--ry', '0deg'); }));
}
gs.addEventListener('dragstart', e => e.preventDefault());
gs.addEventListener('click', e => {
  if (gmv) { gmv = false; e.preventDefault(); return; }
  const c = e.target.closest('.gc'); if (!c) return;
  const o = +c.dataset.pos; if (o === 0) openGal(gc); else if (o === 1) gGo(1); else if (o === GN - 1) gGo(-1);
}, true);
gs.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') gGo(1); else if (e.key === 'ArrowLeft') gGo(-1);
  else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openGal(gc); }
});
/* two fingers on a laptop trackpad */
let gwacc = 0, gwlock = false, gwt, gwprev = 0, gwcool = 0;
gs.addEventListener('wheel', e => {
  if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
  e.preventDefault(); const a = Math.abs(e.deltaX);
  clearTimeout(gwt); gwt = setTimeout(() => { gwlock = false; gwacc = 0; gwprev = 0; }, 90);
  if (gwlock && a > gwprev + 6 && a > 25 && Date.now() - gwcool > 180) { gwlock = false; gwacc = 0; }
  gwprev = a; if (gwlock) return; gwacc += e.deltaX;
  if (Math.abs(gwacc) > 50) { gGo(gwacc > 0 ? 1 : -1); gwlock = true; gwcool = Date.now(); gwacc = 0; }
}, { passive: false });

/* contact form (no backend: opens the visitor's email app) */
const cf = $('#cf'), fs = $('#fs');
const fld = [['#n', '#en', 'Please enter your name.'], ['#e', '#ee', 'Please enter a valid email address.'], ['#m', '#em', 'Please write a message.']];
cf.addEventListener('submit', ev => {
  ev.preventDefault(); let ok = true; fs.textContent = '';
  fld.forEach(([i, er, msg]) => { const el = $(i), v = el.value.trim(), bad = !v || (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
    el.setAttribute('aria-invalid', bad); $(er).textContent = bad ? msg : ''; if (bad && ok) { el.focus(); ok = false; } });
  if (!ok) return;
  if (!CONTACT_EMAIL) { fs.textContent = 'Messaging is not connected yet, so nothing was sent. Please check back soon.'; return; }
  const b = `${$('#m').value.trim()}\n\n— ${$('#n').value.trim()} (${$('#e').value.trim()})`;
  location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Portfolio message from ' + $('#n').value.trim())}&body=${encodeURIComponent(b)}`;
  fs.textContent = 'Your email app should open with your message. Press send there to deliver it.';
});

/* cursor bubble (laptops and desktops only, off when reduced motion is requested) */
if (fine && !calm) {
  const cb = CB = document.createElement('div'); cb.id = 'cb'; cb.setAttribute('aria-hidden', 'true'); document.body.appendChild(cb);
  let tx = 0, ty = 0, bx = 0, by = 0, shown = false;
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return; tx = e.clientX; ty = e.clientY; if (!shown) { bx = tx; by = ty; shown = true; }
    const t = e.target; cb.className = t.closest && t.closest('input,textarea,select') ? '' : 'on';   // always the same small size; hidden over form fields
  }, { passive: true });
  document.addEventListener('mouseleave', () => { cb.className = ''; shown = false; });
  (function f() { bx += (tx - bx) * .2; by += (ty - by) * .2; cb.style.transform = `translate3d(${bx}px,${by}px,0)`; requestAnimationFrame(f); })();
}

/* training stairs: 6 levels, 2 months each, counted from the start date. A flag climbs to the step you hover over (or tap). */
(() => {
  const st = $('#stairs'), nt = $('#stn'); if (!st || !nt) return;
  const MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const start = new Date(2026, 3, 1), now = new Date();
  const mo = (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth();
  const cur = mo < 0 ? 0 : mo >= 12 ? 7 : Math.min(6, Math.floor(mo / 2) + 1);
  const span = n => { const a = new Date(start.getFullYear(), start.getMonth() + (n - 1) * 2, 1), b = new Date(a.getFullYear(), a.getMonth() + 1, 1);
    return a.getFullYear() === b.getFullYear() ? `${MN[a.getMonth()]} to ${MN[b.getMonth()]} ${a.getFullYear()}` : `${MN[a.getMonth()]} ${a.getFullYear()} to ${MN[b.getMonth()]} ${b.getFullYear()}`; };
  const state = n => (cur === 7 || n < cur) ? 'done' : n === cur ? 'cur' : 'up';
  const NOTE = [
    { past: 'I learned how to write clear prompts and use AI tools such as ChatGPT, Claude and Replika.', now: 'I am learning how to write clear prompts and use AI tools such as ChatGPT, Claude and Replika.' },
    { past: 'I learned the basics of coding, starting with C++ and moving on to HTML, CSS and vanilla JavaScript.', now: 'I am learning the basics of coding, starting with C++ and moving on to HTML, CSS and vanilla JavaScript.' },
    { past: 'I learned to create graphics in Canva and design website layouts in Figma.', now: 'I am learning to create graphics in Canva and design website layouts in Figma.' },
    { past: 'I learned vibe coding, APIs, deploying websites, RAG and software requirements, and built DriverGuard AI, a face-detection project.', now: 'I am learning vibe coding, APIs, deploying websites, RAG and software requirements. Here I built DriverGuard AI, a face-detection project.' },
    { past: 'I completed this level.', now: 'I am in this level now.' },
    { past: 'I completed this level.', now: 'I am in this level now.' }
  ];
  const note = n => state(n) === 'up' ? 'This level has not started yet.' : NOTE[n - 1][state(n) === 'cur' ? 'now' : 'past'];
  const home = cur === 7 ? 6 : cur || 1;                       // the step the flag rests on
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const pill = n => n === home ? (cur === 7 ? 'Completed' : cur === 0 ? 'Starting soon' : 'You are here') : `Level ${n}`;
  st.innerHTML = [1, 2, 3, 4, 5, 6].map(n => `<button type="button" class="stp ${state(n)}" style="--i:${n - 1}" data-l="${n}" aria-label="Level ${n}, ${span(n)}"><b>${n}</b><small>Level</small></button>`).join('')
    + `<div class="flg" id="flg" style="--i:${home - 1}" aria-hidden="true">${'<span></span>'}<svg viewBox="0 0 24 24" width="22" height="26" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M5 22V3" fill="none"/><path d="M5 4h13l-3 4.5 3 4.5H5Z"/></svg></div>`;
  const flg = $('#flg'), pl = flg.querySelector('span'); let tm, shown = -1;
  const body = n => `<b>Level ${n} of 6 &middot; ${span(n)}</b><br>${note(n)}`;
  const show = (n, instant) => {                               // n = a level number, or 0 for the resting state
    const at = n || home; flg.style.setProperty('--i', at - 1); pl.textContent = pill(at);
    const html = n ? body(n) : (fine ? 'Hover over a step to see what I learned in each level.' : body(home));
    if (n === shown) return; shown = n;
    const set = () => { nt.innerHTML = html; nt.classList.remove('sw'); };
    clearTimeout(tm); if (instant) return set(); nt.classList.add('sw'); tm = setTimeout(set, 200);
  };
  st.addEventListener('mouseover', e => { const b = e.target.closest('.stp'); if (b && fine) show(+b.dataset.l); });
  st.addEventListener('mouseleave', () => { if (fine) show(0); });
  st.addEventListener('focusin', e => { const b = e.target.closest('.stp'); if (b) show(+b.dataset.l); });
  st.addEventListener('focusout', e => { if (!st.contains(e.relatedTarget)) show(0); });
  st.addEventListener('click', e => { const b = e.target.closest('.stp'); if (b) show(+b.dataset.l); });
  show(0, true);
})();
