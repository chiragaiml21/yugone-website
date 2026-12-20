import * as THREE from '../lib/three.min.js';
import { icon, brand, brandHex } from './icons.js?v=22';
const brandTile = n => `<span class="ic bt bt-${n}" style="--b:${brandHex(n)}">${brand(n)}</span>`;

const { gsap, ScrollTrigger, Lenis, Motion } = window;
gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = innerWidth < 760;
const $ = (s, r = document) => r.querySelector(s);
const cssVar = (n, f) => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || f;
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- content ---------- */
const automations = [
  { t: 'WhatsApp automation', d: 'Auto-replies, broadcasts, catalogues, payments and follow-ups on the WhatsApp Business API.', e: 'A customer asks “Is this in stock?” and gets the answer plus a payment link.', v: 'bubbles' },
  { t: 'AI voice agents', d: 'Agents that take and make calls, answer questions and book appointments.', e: 'Someone calls at 9 PM. The agent answers and books them in for tomorrow.', v: 'wave' },
  { t: 'Lead capture and follow-up', d: 'Every lead from ads, forms and chat answered, scored and nurtured.', e: 'A lead from your Facebook ad gets a message in seconds, not the next day.', v: 'flow' },
  { t: 'Support chatbots', d: 'Website and app assistants trained on your own docs and policies.', e: '“What’s your return policy?” answered instantly from your own policy page.', v: 'typing' },
  { t: 'CRM and email automation', d: 'HubSpot, Zoho and Salesforce kept up to date, with sequences that send themselves.', e: 'Every chat becomes a contact in your CRM, with notes, without typing.', v: 'rows' },
  { t: 'Document processing', d: 'Invoices, forms and contracts read, checked and entered without typing.', e: 'A photo of an invoice becomes a row in your accounts sheet.', v: 'scan' },
  { t: 'Knowledge assistants', d: 'Private AI that answers your team from company files, with access control.', e: 'Staff ask “How many leave days do I have?” and get the answer from HR files.', v: 'nodes' },
  { t: 'Workflow automation', d: 'Custom flows across your apps, with approvals and a human in the loop.', e: 'New order, stock checked, invoice sent, team told. All on its own.', v: 'flow' }
];
const services = [
  { t: 'AI automation and agents', d: 'WhatsApp, voice, chat and workflow automation built around how you work.', ic: 'bot', k: 'Intelligence', p: 'Work that runs itself' },
  { t: 'Generative AI and LLM apps', d: 'Copilots, assistants and RAG knowledge systems on your own data.', ic: 'sparkles', k: 'Intelligence', p: 'AI on your data' },
  { t: 'AI consulting and strategy', d: 'Find where AI pays off first, with a roadmap and cost estimate.', ic: 'brain-circuit', k: 'Intelligence', p: 'Start in the right place' },
  { t: 'Custom web and mobile apps', d: 'Platforms, dashboards and mobile apps, designed and engineered end to end.', ic: 'smartphone', k: 'Engineering', p: 'Built for your users' },
  { t: 'SaaS and MVP development', d: 'From idea to launched product: discovery, UX, build, release.', ic: 'rocket', k: 'Engineering', p: 'Idea to launch' },
  { t: 'API and system integration', d: 'Connect CRMs, ERPs, payment gateways and legacy tools into one flow.', ic: 'plug', k: 'Engineering', p: 'Everything connected' },
  { t: 'Cloud and DevOps', d: 'Architecture, CI/CD, monitoring and reliability on AWS, GCP or Azure.', ic: 'cloud', k: 'Engineering', p: 'Always up' },
  { t: 'UI/UX and product design', d: 'Research, flows and interfaces people understand on first use.', ic: 'pen-tool', k: 'Engineering', p: 'Clear by design' },
  { t: 'Support and maintenance', d: 'Monitoring, improvements and help long after launch.', ic: 'headset', k: 'All divisions', p: 'We stay with you' }
];
const viz = {
  bubbles: '<div class="vz-b"><i></i><i></i><i></i></div>',
  wave: '<div class="vz-w">' + '<i></i>'.repeat(28) + '</div>',
  flow: '<div class="vz-f"><i></i><i></i><i></i><b></b></div>',
  typing: '<div class="vz-t"><span>Ask me anything</span><i></i><i></i><i></i></div>',
  rows: '<div class="vz-r"><i></i><i></i><i></i><i></i></div>',
  scan: '<div class="vz-s"><i></i><i></i><i></i><i></i><b></b></div>',
  nodes: '<div class="vz-n"><i></i><i></i><i></i><i></i><i></i></div>'
};
$('#intelTrack').innerHTML = automations.map((a, i) =>
  `<article class="panel"><span class="n">${String(i + 1).padStart(2, '0')} / 08</span><div class="viz">${viz[a.v]}</div><h3>${a.t}</h3><p>${a.d}</p><p class="ex"><b>For example</b>${a.e}</p></article>`).join('');
$('#svc').innerHTML = services.map((s, i) =>
  `<li data-p="${s.p}"><span class="i">${icon(s.ic)}${String(i + 1).padStart(2, '0')}</span><h3>${s.t}</h3><p>${s.d}</p><span class="tag">${s.k}</span></li>`).join('');
const mq = ['AI automation', 'WhatsApp agents', 'Web apps', 'SaaS', 'Voice AI', 'Cloud', 'Integrations'];
const mqHtml = mq.map((w, i) => i % 2 ? `<em>${w}</em><span>✦</span>` : `<span>${w}</span><span>✦</span>`).join('');
$('#marquee').innerHTML = mqHtml + mqHtml;
/* ---------- v5: visual explainers (content) ---------- */
$$('[data-ic]').forEach(el => el.insertAdjacentHTML('afterbegin', icon(el.dataset.ic)));
$$('[data-brand]').forEach(el => el.insertAdjacentHTML('afterbegin', brandTile(el.dataset.brand)));
const tools = [['whatsapp', 'WhatsApp'], ['gmail', 'Gmail'], ['googlesheets', 'Google Sheets'], ['instagram', 'Instagram'], ['zoho', 'Zoho'], ['hubspot', 'HubSpot'], ['shopify', 'Shopify'], ['razorpay', 'Razorpay'], ['googlecalendar', 'Google Calendar'], ['facebook', 'Facebook'], ['googledrive', 'Google Drive'], ['woocommerce', 'WooCommerce']];
const toolsHtml = tools.map(([s, t]) => `<span class="tool">${brandTile(s)}${t}</span>`).join('');
$('#tools').innerHTML = toolsHtml + toolsHtml;
const compare = [
  { ic: 'clock', t: 'A new lead messages you', b: 'Waits hours for a reply and often buys elsewhere.', a: 'Gets a helpful reply in seconds, day or night.', m: 'Customer waiting time', bv: 92, av: 4 },
  { ic: 'moon', t: 'Enquiries at night or on Sunday', b: 'Pile up until Monday morning.', a: 'Answered and booked while you sleep.', m: 'Enquiries left unanswered', bv: 74, av: 3 },
  { ic: 'keyboard', t: 'Entering orders and leads', b: 'Copied by hand into sheets, with typos.', a: 'Filled in automatically, the same way every time.', m: 'Manual typing for your team', bv: 86, av: 6 },
  { ic: 'repeat', t: 'Follow-ups and reminders', b: 'Forgotten when the team gets busy.', a: 'Sent on time to every customer.', m: 'Follow-ups forgotten', bv: 64, av: 2 }
];
$('#cmpGrid').innerHTML = compare.map(c => `<article class="cmp-card" style="--bv:${c.bv}%;--av:${c.av}%">
  <div class="cmp-top"><span class="cmp-ic">${icon(c.ic)}</span><h3>${c.t}</h3></div>
  <div class="cmp-says"><p class="cmp-b">${icon('x', 'mk')}${c.b}</p><p class="cmp-a">${icon('check', 'mk')}${c.a}</p></div>
  <div class="cmp-meter"><span>${c.m}</span><div class="bar"><i></i></div><div class="cmp-scale"><small>Low</small><small>High</small></div></div>
</article>`).join('');
const who = [
  { ic: 'house', t: 'Real estate', c: ['Property enquiries', 'Site-visit booking', 'Follow-ups'], e: 'A buyer asks about a flat at 11 PM. The visit is booked by 11:01.' },
  { ic: 'stethoscope', t: 'Clinics and healthcare', c: ['Appointments', 'Reminders', 'Reports on WhatsApp'], e: 'Patients book and get reminders without calling the front desk.' },
  { ic: 'shopping-bag', t: 'Online stores', c: ['Order updates', 'Cart recovery', 'Returns'], e: '“Where is my order?” answered automatically, with tracking.' },
  { ic: 'graduation-cap', t: 'Education and coaching', c: ['Admission enquiries', 'Fee reminders', 'Class updates'], e: 'Parents get answers and fee reminders on WhatsApp.' },
  { ic: 'utensils', t: 'Restaurants and salons', c: ['Table and slot booking', 'Reviews', 'Offers'], e: 'Bookings fill themselves and happy guests are asked for a review.' },
  { ic: 'briefcase', t: 'B2B and agencies', c: ['Lead scoring', 'Quotes and proposals', 'CRM updates'], e: 'Every enquiry is scored and the hot ones go straight to sales.' }
];
$('#whoGrid').innerHTML = who.map((w, i) => `<article class="ind spot2"><div class="ind-top"><span class="ind-ic">${icon(w.ic)}</span><span class="n">${String(i + 1).padStart(2, '0')}</span></div>
  <h3>${w.t}</h3><ul>${w.c.map(x => `<li>${x}</li>`).join('')}</ul><p class="ind-ex"><span>${icon('message-circle')}</span>${w.e}</p></article>`).join('');


/* ---------- split text ---------- */
$$('.split').forEach(el => {
  el.innerHTML = el.textContent.split('').map(c => c === ' ' ? ' ' : `<span class="ch">${c}</span>`).join('');
});
const mt = $('#manifestoText');
mt.innerHTML = mt.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');

/* ---------- header background on scroll ---------- */
{ const nav = $('.nav'); const onS = () => nav.classList.toggle('scrolled', scrollY > 40); addEventListener('scroll', onS, { passive: true }); onS(); }

/* ---------- clock ---------- */
{
  const f = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' });
  const tick = () => { const t = f.format(new Date()) + ' IST'; const a = $('#clock'), b = $('#clock2'); if (a) a.textContent = t; if (b) b.textContent = t; };
  tick(); setInterval(tick, 15000);
}

/* ---------- smooth scroll ---------- */
let lenis = null;
if (!reduce) {
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'); const el = id === '#top' ? document.body : $(id);
  if (!el) return; e.preventDefault(); closeMenu();
  lenis ? lenis.scrollTo(el, { duration: 1.6 }) : el.scrollIntoView();
}));

/* ---------- menu (Motion) ---------- */
const menu = $('#menu'), menuBtn = $('#menuBtn');
function closeMenu() { if (menu.hidden) return; menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.textContent = 'Menu'; lenis?.start(); }
menuBtn.addEventListener('click', () => {
  if (!menu.hidden) return closeMenu();
  menu.hidden = false; menuBtn.setAttribute('aria-expanded', 'true'); menuBtn.textContent = 'Close'; lenis?.stop();
  if (Motion && !reduce) {
    Motion.animate(menu, { clipPath: ['inset(0 0 100% 0)', 'inset(0 0 0% 0)'] }, { duration: 0.6, ease: [0.7, 0, 0.2, 1] });
    Motion.animate($$('a', menu), { y: [60, 0], opacity: [0, 1] }, { delay: Motion.stagger(0.05, { startDelay: 0.2 }), duration: 0.6, ease: [0.2, 0.8, 0.2, 1] });
  }
});
addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

/* ---------- cursor ---------- */
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  const cur = $('.cursor'), dot = $('.c-dot'), ring = $('.c-ring'), label = $('.c-label');
  const dx = gsap.quickTo(dot, 'x', { duration: 0.08 }), dy = gsap.quickTo(dot, 'y', { duration: 0.08 });
  const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
  addEventListener('pointermove', e => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); });
  document.addEventListener('pointerover', e => {
    const t = e.target.closest('[data-cursor],a,button');
    if (t) { cur.classList.add('hover'); label.textContent = t.dataset.cursor || ''; } else cur.classList.remove('hover');
  });
}

/* ---------- magnetic ---------- */
$$('.magnetic').forEach(el => {
  const xT = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1,0.4)' }), yT = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1,0.4)' });
  el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); xT((e.clientX - r.left - r.width / 2) * 0.35); yT((e.clientY - r.top - r.height / 2) * 0.35); });
  el.addEventListener('pointerleave', () => { xT(0); yT(0); });
});

/* ---------- WebGL particle field ---------- */
const state = { jelly: 0, tIn: 0, tOut: 0, card: 0, morph: 0, x: isMobile ? 0 : 2.15, y: isMobile ? 1.25 : 0.05, scale: isMobile ? 0.58 : 0.92, mouse: new THREE.Vector3(9, 9, 0), alpha: 1 };
const shapeNames = ['Tiny robot', 'Hourglass of eras', 'AI agent', 'Network', 'YugONE mark', 'Three divisions'];
/* ---------- eras of technology (hero) ---------- */
const ERAS = [
  { s: 7, ic: 'cog', y: '1760s', w: '1760', n: 'Steam', t: 'Machines replaced muscle.' },
  { s: 6, ic: 'lightbulb', y: '1880s', w: '1880', n: 'Electricity', t: 'Power reached every street.' },
  { s: 13, ic: 'monitor', y: '1950s', w: '1950', n: 'Computers', t: 'Machines learned to calculate.' },
  { s: 14, ic: 'globe', y: '1990s', w: '1990', n: 'Internet', t: 'Every business got an address.' },
  { s: 15, ic: 'smartphone', y: '2007', w: '2007', n: 'Mobile', t: 'The world moved into our pockets.' },
  { s: 12, ic: 'bot', y: 'Now', w: 'NOW', n: 'Intelligence', t: 'Software that listens, decides and acts.' }
];
let eraHook = null;
const eraUI = { cur: -1 };
$('#erasRail').innerHTML = ERAS.map((e, i) => `<li><button type="button" data-era="${i}" aria-pressed="false" aria-label="${e.y}: ${e.n}">${icon(e.ic)}<b>${e.y}</b><span>${e.n}</span></button></li>`).join('');
function showEra(i) {
  if (eraUI.cur === i) return;
  const first = eraUI.cur < 0; eraUI.cur = i; const e = ERAS[i];
  $$('#erasRail button').forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('past', k < i); b.setAttribute('aria-pressed', String(k === i)); });
  $('#eraFill').style.transform = `scaleX(${i / (ERAS.length - 1)})`;
  const cap = $('#eraCap'), yr = $('#eraYear'); if (!cap) return;
  cap.innerHTML = `<b>${i === ERAS.length - 1 ? 'Now · Era One' : 'The ' + e.y}</b><span>${e.n}</span><em>${e.t}</em>`;
  if (yr) yr.textContent = e.w;
  if (!first && !reduce) {
    gsap.fromTo(cap.children, { y: 12, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.55, ease: 'power3.out', overwrite: true });
    if (yr) gsap.fromTo(yr, { yPercent: 18, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: 'expo.out', overwrite: true });
  }
}
showEra(ERAS.length - 1);
$$('#erasRail button').forEach((b, i) => {
  b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') eraHook ? eraHook(i, 'enter') : showEra(i); });
  b.addEventListener('click', e => { eraHook ? eraHook(i, e.pointerType === 'mouse' ? 'enter' : 'tap') : showEra(i); });
  b.addEventListener('focus', () => { eraHook ? eraHook(i, 'enter') : showEra(i); });
});
$('#erasRail').addEventListener('pointerleave', () => { eraHook ? eraHook(-1, 'leave') : showEra(ERAS.length - 1); });

let gl = null;
try { gl = initGL(); } catch (err) { console.warn('WebGL off', err); $('#gl').style.display = 'none'; }

function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function makeShapes(N) {
  const R = rng(7), g = () => (R() + R() + R() - 1.5) / 1.5;
  const unit = () => { const u = R() * 2 - 1, th = R() * Math.PI * 2, s = Math.sqrt(1 - u * u); return [s * Math.cos(th), u, s * Math.sin(th)]; };
  const orb = new Float32Array(N * 3), neuron = new Float32Array(N * 3), agent = new Float32Array(N * 3), net = new Float32Array(N * 3);
  const key = new Float32Array(N);
  const put = (a, i, x, y, z) => { a[i * 3] = x; a[i * 3 + 1] = y; a[i * 3 + 2] = z; };
  // logo: D1 Keystone, sampled as a thick extruded mark (64-unit artboard, y down)
  const K = 1.75 / 32, cx = 32, cy = 34.5, hw = 2.75;
  const W = (x, y) => [(x - cx) * K, -(y - cy) * K];
  const polys = [[[8, 17], [19, 28], [19, 43], [29, 53]], [[56, 17], [45, 28], [45, 43], [35, 53]], [[17, 9], [27, 19], [27, 40]], [[47, 9], [37, 19], [37, 40]]];
  const lsegs = []; polys.forEach(pl => { for (let j = 0; j < pl.length - 1; j++) lsegs.push([pl[j], pl[j + 1], Math.hypot(pl[j + 1][0] - pl[j][0], pl[j + 1][1] - pl[j][1])]); });
  const totLen = lsegs.reduce((a, q) => a + q[2], 0);
  const pickSeg = () => { let r = R() * totLen; for (const q of lsegs) { if ((r -= q[2]) <= 0) return q; } return lsegs[lsegs.length - 1]; };
  for (let i = 0; i < N; i++) {
    if (i < N * 0.86) {
      const [a, b, L] = pickSeg(), t = R(), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L;
      const edge = R() < 0.45, off = edge ? (R() < 0.5 ? -hw : hw) : (R() * 2 - 1) * hw;
      const px = a[0] + (b[0] - a[0]) * t + nx * off, py = a[1] + (b[1] - a[1]) * t + ny * off;
      const [x, y] = W(px, py), z = (edge ? (R() * 2 - 1) : (R() < 0.5 ? -1 : 1)) * 0.16;
      put(orb, i, x, y, z);
    } else {
      let dx, dy; do { dx = R() * 10 - 5; dy = R() * 10 - 5; } while (Math.abs(dx) + Math.abs(dy) > 5);
      const [x, y] = W(32 + dx, 55 + dy); put(orb, i, x, y, (R() * 2 - 1) * 0.2); key[i] = 1;
    }
  }
  // neuron: soma + branching dendrites + axon
  const segs = [];
  const grow = (p, dir, steps, len, depth) => {
    let c = p.slice(), d = dir.slice();
    for (let s = 0; s < steps; s++) {
      const n = unit(); d = [d[0] + n[0] * 0.45, d[1] + n[1] * 0.45, d[2] + n[2] * 0.45]; const l = Math.hypot(...d); d = d.map(v => v / l);
      const nx = [c[0] + d[0] * len, c[1] + d[1] * len, c[2] + d[2] * len]; segs.push([c, nx, depth]); c = nx;
      if (depth < 2 && (s === 4 || s === 9)) grow(c, d, steps - s - 2, len * 0.8, depth + 1);
    }
  };
  for (let b = 0; b < 8; b++) { const d = unit(); if (d[0] < -0.4) d[0] *= -1; grow([d[0] * 0.32 + 0.7, d[1] * 0.32, d[2] * 0.32], d, 14, 0.1, 0); }
  for (let i = 0; i < N; i++) {
    const k = i / N;
    if (k < 0.18) { const [x, y, z] = unit(), r = 0.34 + g() * 0.03; put(neuron, i, x * r + 0.7, y * r, z * r); }
    else if (k < 0.72) { const [a, b, dep] = segs[Math.floor(R() * segs.length)], t = R(), j = 0.035 / (dep + 1); put(neuron, i, a[0] + (b[0] - a[0]) * t + g() * j, a[1] + (b[1] - a[1]) * t + g() * j, a[2] + (b[2] - a[2]) * t + g() * j); }
    else { const t = R(), x = 0.4 - t * 2.9, y = Math.sin(t * 4) * 0.22, z = Math.cos(t * 3) * 0.12, j = t > 0.92 ? 0.18 : 0.05; put(neuron, i, x + g() * j, y + g() * j, z + g() * j); }
  }
  // agent bust with halo
  for (let i = 0; i < N; i++) {
    const k = i / N; const [x, y, z] = unit();
    if (k < 0.3) put(agent, i, x * 0.46, 0.98 + y * 0.56, z * 0.5);
    else if (k < 0.35) { const th = R() * Math.PI * 2, h = R(); put(agent, i, Math.cos(th) * 0.17, 0.2 + h * 0.3, Math.sin(th) * 0.17); }
    else if (k < 0.85) { let p; do { p = unit(); } while (p[1] < -0.55); put(agent, i, p[0] * 1.2, -0.5 + p[1] * 0.8, p[2] * 0.55); }
    else if (k < 0.93) { const th = R() * Math.PI * 2, r = 0.82 + g() * 0.02; put(agent, i, Math.cos(th) * r, 1.0 + Math.sin(th) * r * 0.18, Math.sin(th) * r * 0.5 - 0.05); }
    else { const th = R() * Math.PI * 1 - Math.PI * 0.5; put(agent, i, Math.sin(th) * 0.4, 1.02 + g() * 0.025, Math.cos(th) * 0.47 + 0.02); }
  }
  // network
  const nodes = []; for (let n = 0; n < 46; n++) { const [x, y, z] = unit(), r = 1.0 + R() * 0.8; nodes.push([x * r * 1.15, y * r * 0.9, z * r]); }
  const edges = []; nodes.forEach((a, i) => nodes.map((b, j) => [j, Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])]).filter(e => e[0] > i).sort((p, q) => p[1] - q[1]).slice(0, 3).forEach(e => edges.push([a, nodes[e[0]]])));
  for (let i = 0; i < N; i++) {
    if (i < N * 0.38) { const c = nodes[i % nodes.length], s = 0.05 + (i % 7 === 0 ? 0.06 : 0); put(net, i, c[0] + g() * s, c[1] + g() * s, c[2] + g() * s); }
    else { const [a, b] = edges[Math.floor(R() * edges.length)], t = R(); put(net, i, a[0] + (b[0] - a[0]) * t + g() * 0.008, a[1] + (b[1] - a[1]) * t + g() * 0.008, a[2] + (b[2] - a[2]) * t + g() * 0.008); }
  }
  return [orb, neuron, agent, net, key];
}

function initGL() {
  /* v10: one liquid-metal figure for the whole site (raymarched SDF). It morphs between the
     YugONE mark, a neuron, an AI agent, a network and one shape per automation card. */
  const canvas = $('#gl');
  const dbg = /debug/.test(location.search) ? { n: 0, err: [] } : null;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  let pr = Math.min(devicePixelRatio || 1, 2);
  renderer.setPixelRatio(pr); renderer.setSize(innerWidth, innerHeight);
  if (dbg) renderer.debug.onShaderError = (g, prog, vs, fs) => { dbg.err.push((g.getShaderInfoLog(vs) || '') + (g.getShaderInfoLog(fs) || '') + (g.getProgramInfoLog(prog) || '')); };
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 50); camera.position.z = 6.4;
  const uniforms = { uIntro: { value: 0 }, uBase: { value: new THREE.Color(cssVar('--p-base', '#16181D')) }, uHot: { value: new THREE.Color(cssVar('--p-hot', '#0B9AA1')) } };
  const jU = { uTime: { value: 0 }, uJelly: { value: 0 }, uIntro: uniforms.uIntro, uPoke: { value: new THREE.Vector2() }, uSquash: { value: 0 }, uRot: { value: 0 }, uPitch: { value: 0 }, uDark: { value: 0 },
    uSA: { value: 12 }, uSB: { value: 12 }, uMix: { value: 0 }, uWob: { value: 0 }, uArm: { value: 0 },
    uA: uniforms.uHot, uB: uniforms.uBase, uC: { value: new THREE.Color(cssVar('--bg', '#EEF1F5')) } };
  // compute pass: positions of all particles, written to a float texture each frame
  const TS = isMobile ? 96 : 128, NP = TS * TS;
  // plain 8-bit targets work on every GPU (float targets are missing on some laptops); each coordinate is packed into two channels
  const rtOpt = { type: THREE.UnsignedByteType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false, stencilBuffer: false, generateMipmaps: false };
  const rtA = new THREE.WebGLRenderTarget(TS, TS, rtOpt), rtB = new THREE.WebGLRenderTarget(TS, TS, rtOpt);
  jU.uPass = { value: 0 };
  const cMat = new THREE.ShaderMaterial({ uniforms: jU, depthTest: false, depthWrite: false,
    vertexShader: `void main(){ gl_Position = vec4(position.xy, 0., 1.); }`,
    fragmentShader: `
      precision highp float;
      uniform float uTime, uJelly, uIntro, uSquash, uRot, uPitch, uDark, uSA, uSB, uMix, uWob, uArm, uPass; uniform vec2 uPoke; uniform vec3 uA, uB, uC;
      mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
      float smin(float a, float b, float k){ float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
      float smax(float a, float b, float k){ return -smin(-a, -b, k); }
      float sdRBox(vec3 p, vec3 b, float r){ vec3 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.) - r; }
      float sdCap(vec3 p, vec3 a, vec3 b, float r){ vec3 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.); return length(pa - ba * h) - r; }
      float sdRCyl(vec3 p, float r, float h, float rr){ vec2 d = vec2(length(p.xz) - r + rr, abs(p.y) - h + rr); return min(max(d.x, d.y), 0.) + length(max(d, 0.)) - rr; }
      float keystone(vec3 p){ vec3 q = p - vec3(0., -.41, 0.); q.xy = rot(.785398) * q.xy; return sdRBox(q, vec3(.07, .07, .062), .022); }
      float eyeD(vec3 p){ float bl = mix(1., .15, step(.965, fract(uTime * .31))); vec3 q = p - vec3(0., .21, .2); q.x = abs(q.x) - .1; q.y /= bl; return (length(q) - .055) * bl; }
      // glowing parts: computer screen, the data packet on the globe's orbit, the phone screen
      float screenD(float id, vec3 p){
        if (id < 13.5) return sdRBox(p - vec3(0., .12, .215), vec3(.345, .235, .02), .05);
        if (id < 14.5) { vec3 o = p; o.yz = rot(.5) * o.yz; o.xy = rot(-.3) * o.xy; float a = uTime * 1.4; return length(o - vec3(cos(a) * .56, 0., sin(a) * .56)) - .055; }
        vec3 q = p; q.xy = rot(-.1) * q.xy; return sdRBox(q - vec3(0., .01, .052), vec3(.215, .405, .012), .04);
      }
      float sandD(vec3 p){
        float t = fract(uTime * .12);
        float top = max(length(p - vec3(0., .16, 0.)) - .2, p.y - (.32 - t * .14));
        top = max(top, -p.y + .05);
        float pile = max(length(p - vec3(0., -.62, 0.)) - (.3 + t * .05), -p.y - .46);
        float stream = sdCap(p, vec3(0., .05, 0.), vec3(0., -.36, 0.), .01);
        return min(min(top, pile), stream);
      }
      float layerTop(vec3 p){ vec3 q = p; q.yz = rot(-.55) * q.yz; q.xz = rot(.785398) * q.xz; return sdRBox(q - vec3(0., .22 + .03 * sin(uTime * 1.3), 0.), vec3(.36, .035, .36), .06); }
      float accD(float id, vec3 p){
        if (id > 15.5 && id < 16.5) return sandD(p);
        if (id > 16.5) return layerTop(p);
        if (id > 7.5 && id < 8.5) return keystone(p);
        if (id > 11.5 && id < 12.5) return eyeD(p);
        if (id > 12.5 && id < 15.5) return screenD(id, p);
        return 9.;
      }
      float shape(float id, vec3 p){
        float d = 1.;
        if (id < .5) { // chat bubble (WhatsApp)
          d = sdRBox(p - vec3(0., .06, 0.), vec3(.52, .36, .13), .13);
          d = smin(d, sdCap(p, vec3(-.26, -.22, 0.), vec3(-.44, -.5, 0.), .07), .1);
          float dots = min(min(length(p - vec3(-.2, .06, .15)), length(p - vec3(0., .06, .15))), length(p - vec3(.2, .06, .15))) - .065;
          d = smax(d, -dots, .03);
        } else if (id < 1.5) { // microphone (voice agents)
          d = sdCap(p, vec3(0., .12, 0.), vec3(0., .4, 0.), .19);
          vec3 tp = p - vec3(0., .2, 0.); float arc = length(vec2(length(tp.xy) - .31, tp.z)) - .035; arc = max(arc, tp.y - .02);
          d = smin(d, arc, .02);
          d = smin(d, sdCap(p, vec3(0., -.12, 0.), vec3(0., -.42, 0.), .035), .02);
          d = smin(d, sdRBox(p - vec3(0., -.46, 0.), vec3(.22, .03, .13), .03), .04);
        } else if (id < 2.5) { // magnet (lead capture)
          vec3 tp = p - vec3(0., -.02, 0.); float u = length(vec2(length(tp.xy) - .3, tp.z)) - .12; u = max(u, tp.y);
          float legs = min(sdRBox(p - vec3(-.3, .2, 0.), vec3(.12, .22, .12), .03), sdRBox(p - vec3(.3, .2, 0.), vec3(.12, .22, .12), .03));
          d = smin(u, legs, .02);
          d = smax(d, -(abs(p.y - .32) - .025), .01);
        } else if (id < 3.5) { // robot head (support chatbot)
          d = sdRBox(p - vec3(0., -.06, 0.), vec3(.42, .31, .28), .13);
          float eyes = min(length(p - vec3(-.16, -.02, .3)), length(p - vec3(.16, -.02, .3))) - .085;
          d = smax(d, -eyes, .03);
          d = smin(d, sdCap(p, vec3(0., .24, 0.), vec3(0., .46, 0.), .025), .03);
          d = smin(d, length(p - vec3(0., .5, 0.)) - .07, .03);
          d = smin(d, min(sdCap(p, vec3(-.43, -.06, 0.), vec3(-.5, -.06, 0.), .07), sdCap(p, vec3(.43, -.06, 0.), vec3(.5, -.06, 0.), .07)), .03);
        } else if (id < 4.5) { // database (CRM)
          d = sdRCyl(p - vec3(0., .27, 0.), .42, .1, .05);
          d = smin(d, sdRCyl(p, .42, .1, .05), .025);
          d = smin(d, sdRCyl(p + vec3(0., .27, 0.), .42, .1, .05), .025);
        } else if (id < 5.5) { // document
          vec3 q = p; q.xy = rot(-.12) * q.xy;
          d = sdRBox(q, vec3(.36, .48, .04), .035);
          float ln = 1.;
          for (int i = 0; i < 4; i++) { ln = min(ln, sdRBox(q - vec3(-.03 + (i == 3 ? -.06 : 0.), .24 - float(i) * .15, .045), vec3(i == 3 ? .16 : .22, .022, .02), .01)); }
          d = smax(d, -ln, .015);
        } else if (id < 6.5) { // light bulb (knowledge)
          d = length(p - vec3(0., .13, 0.)) - .34;
          d = smin(d, sdRCyl(p - vec3(0., -.27, 0.), .15, .12, .03), .08);
          d = smax(d, -(length(vec2(length(p.xz) - .16, p.y + .25)) - .018), .01);
          d = smax(d, -(length(vec2(length(p.xz) - .16, p.y + .33)) - .018), .01);
        } else if (id < 7.5) { // gear (workflow)
          vec3 q = p; q.xy = rot(uTime * .35) * q.xy;
          float a = atan(q.y, q.x), r = length(q.xy);
          float ro = .38 + .08 * smoothstep(-.25, .25, cos(a * 8.));
          d = (max(max(r - ro, .13 - r), abs(q.z) - .09) - .02) * .8;
        } else if (id < 8.5) { // YugONE keystone mark
          vec3 q = vec3(-abs(p.x), p.y, p.z); float r = .058;
          d = sdCap(q, vec3(-.469, .332, 0.), vec3(-.254, .117, 0.), r);
          d = min(d, sdCap(q, vec3(-.254, .117, 0.), vec3(-.254, -.176, 0.), r));
          d = min(d, sdCap(q, vec3(-.254, -.176, 0.), vec3(-.059, -.371, 0.), r));
          d = min(d, sdCap(q, vec3(-.293, .488, 0.), vec3(-.098, .293, 0.), r));
          d = min(d, sdCap(q, vec3(-.098, .293, 0.), vec3(-.098, -.117, 0.), r));
          d = min(d, keystone(p));
        } else if (id < 9.5) { // neuron
          d = length(p) - .24;
          vec3 e1 = vec3(.6, .32, .08), e2 = vec3(-.56, .4, -.1), e3 = vec3(.12, -.62, .18), e4 = vec3(-.42, -.44, -.2), e5 = vec3(.3, .56, -.3), e6 = vec3(-.05, .1, .6);
          float br = sdCap(p, vec3(0.), e1, .04);
          br = min(br, sdCap(p, vec3(0.), e2, .04)); br = min(br, sdCap(p, vec3(0.), e3, .04));
          br = min(br, sdCap(p, vec3(0.), e4, .035)); br = min(br, sdCap(p, vec3(0.), e5, .035)); br = min(br, sdCap(p, vec3(0.), e6, .035));
          float tips = min(min(length(p - e1), length(p - e2)), min(length(p - e3), length(p - e4))) - .065;
          tips = min(tips, min(length(p - e5), length(p - e6)) - .055);
          d = smin(d, smin(br, tips, .05), .14);
        } else if (id < 10.5) { // AI agent
          float head = length(p - vec3(0., .43, 0.)) - .235;
          float body = sdRBox(p - vec3(0., -.34, 0.), vec3(.42, .3, .28), .26);
          body = max(body, -(p.y + .62));
          d = smin(head, body, .09);
          vec3 tp = p - vec3(0., .45, 0.); tp.yz = rot(.42) * tp.yz; tp.xy = rot(-.22) * tp.xy;
          d = smin(d, length(vec2(length(tp.xz) - .38, tp.y)) - .022, .04);
        } else if (id < 11.5) { // network
          vec3 n1 = vec3(.46, .3, .1), n2 = vec3(-.44, .34, -.1), n3 = vec3(.4, -.38, -.15), n4 = vec3(-.36, -.4, .15), n5 = vec3(.02, .56, -.2);
          d = length(p) - .15;
          d = min(d, min(min(length(p - n1), length(p - n2)), min(length(p - n3), length(p - n4))) - .1);
          d = min(d, length(p - n5) - .08);
          float l = sdCap(p, vec3(0.), n1, .026);
          l = min(l, sdCap(p, vec3(0.), n2, .026)); l = min(l, sdCap(p, vec3(0.), n3, .026)); l = min(l, sdCap(p, vec3(0.), n4, .026));
          l = min(l, sdCap(p, n1, n5, .02)); l = min(l, sdCap(p, n2, n5, .02)); l = min(l, sdCap(p, n3, n4, .02)); l = min(l, sdCap(p, n1, n3, .02));
          d = smin(d, l, .05);
        } else if (id < 12.5) { // little robot (the AI era, and the hero's default)
          float head = sdRBox(p - vec3(0., .2, 0.), vec3(.34, .25, .26), .14);
          head = smax(head, -sdRBox(p - vec3(0., .2, .25), vec3(.25, .12, .06), .07), .02);
          d = min(head, eyeD(p));
          d = smin(d, sdCap(p, vec3(0., .44, 0.), vec3(0., .58, 0.), .022), .03);
          d = smin(d, length(p - vec3(0., .62, 0.)) - .05, .02);
          d = smin(d, sdRBox(p - vec3(0., -.27, 0.), vec3(.2, .16, .16), .1), .06);
          float sw = sin(uTime * 2.6) * .08 + uArm * .3;
          d = smin(d, sdCap(p, vec3(-.22, -.2, 0.), vec3(-.36 - uArm * .12, -.42 + sw, .04), .045), .04);
          d = smin(d, sdCap(p, vec3(.22, -.2, 0.), vec3(.36, -.42 - sin(uTime * 2.6) * .08, .04), .045), .04);
        } else if (id < 13.5) { // computer (1950s)
          d = sdRBox(p - vec3(0., .1, 0.), vec3(.48, .36, .26), .1);
          d = smax(d, -sdRBox(p - vec3(0., .12, .27), vec3(.36, .25, .07), .06), .02);
          d = min(d, screenD(13., p));
          d = smin(d, sdRBox(p - vec3(0., -.33, -.02), vec3(.09, .1, .08), .03), .04);
          d = smin(d, sdRBox(p - vec3(0., -.45, .02), vec3(.32, .035, .19), .03), .04);
        } else if (id < 14.5) { // globe (internet, 1990s)
          vec3 q = p; q.xz = rot(uTime * .5) * q.xz;
          d = length(q) - .38;
          float g = abs(q.y) - .012;
          g = min(g, abs(abs(q.y) - .2) - .012);
          g = min(g, abs(q.x) - .012); g = min(g, abs(dot(q.xz, vec2(.5, .866))) - .012); g = min(g, abs(dot(q.xz, vec2(-.5, .866))) - .012);
          d = smax(d, -max(g, .33 - length(q)), .012);
          vec3 o = p; o.yz = rot(.5) * o.yz; o.xy = rot(-.3) * o.xy;
          d = min(d, length(vec2(length(o.xz) - .56, o.y)) - .02);
          d = min(d, screenD(14., p));
        } else if (id < 15.5) { // phone (mobile, 2007)
          vec3 q = p; q.xy = rot(-.1) * q.xy;
          d = sdRBox(q, vec3(.27, .5, .07), .08);
          d = smax(d, -sdRBox(q - vec3(0., .01, .075), vec3(.22, .41, .03), .045), .015);
          d = min(d, screenD(15., p));
          d = smax(d, -(length(q - vec3(0., .455, .07)) - .018), .008);
        } else if (id < 16.5) { // hourglass: Yug means era (time, and the sand of each era)
          float r = length(p.xz);
          float up = length((p - vec3(0., .25, 0.)) / vec3(.3, .23, .3)) - 1., dn = length((p - vec3(0., -.25, 0.)) / vec3(.3, .23, .3)) - 1.;
          float glass = smin(min(up, dn) * .23, length(vec2(r - .03, max(abs(p.y) - .05, 0.))), .05);
          d = abs(glass) - .01;   // a thin glass shell, so the sand inside shows through
          d = min(d, sdRCyl(p - vec3(0., .52, 0.), .3, .03, .02));
          d = min(d, sdRCyl(p + vec3(0., .52, 0.), .3, .03, .02));
          d = min(d, sandD(p));
        } else { // three stacked layers: three divisions, one team
          vec3 q = p; q.yz = rot(-.55) * q.yz; q.xz = rot(.785398) * q.xz;
          d = sdRBox(q - vec3(0., -.22, 0.), vec3(.36, .035, .36), .06);
          d = min(d, sdRBox(q, vec3(.36, .035, .36), .06));
          d = min(d, layerTop(p));
        }
        return d;
      }
      float map(vec3 p){
        float w = smoothstep(-.8, .8, p.y);
        p.xy -= uPoke * w * w;
        p.y /= (1. - uSquash); p.xz /= (1. + uSquash * .6);
        p.yz = rot(uPitch) * p.yz;
        p.xz = rot(uRot) * p.xz;
        float wob = .006 + uWob * .045 + (1. - uIntro) * .06;
        p += wob * sin(p.yzx * 4. + uTime * vec3(1.6, 1.2, 1.8));
        // one shape() call site keeps the shader small; the second shape is only evaluated while morphing
        int nS = abs(uMix) > .001 ? 2 : 1; float d = 0.;
        for (int j = 0; j < 2; j++){ if (j >= nS) break; float w = nS == 1 ? 1. : (j == 0 ? 1. - uMix : uMix); d += w * shape(j == 0 ? uSA : uSB, p); }
        d += (1. - uIntro) * (.3 + .16 * sin(p.x * 9. + uTime) * sin(p.y * 8. - uTime * 1.3) * sin(p.z * 7. + uTime * .7));
        return d;
      }
      vec3 xf(vec3 p){
        float w = smoothstep(-.8, .8, p.y);
        p.xy -= uPoke * w * w; p.y /= (1. - uSquash); p.xz /= (1. + uSquash * .6);
        p.yz = rot(uPitch) * p.yz; p.xz = rot(uRot) * p.xz;
        return p;
      }
      vec3 nrm(vec3 p){ vec2 e = vec2(.002, 0.); return normalize(vec3(map(p + e.xyy) - map(p - e.xyy), map(p + e.yxy) - map(p - e.yxy), map(p + e.yyx) - map(p - e.yyx))); }

      // particles: every texel is one particle. Its fixed random seed is pulled onto the surface of the current
      // (morphing, wobbling, rotating) shape with a few Newton steps, so the cloud always takes the shape's form.
      vec3 h3(vec2 q){ vec3 p3 = fract(vec3(q.xyx) * vec3(.1031, .1030, .0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yzz) * p3.zyx); }
      vec2 enc(float v){ float t = clamp((v + 1.2) / 2.4, 0., 1.) * 255.; return vec2(floor(t) / 255., fract(t)); }
      void main(){
        vec2 f = floor(gl_FragCoord.xy);
        vec3 p = (h3(f + 3.7) * 2. - 1.) * vec3(.78, .78, .62);
        int Z = min(int(uTime), 0);   // keeps the loops from being unrolled (big shaders compile slowly or fail on some GPUs)
        float d = 1.; vec3 n = vec3(0., 0., 1.);
        for (int i = Z; i < 8; i++){
          // 4 taps give both the distance and the surface direction, with a single map() call site
          vec3 g = vec3(0.); float sm = 0.;
          for (int k = Z; k < 4; k++){ vec3 e = .5773 * (2. * vec3(float(((k + 3) >> 1) & 1), float((k >> 1) & 1), float(k & 1)) - 1.); float v = map(p + e * .002); g += e * v; sm += v; }
          d = sm * .25; n = normalize(g + 1e-7);
          if (abs(d) < .0008) break;
          p -= n * d;
        }
        float lum = (.35 + .65 * max(dot(n, normalize(vec3(.4, .75, .55))), 0.)) * (.25 + .75 * smoothstep(-.35, .55, n.z));
        vec3 px = xf(p); float wA = clamp(1. - uMix, 0., 1.), wB = clamp(uMix, 0., 1.);
        float kk = 0.;
        if (wA > .01) kk += step(accD(uSA, px), .03) * wA;
        if (wB > .01) kk += step(accD(uSB, px), .03) * wB;
        float flag = abs(d) > .03 ? 0. : (kk > .5 ? 1. : .5);
        gl_FragColor = uPass < .5 ? vec4(enc(p.x), enc(p.y)) : vec4(enc(p.z), clamp(lum, 0., 1.), flag);
      }`
  });
  const cScene = new THREE.Scene(), cCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const cQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), cMat); cQuad.frustumCulled = false; cScene.add(cQuad);
  // the particles themselves
  const pU = { uPosA: { value: rtA.texture }, uPosB: { value: rtB.texture }, uTime: jU.uTime, uWob: jU.uWob, uIntro: uniforms.uIntro, uJelly: jU.uJelly, uDark: jU.uDark, uA: uniforms.uHot, uB: uniforms.uBase,
    uSize: { value: 10 }, uPR: { value: pr }, uMouse: { value: state.mouse } };
  const ref = new Float32Array(NP * 2), aR = new Float32Array(NP), pos0 = new Float32Array(NP * 3);
  { const R = rng(7); for (let i = 0; i < NP; i++) { ref[i * 2] = (i % TS + 0.5) / TS; ref[i * 2 + 1] = (Math.floor(i / TS) + 0.5) / TS; aR[i] = R(); } }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos0, 3)); pGeo.setAttribute('ref', new THREE.BufferAttribute(ref, 2)); pGeo.setAttribute('aR', new THREE.BufferAttribute(aR, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: pU, transparent: true, depthWrite: false, depthTest: false, blending: THREE.NormalBlending,
    vertexShader: `
      uniform sampler2D uPosA, uPosB; uniform float uTime, uWob, uIntro, uSize, uPR, uDark; uniform vec3 uA, uB, uMouse;
      attribute vec2 ref; attribute float aR;
      varying float vA; varying vec3 vC;
      void main(){
        vec4 a = texture2D(uPosA, ref), b = texture2D(uPosB, ref);
        if (b.w < .25) { gl_Position = vec4(3., 3., 3., 1.); gl_PointSize = 0.; vA = 0.; vC = uB; return; }
        float acc = step(.75, b.w), lum = b.z;
        vec3 p = (vec3(floor(a.x * 255. + .5) + a.y, floor(a.z * 255. + .5) + a.w, floor(b.x * 255. + .5) + b.y) / 255.) * 2.4 - 1.2;
        vec3 n = vec3(sin(p.y * 7.1 + uTime * .9 + aR * 6.28), sin(p.z * 6.3 + uTime * .7 + aR * 3.1), sin(p.x * 6.7 + uTime * .8 + aR * 2.));
        float dust = step(.965, aR);
        p += n * (.006 + dust * .1 + uWob * .17 * (.25 + aR) + (1. - uIntro) * 1.2 * aR);
        p *= 1. + dust * .25;
        vec4 wp = modelMatrix * vec4(p, 1.);
        vec2 dm = wp.xy - uMouse.xy; float dist = length(dm);
        wp.xy += normalize(dm + 1e-4) * smoothstep(.55, 0., dist) * .12;
        vec4 mv = viewMatrix * wp;
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * uPR * (.45 + aR * .85) * (1. + acc * .35) / -mv.z;
        vA = (.34 + .66 * lum) * (1. - dust * .5) * uIntro * mix(1.15, .9, uDark);
        float hot = clamp(acc + step(.9, aR) * (1. - dust) * .7 + uWob * .25, 0., 1.);
        vC = mix(uB, uA, hot);
        vA *= 1. + acc * .5;
      }`,
    fragmentShader: `
      uniform float uJelly; varying float vA; varying vec3 vC;
      void main(){
        float d = length(gl_PointCoord - .5);
        float s = smoothstep(.5, .0, d);
        gl_FragColor = vec4(vC, clamp(s * s * vA * clamp(uJelly, 0., 1.), 0., 1.));
      }`
  });
  const pts = new THREE.Points(pGeo, mat); pts.frustumCulled = false; pts.scale.setScalar(0.5);
  const jelly = new THREE.Group(); jelly.add(pts);
  scene.add(jelly);

  const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), ndc = new THREE.Vector2(), hit = new THREE.Vector3();
  addEventListener('pointermove', e => {
    ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera);
    if (ray.ray.intersectPlane(plane, hit)) gsap.to(state.mouse, { x: hit.x, y: hit.y, duration: 0.6, ease: 'power3' });
  });
  addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
  const ptr = { x: 0, y: 0 };
  addEventListener('pointermove', e => { gsap.to(ptr, { x: e.clientX / innerWidth * 2 - 1, y: e.clientY / innerHeight * 2 - 1, duration: 1.2, ease: 'power3' }); });
  let sy = 0, lastS = 0; addEventListener('scroll', () => { sy = window.scrollY; }, { passive: true });

  /* drag to rotate, within limits (mouse only, and only on the figure, so text selection and touch scrolling still work) */
  const S = () => state.scale * 4.2;
  const orbit = { yaw: 0, pitch: 0, drag: null };
  addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.target.closest('a,button,input,textarea')) return;
    if (Math.hypot(state.mouse.x - state.x - (hero ? hero.rx : 0), state.mouse.y - state.y - (hero ? hero.ry : 0)) > S() * 0.32) return;
    orbit.drag = { x: e.clientX, y: e.clientY, yaw: orbit.yaw, pitch: orbit.pitch }; document.documentElement.classList.add('grabbing');
  });
  addEventListener('pointermove', e => { const g = orbit.drag; if (!g) return; orbit.yaw = Math.max(-0.5, Math.min(0.5, g.yaw + (e.clientX - g.x) * 0.005)); orbit.pitch = Math.max(-0.25, Math.min(0.25, g.pitch + (e.clientY - g.y) * 0.004)); });
  addEventListener('pointerup', () => { orbit.drag = null; document.documentElement.classList.remove('grabbing'); });

  /* shape morphing: scenes and cards set a target; we blend from the current shape to it */
  const sh = { cur: 12, target: 12, mix: 0, tw: null };
  const goShape = id => {
    if (id === sh.target) return;
    if (sh.tw) { sh.tw.kill(); sh.cur = sh.mix > 0.5 ? sh.target : sh.cur; }
    sh.target = id; sh.mix = 0;
    sh.tw = gsap.to(sh, { mix: 1, duration: reduce ? 0 : 1.8, ease: 'elastic.out(1, 0.42)', onComplete: () => { sh.cur = id; sh.mix = 0; sh.tw = null; } });
    jS.sv += 0.045;
  };
  /* hero: a tiny robot plays with the page (tips a letter over, kicks the era chips, tilts the clock, sits on "One"),
     and every so often walks back to the middle and morphs through the eras of technology */
  const ROBOT_S = isMobile ? 0.6 : 0.44, SHOW_S = isMobile ? 0.76 : 0.78;
  // on phones the robot lives in the empty stage under the title, so it never covers the headline
  const homeY = () => {
    const st = isMobile && $('.hero-stage'); if (!st) return 0;
    const r = st.getBoundingClientRect(), cy = r.top + window.scrollY + r.height / 2;
    return -(cy / innerHeight * 2 - 1) * Math.tan(21 * Math.PI / 180) * 6.0 - state.y;
  };
  const hero = { mode: 'init', run: 0, shape: 12, rx: 0, ry: homeY(), rs: ROBOT_S, hy: 0, arm: 0, face: 0, walking: false, busy: false, over: false, hopT: 0, vx: 0, pfx: null, lean: 0, chars: null, frame: 0, touched: new Set() };
  const onHero = () => sy < innerHeight * 0.45 && state.morph < 0.5;
  const HH = () => Math.tan(21 * Math.PI / 180) * 6.0;
  const toWorld = (sx, sy) => { const h = HH(), w = h * innerWidth / innerHeight; return [(sx / innerWidth * 2 - 1) * w, -(sy / innerHeight * 2 - 1) * h]; };
  const toScreen = (wx, wy) => { const h = HH(), w = h * innerWidth / innerHeight; return [(wx / w + 1) / 2 * innerWidth, (1 - wy / h) / 2 * innerHeight]; };
  const ppw = () => innerHeight / (2 * HH());                 // screen pixels per world unit
  const unitPx = (rs = ROBOT_S) => S() * rs / 2 * ppw();       // screen pixels per shape unit (robot is ~1.1 units tall)
  const wait = s => new Promise(r => gsap.delayedCall(s, r));
  const to = (o, v) => new Promise(r => gsap.to(o, { ...v, onComplete: r }));
  const alive = tok => tok === hero.run && hero.mode === 'on';
  const touch = (...els) => els.forEach(el => el && hero.touched.add(el));
  const restore = (dur = 0.6) => { if (hero.touched.size) gsap.to([...hero.touched], { x: 0, y: 0, rotation: 0, scaleX: 1, scaleY: 1, duration: dur, ease: 'power3.out', overwrite: true }); hero.touched.clear(); };
  function walkTo(sx, sy, tok, rs = ROBOT_S) {
    const m = unitPx(rs) * 0.5 + 6;   // keep the whole figure on screen
    sx = Math.max(m, Math.min(innerWidth - m - (isMobile ? 0 : 60), sx)); sy = Math.max(m + 60, Math.min(innerHeight - m, sy));
    const [wx, wy] = toWorld(sx, sy), tx = wx - state.x, ty = wy - state.y;
    const dist = Math.hypot(tx - hero.rx, ty - hero.ry);
    hero.walking = dist > 0.05;
    return to(hero, { rx: tx, ry: ty, rs, duration: Math.min(2.4, 0.6 + dist * 0.5), ease: 'sine.inOut' }).then(() => { hero.walking = false; });
  }
  const homeXY = () => toScreen(state.x, state.y + homeY());
  const scramble = el => { if (!el) return; const orig = el.textContent, g = '01#%&?<>/'; let n = 0; const id = setInterval(() => { el.textContent = orig.replace(/[0-9]/g, () => g[Math.floor(Math.random() * g.length)]); if (++n > 9) { clearInterval(id); el.textContent = orig; } }, 70); };
  const ACTS = {
    async tip(tok) {          // punches the "e" of One so it tips over onto the "n", then puts it back
      const cs = $$('.hero-title .serif .ch'), e = cs[cs.length - 1], n = cs[cs.length - 2]; if (!e) return;
      const r = e.getBoundingClientRect(), u = unitPx();
      await walkTo(r.right + u * 0.5, r.top + r.height * 0.6, tok); if (!alive(tok)) return;
      await to(hero, { rx: hero.rx + 0.14, arm: 1, duration: 0.4, ease: 'power2.out' }); if (!alive(tok)) return;
      await to(hero, { rx: hero.rx - 0.24, duration: 0.13, ease: 'power3.in' }); if (!alive(tok)) return;
      jS.vx += 0.14; jS.sv += 0.05; touch(e, n);
      gsap.to(e, { rotation: -24, transformOrigin: '0% 100%', duration: 0.6, ease: 'bounce.out' });
      gsap.to(n, { rotation: -5, transformOrigin: '0% 100%', duration: 0.6, delay: 0.1, ease: 'elastic.out(1, 0.4)' });
      await to(hero, { arm: 0, rx: hero.rx + 0.12, duration: 0.6, ease: 'power2.out' });
      await wait(2); if (!alive(tok)) return;
      await to(hero, { rx: hero.rx - 0.1, arm: 0.8, duration: 0.35, ease: 'power2.out' }); if (!alive(tok)) return;   // oops, fix it
      gsap.to([e, n], { rotation: 0, duration: 1.3, ease: 'elastic.out(1.1, 0.35)' }); hero.touched.delete(e); hero.touched.delete(n);
      await to(hero, { arm: 0, rx: hero.rx + 0.1, duration: 0.45, ease: 'power2.out' });
    },
    async kick(tok) {         // jumps up and headbutts an era chip, which is left hanging crooked for a moment
      const bs = $$('#eras button').filter(b => { const r = b.getBoundingClientRect(); return r.width && r.left > innerWidth * (isMobile ? 0.2 : 0.42); });
      const b = bs[Math.floor(Math.random() * bs.length)]; if (!b) return;
      const r = b.getBoundingClientRect(), u = unitPx();
      await walkTo(r.left + r.width / 2, r.bottom + u * 0.95, tok); if (!alive(tok)) return;
      await to(hero, { hy: 0.06, duration: 0.18, ease: 'power1.in' });
      await to(hero, { hy: 0.32 * u / 160, duration: 0.2, ease: 'power2.out' }); if (!alive(tok)) return;
      touch(b); jS.sv += 0.09; jS.vy -= 0.06;
      const dir = Math.random() < 0.5 ? -1 : 1;
      gsap.timeline().to(b, { y: -24, rotation: 26 * dir, duration: 0.28, ease: 'power2.out' }).to(b, { y: 5, rotation: 11 * dir, duration: 0.9, ease: 'bounce.out' });
      await to(hero, { hy: 0, duration: 0.6, ease: 'bounce.out' }); if (!alive(tok)) return;
      await wait(1.6); if (!alive(tok)) return;
      gsap.to(b, { y: 0, rotation: 0, duration: 1.1, ease: 'elastic.out(1, 0.4)' }); hero.touched.delete(b);
      await wait(0.3);
    },
    async clock(tok) {        // lands on the clock, which tilts and glitches
      const c = $('.clock'); if (!c) return;
      const r = c.getBoundingClientRect(), u = unitPx();
      const cx = r.left + r.width * 0.5, land = r.top - u * 0.47;
      await walkTo(cx, land - 60, tok); if (!alive(tok)) return;
      await to(hero, { ry: hero.ry - 60 / ppw(), duration: 0.32, ease: 'power2.in' }); if (!alive(tok)) return;
      touch(c); jS.sv += 0.12;
      gsap.timeline().to(c, { rotation: 13, y: 5, transformOrigin: '0% 100%', duration: 0.22, ease: 'power2.out' }).to(c, { rotation: 0, y: 0, duration: 1.9, ease: 'elastic.out(1.2, 0.25)' });
      scramble($('#clock'));
      await to(hero, { arm: 1, duration: 0.35, ease: 'power2.out' });
      await to(hero, { arm: 0.25, duration: 0.3, repeat: 3, yoyo: true, ease: 'sine.inOut' }); if (!alive(tok)) return;
      await to(hero, { arm: 0, duration: 0.3 });
      hero.touched.delete(c);
    },
    async sit(tok) {          // drops onto the "O" of One and squashes it
      const o = $$('.hero-title .serif .ch')[0]; if (!o) return;
      const r = o.getBoundingClientRect(), u = unitPx();
      const top = r.top + r.height * 0.2, cx = r.left + r.width * 0.5;
      await walkTo(cx, top - u * 0.45 - 70, tok); if (!alive(tok)) return;
      await to(hero, { ry: hero.ry - 70 / ppw(), duration: 0.3, ease: 'power2.in' }); if (!alive(tok)) return;
      touch(o); jS.sv += 0.14;
      gsap.timeline().to(o, { scaleY: 0.86, scaleX: 1.05, transformOrigin: '50% 100%', duration: 0.16, ease: 'power2.out' }).to(o, { scaleY: 1, scaleX: 1, duration: 1.3, ease: 'elastic.out(1.2, 0.3)' });
      await wait(0.5); if (!alive(tok)) return;
      await to(hero, { arm: 1, duration: 0.35 });
      await to(hero, { arm: 0.3, duration: 0.28, repeat: 3, yoyo: true, ease: 'sine.inOut' }); if (!alive(tok)) return;
      await to(hero, { arm: 0, duration: 0.3 });
      hero.touched.delete(o);
    },
    async pull(tok) {         // grabs the rotating word and drags it, then lets go so it springs back
      const w = $('.hero-title .rot'); if (!w) return;
      const r = w.getBoundingClientRect(), u = unitPx();
      await walkTo(r.right + u * 0.42, r.top + r.height * 0.45, tok); if (!alive(tok)) return;
      await to(hero, { arm: 1, duration: 0.3, ease: 'power2.out' }); if (!alive(tok)) return;
      touch(w);
      gsap.to(w, { x: 38, rotation: 3, duration: 0.8, ease: 'power2.inOut' });
      await to(hero, { rx: hero.rx + 38 / ppw(), duration: 0.8, ease: 'power2.inOut' }); if (!alive(tok)) return;
      await wait(0.3); if (!alive(tok)) return;
      gsap.to(w, { x: 0, rotation: 0, duration: 1.3, ease: 'elastic.out(1.2, 0.3)' }); hero.touched.delete(w);
      jS.vx += 0.16; jS.sv += 0.06;
      await to(hero, { arm: 0, rx: hero.rx + 0.16, duration: 0.45, ease: 'power2.out' });
    }
  };
  function setEra(i) { hero.shape = ERAS[i].s; showEra(i); jS.sv += 0.04; }
  async function eraShow(tok) {
    const [hx, hy] = homeXY();
    await walkTo(hx, hy, tok, SHOW_S); if (!alive(tok)) return;
    for (let i = 0; i < ERAS.length; i++) { setEra(i); await wait(i === ERAS.length - 1 ? 1.2 : 1.7); if (!alive(tok)) return; }
    await to(hero, { rs: ROBOT_S, duration: 0.9, ease: 'back.out(2)' });
  }
  async function loop(tok, first) {
    await wait(0.6); if (!alive(tok)) return;
    const names = Object.keys(ACTS).filter(n => n !== 'clock' || $('.clock')); let last = '', plays = first;
    while (alive(tok)) {
      for (const a of plays) {
        hero.busy = true; await ACTS[a](tok); hero.busy = false; if (!alive(tok)) return;
        await wait(0.6 + Math.random() * 0.7); if (!alive(tok)) return;
      }
      await eraShow(tok); if (!alive(tok)) return;
      await wait(1);
      plays = []; while (plays.length < 2) { const a = names[Math.floor(Math.random() * names.length)]; if (a !== last) { plays.push(a); last = a; } }
    }
  }
  function startHero(first = ['tip']) {
    hero.mode = 'on'; hero.run++; hero.shape = 12; showEra(ERAS.length - 1);
    gsap.to(hero, { rx: 0, ry: homeY(), rs: ROBOT_S, duration: 1.1, ease: 'elastic.out(1, 0.6)', overwrite: true });
    if (!reduce) loop(hero.run, first);
  }
  function resetHero(instant) {
    hero.mode = 'off'; hero.run++; gsap.killTweensOf(hero); restore(0.5);
    Object.assign(hero, { walking: false, busy: false, arm: 0, hy: 0, shape: 12 }); showEra(ERAS.length - 1);
    if (instant) Object.assign(hero, { rx: 0, ry: 0, rs: 1 });
    else gsap.to(hero, { rx: 0, ry: 0, rs: 1, duration: 1.1, ease: 'power3.inOut' });
  }
  function interrupt() { hero.run++; gsap.killTweensOf(hero); restore(0.5); Object.assign(hero, { walking: false, busy: false, arm: 0, hy: 0 }); return hero.run; }
  const hop = () => { if (hero.busy) return; gsap.to(hero, { hy: 0.22, duration: 0.24, ease: 'power2.out', yoyo: true, repeat: 1 }); jS.vy += 0.06; jS.sv += 0.05; };
  // the era chips: hovering or tapping one makes the figure become that era; leaving the chips lets the robot play again
  let resumeT = null;
  eraHook = (i, kind) => {
    if (hero.mode !== 'on') { if (kind !== 'leave') showEra(i); return; }
    clearTimeout(resumeT);
    if (kind === 'leave') { resumeT = setTimeout(() => { if (hero.mode === 'on') startHero(['kick']); }, 1400); return; }
    const tok = interrupt(); const [hx, hy] = homeXY();
    walkTo(hx, hy, tok, SHOW_S); setEra(i);
    if (kind === 'tap') resumeT = setTimeout(() => { if (hero.mode === 'on' && hero.run === tok) startHero(['kick']); }, 4000);
  };
  // tapping or clicking the robot starts the eras show
  let downAt = null;
  const onFigure = (cx, cy) => { const [wx, wy] = toWorld(cx, cy); return Math.hypot(wx - state.x - hero.rx, wy - state.y - hero.ry - hero.hy) < S() * hero.rs * 0.3; };
  addEventListener('pointerdown', e => { downAt = e.target.closest('a,button,input,textarea') ? null : { x: e.clientX, y: e.clientY }; });
  addEventListener('pointerup', e => {
    if (!downAt || Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 6) return;
    downAt = null;
    if (hero.mode !== 'on' || !onFigure(e.clientX, e.clientY)) return;
    jS.sv += 0.1; jS.vy += 0.08; interrupt(); startHero([]);
  });
  const jS = { px: 0, py: 0, vx: 0, vy: 0, sq: 0, sv: 0, lx: null, ly: null, spin: 0 };
  let visible = true, lastTheme = '';
  const t0 = performance.now();
  gsap.ticker.add(() => {
    if (!visible) return;
    const t = (performance.now() - t0) / 1000;
    const dS = sy - lastS; lastS = sy;
    const theme = document.documentElement.dataset.yt || '';
    if (theme !== lastTheme) { lastTheme = theme; jU.uC.value.set(cssVar('--bg', '#EEF1F5')); jU.uDark.value = theme === 'light' ? 0 : 1; mat.blending = theme === 'light' ? THREE.NormalBlending : THREE.AdditiveBlending; mat.needsUpdate = true; }
    // which shape: cards while inside the automation section, otherwise the scene's shape
    const inIntel = state.tIn > 0.5 && state.tOut < 0.5;
    const sceneShape = [12, 16, 10, 11, 8, 17][Math.round(state.morph)] ?? 8;
    // hero: the tiny robot starts playing once the intro is done, and resets when you leave the hero
    const now0 = performance.now(), onH = onHero();
    if (hero.mode === 'init') { if (!onH) { resetHero(true); } else if (state.introDone) startHero(); }
    else if (onH && hero.mode === 'off' && state.introDone) startHero();
    else if (!onH && hero.mode === 'on') resetHero(false);
    const fx = state.x + hero.rx, fy = state.y + hero.ry;
    const over = Math.hypot(state.mouse.x - fx, state.mouse.y - fy - hero.hy) < S() * hero.rs * 0.3;
    if (over && !hero.over && hero.mode === 'on' && now0 - hero.hopT > 1200) { hero.hopT = now0; hop(); }
    hero.over = over;
    goShape(hero.mode === 'on' ? hero.shape : inIntel ? Math.max(0, Math.min(7, Math.round(state.card))) : sceneShape);
    jU.uSA.value = sh.cur; jU.uSB.value = sh.target; jU.uMix.value = sh.target === sh.cur ? 0 : sh.mix; jU.uWob.value = Math.sin(Math.min(1, Math.max(0, jU.uMix.value)) * Math.PI) + Math.max(0, jU.uMix.value - 1) * 2.;
    jU.uArm.value = hero.arm;
    if (hero.pfx === null) hero.pfx = fx;
    hero.vx += ((fx - hero.pfx) * 60 - hero.vx) * 0.2; hero.pfx = fx;
    hero.lean += (Math.max(-0.12, Math.min(0.12, hero.vx * 0.05)) - hero.lean) * 0.15;
    const sc = S() * hero.rs;
    if (onH && !isMobile) {
      if (!hero.chars || hero.frame++ % 30 === 0) { hero.chars = $$('.hero-title .ch, .hero-copy, .clock b').map(el => { const r = el.getBoundingClientRect(); return { el, x: r.left + r.width / 2 - (el._ox || 0), y: r.top + r.height / 2 - (el._oy || 0), ox: el._ox || 0, oy: el._oy || 0 }; }); }
      const [rsx, rsy] = toScreen(fx, fy + hero.hy), R = 260 * hero.rs;
      hero.chars.forEach(c => {
        if (c.el.closest('.rot')) return;
        const dx = c.x - rsx, dy = c.y - rsy, d = Math.hypot(dx, dy) || 1, push = Math.max(0, 1 - d / R);
        const k = c.el.classList.contains('ch') ? 26 : 8;
        c.ox += ((dx / d) * push * k - c.ox) * 0.12; c.oy += ((dy / d) * push * k - c.oy) * 0.12;
        c.el._ox = c.ox; c.el._oy = c.oy;
        if (Math.abs(c.ox) + Math.abs(c.oy) > 0.05 || c.el.style.translate) c.el.style.translate = `${c.ox.toFixed(2)}px ${c.oy.toFixed(2)}px`;
      });
    } else if (hero.chars) { hero.chars.forEach(c => { c.el.style.translate = ''; c.el._ox = c.el._oy = 0; }); hero.chars = null; }
    const bob = !onH || reduce ? 0 : hero.walking ? Math.abs(Math.sin(t * 9)) * 0.06 : Math.sin(t * 2.4) * 0.03;
    jelly.position.set(fx, fy + hero.hy + bob, 0.4); jelly.scale.set(sc, sc, sc); pU.uSize.value = (isMobile ? 8.5 : 8.2) * Math.max(1.2, sc);
    jelly.visible = state.alpha > 0.01;
    // springy poke from the pointer, squash from scroll speed
    const mx = state.mouse.x, my = state.mouse.y;
    if (jS.lx !== null && Math.hypot(mx - fx, my - fy) < sc * 0.4) { jS.vx += (mx - jS.lx) * 1.6 / sc; jS.vy += (my - jS.ly) * 1.6 / sc; }
    jS.lx = mx; jS.ly = my;
    jS.vx += -jS.px * 0.09; jS.vy += -jS.py * 0.09; jS.vx *= 0.86; jS.vy *= 0.86; jS.px += jS.vx; jS.py += jS.vy;
    jS.px = Math.max(-0.3, Math.min(0.3, jS.px)); jS.py = Math.max(-0.3, Math.min(0.3, jS.py));
    jS.sv += Math.max(-0.02, Math.min(0.02, dS * 0.0005)) - jS.sq * 0.08; jS.sv *= 0.85; jS.sq += jS.sv;
    jS.sq = Math.max(-0.2, Math.min(0.2, jS.sq));
    // rotation: the logo faces you and sways; other shapes turn slowly
    const faces = id => id === 8 || id === 12;
    const heroFront = onH;
    const logoW = heroFront ? 1 : Math.min(1, Math.max(0, (faces(sh.cur) ? 1 - jU.uMix.value : 0) + (faces(sh.target) ? jU.uMix.value : 0)));
    hero.face += ((!onH ? 0 : hero.walking ? Math.sign(hero.vx) * Math.min(0.4, Math.abs(hero.vx) * 0.25) : Math.max(-0.3, Math.min(0.3, (mx - fx) * 0.18))) - hero.face) * 0.06;
    if (!reduce) jS.spin += (1 - logoW) * (0.004 + Math.abs(dS) * 0.0006);
    { const base = Math.round(jS.spin / (Math.PI * 2)) * Math.PI * 2; jS.spin += (base - jS.spin) * 0.05 * logoW; }
    jU.uRot.value = orbit.yaw + jS.spin + hero.face + (reduce ? 0 : Math.sin(t * 0.45) * (heroFront ? 0.1 : 0.3)) + ptr.x * (heroFront ? 0.16 : 0.3);
    jU.uPitch.value = orbit.pitch + (reduce ? 0 : Math.sin(t * 0.3) * 0.04) + ptr.y * (heroFront ? 0.05 : 0.1);
    jU.uTime.value = reduce ? 0 : t; jU.uPoke.value.set(jS.px + hero.lean, jS.py);
    jU.uSquash.value = jS.sq + (reduce ? 0 : Math.sin(t * 2.1) * 0.012);
    jU.uJelly.value = state.alpha * Math.min(1, uniforms.uIntro.value * 1.5);
    // particle positions: skipped while the figure is hidden, and every other frame on slow machines
    if (jelly.visible && jU.uJelly.value > 0.01 && (!lowPower || (perf.f++ & 1) === 0)) {
      jU.uPass.value = 0; renderer.setRenderTarget(rtA); renderer.render(cScene, cCam);
      jU.uPass.value = 1; renderer.setRenderTarget(rtB); renderer.render(cScene, cCam); renderer.setRenderTarget(null);
    }
    if (dbg && ++dbg.n === 45) dbgReport();
    renderer.render(scene, camera);
    // adaptive quality: drop the render resolution once if frames are slow
    const now = performance.now(); perf.n++; perf.sum += now - perf.last; perf.last = now;
    if (perf.n === 90) { if (perf.sum / perf.n > 26 && !lowPower) lowPower = true; else if (perf.sum / perf.n > 26 && pr > 0.55) { pr *= 0.75; pU.uPR.value = pr; renderer.setPixelRatio(pr); renderer.setSize(innerWidth, innerHeight); } perf.n = 0; perf.sum = 0; }
  });
  const perf = { n: 0, sum: 0, f: 0, last: performance.now() };
  let lowPower = false;
  function dbgReport() {
    const g = renderer.getContext(), ext = g.getExtension('WEBGL_debug_renderer_info');
    const buf = new Uint8Array(16 * 16 * 4); renderer.readRenderTargetPixels(rtB, 0, 0, 16, 16, buf);
    let ok = 0; for (let i = 3; i < buf.length; i += 4) if (buf[i] > 60) ok++;
    const box = document.createElement('pre');
    box.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:999;background:#000c;color:#5CE1E6;font:11px monospace;padding:8px;border-radius:6px;max-width:90vw;white-space:pre-wrap';
    box.textContent = `GPU: ${ext ? g.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'n/a'}\nparticles on shape: ${ok}/256 sampled\npixel ratio ${pr.toFixed(2)}  grid ${TS}\nerrors: ${dbg.err.join(' | ') || 'none'}`;
    document.body.appendChild(box);
  }
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; perf.n = 0; perf.sum = 0; perf.last = performance.now(); });
  return { uniforms, mat };
}

/* ---------- scenes ---------- */
function toShape(morph, x, y = 0, scale = 1) {
  if (!gl) return;
  state.morph = morph;
  gsap.to(state, { x: isMobile ? 0 : x, y: isMobile ? 1.25 : y, scale: isMobile ? scale * 0.55 : scale, alpha: isMobile ? (morph === 0 || morph === 4 ? 1 : 0.45) : state.alpha, duration: reduce ? 0 : 1.8, ease: 'power3.inOut', overwrite: 'auto' });
  $('#shapeName').textContent = shapeNames[Math.round(morph)] || 'YugONE mark';
}
const scenes = [
  ['.hero', 0, 2.15, 0.05, 0.92],
  ['.manifesto', 1, () => gapX('.big-text', null), -0.1, 0.85],
  ['.divisions', 5, 2.8, 1.5, 0.45],
  ['.intel', 2, 2.35, 1.18, 0.64],
  ['.sales', 3, () => gapX('.sales-copy p', '.phone'), -0.1, 0.62],
  ['.cta', 4, 1.6, 0, 1.1]
];
// world x of the empty space between two elements (so the figure sits in the gap, never behind content)
function gapX(a, b) {
  const ra = $(a).getBoundingClientRect(), right = b ? $(b).getBoundingClientRect().left : innerWidth - 90;
  const sx = (Math.min(ra.right, innerWidth * 0.62) + right) / 2, w = Math.tan(21 * Math.PI / 180) * 6 * innerWidth / innerHeight;
  return (sx / innerWidth * 2 - 1) * w;
}
scenes.forEach(([sel, m, x, y, s], i) => ScrollTrigger.create({
  trigger: sel, start: 'top 55%', end: 'bottom 45%',
  onEnter: () => toShape(m, typeof x === 'function' ? x() : x, y, s), onEnterBack: () => toShape(m, typeof x === 'function' ? x() : x, y, s)
}));
// dim the field over light sections
ScrollTrigger.create({ trigger: '.services', start: 'top 60%', endTrigger: '.work', end: 'bottom 40%', onToggle: self => gsap.to(state, { alpha: self.isActive ? 0 : 1, duration: 0.6 }) });

/* manifesto word fill */
gsap.to('.big-text .w', { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.manifesto', start: 'top 65%', end: 'bottom 75%', scrub: true } });

/* division cards stack */
const cards = $$('.dcard');
cards.forEach((c, i) => {
  c.style.zIndex = i + 1;
  if (i === cards.length - 1) return;
  gsap.fromTo(c, { scale: 1, filter: 'brightness(1)' }, { scale: 0.93, filter: 'brightness(0.62)', ease: 'power1.inOut', scrollTrigger: { trigger: cards[i + 1], start: 'top 95%', end: 'top 100px', scrub: 1.4 } });
});
cards.forEach(c => {
  const parts = [$('.dcard-top', c), $('.dill', c), $('h3', c), ...$$('li', c)].filter(Boolean);
  gsap.fromTo(parts, { opacity: 0, y: 50 }, { opacity: 1, y: 0, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: c, start: 'top 92%', end: 'top 30%', scrub: 1.2 } });
});

/* intelligence horizontal scroll */
const mm = gsap.matchMedia();
mm.add('(min-width: 761px)', () => {
  const track = $('#intelTrack');
  const dist = () => track.scrollWidth - innerWidth;
  gsap.to(track, {
    x: () => -dist(), ease: 'none',
    scrollTrigger: { trigger: '.intel', pin: '.intel-pin', scrub: 1, start: 'top top', end: () => '+=' + dist(), invalidateOnRefresh: true, onUpdate: s => { $('#intelBar').style.width = s.progress * 100 + '%'; state.card = s.progress * 7; } }
  });
  /* sales chat plays with scroll */
  const msgs = $$('#chat .msg');
  gsap.set(msgs, { opacity: 0, y: 24, scale: 0.96 });
  const tl = gsap.timeline({ scrollTrigger: { trigger: '.sales', pin: '.sales-pin', start: 'top top', end: '+=140%', scrub: 0.8 } });
  msgs.forEach((m, i) => tl.to(m, { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'back.out(2)' }, i * 0.5));
});
mm.add('(max-width: 760px)', () => {
  gsap.from('#chat .msg', { opacity: 0, y: 20, stagger: 0.25, duration: 0.6, scrollTrigger: { trigger: '#chat', start: 'top 75%' } });
});

/* section titles: rise in */
$$('h2').forEach(h => { if (h.closest('.cta')) return; gsap.from(h, { yPercent: 40, opacity: 0, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: h, start: 'top 85%' } }); });

/* marquee + services */
if (!reduce) gsap.to('#marquee', { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
ScrollTrigger.create({ trigger: '.services', start: 'top bottom', end: 'bottom top', onUpdate: s => gsap.to('#marquee', { x: -s.progress * 300, duration: 0.5, overwrite: 'auto' }) });
if (Motion) Motion.inView('.svc li', el => { Motion.animate(el, { opacity: [0, 1], y: [40, 0] }, { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }); }, { margin: '0px 0px -10% 0px' });
{
  const pv = $('#svcPreview'), pvT = $('span', pv);
  const px = gsap.quickTo(pv, 'x', { duration: 0.5, ease: 'power3' }), py = gsap.quickTo(pv, 'y', { duration: 0.5, ease: 'power3' });
  let cur = null, lx = -1, ly = -1;
  const show = li => { if (cur === li) return; cur = li; pvT.textContent = li.dataset.p; gsap.to(pv, { scale: 1, duration: 0.5, ease: 'back.out(1.6)', overwrite: true }); };
  const hide = () => { if (!cur) return; cur = null; gsap.to(pv, { scale: 0, duration: 0.3, overwrite: true }); };
  $$('.svc li').forEach(li => {
    li.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(li); });
    li.addEventListener('pointerleave', hide);
  });
  addEventListener('pointermove', e => { lx = e.clientX; ly = e.clientY; if (cur) { px(lx + 140); py(ly); } }, { passive: true });
  // the page can scroll under a still mouse without any leave event, so re-check what is under the pointer on scroll
  const check = () => { if (!cur) return; const el = lx < 0 ? null : document.elementFromPoint(lx, ly); const li = el && el.closest('.svc li'); if (li) show(li); else hide(); };
  addEventListener('scroll', check, { passive: true }); addEventListener('wheel', () => requestAnimationFrame(check), { passive: true });
  addEventListener('pointerleave', hide); document.addEventListener('visibilitychange', hide);
}

/* process timeline: the line fills as you scroll and each step lights up when the line reaches it
   (desktop pins the section; phones get a vertical line on the left) */
{
  const tl = $('#tl'), track = $('.tl-track', tl), fill = $('.tl-fill', tl), steps = $$('.tl-step', tl);
  const vertical = () => innerWidth <= 860;
  let marks = [];
  const layout = () => {
    const box = tl.getBoundingClientRect(), c = steps.map(s => { const r = $('.tl-node', s).getBoundingClientRect(); return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top]; });
    const f = c[0], l = c[c.length - 1];
    if (vertical()) { Object.assign(track.style, { left: f[0] - 1 + 'px', top: f[1] + 'px', width: '2px', height: l[1] - f[1] + 'px' }); marks = c.map(p => (p[1] - f[1]) / (l[1] - f[1])); }
    else { Object.assign(track.style, { left: f[0] + 'px', top: f[1] - 1 + 'px', height: '2px', width: l[0] - f[0] + 'px' }); marks = c.map(p => (p[0] - f[0]) / (l[0] - f[0])); }
  };
  const set = p => {
    fill.style.transform = (vertical() ? 'scaleY(' : 'scaleX(') + p + ')';
    steps.forEach((s, i) => s.classList.toggle('on', p >= marks[i] - 0.015));
  };
  layout(); set(reduce ? 1 : 0);
  addEventListener('resize', () => { layout(); });
  if (!reduce) {
    if (vertical()) ScrollTrigger.create({ trigger: tl, start: 'top 72%', end: 'bottom 62%', scrub: 0.4, onUpdate: s => set(s.progress) });
    else ScrollTrigger.create({ trigger: '.process', start: 'top top', end: '+=120%', pin: true, scrub: 0.5, onUpdate: s => set(Math.min(1, s.progress * 1.15)) });
  }
}

/* work tilt */
$$('.tilt').forEach(c => {
  const v = $('.wvis', c);
  c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; gsap.to(v, { rotateY: x * 14, rotateX: -y * 14, transformPerspective: 800, duration: 0.6, ease: 'power3' }); });
  c.addEventListener('pointerleave', () => gsap.to(v, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'elastic.out(1,0.5)' }));
});
if (Motion) Motion.inView('.wcard', el => { Motion.animate(el, { opacity: [0, 1], y: [80, 0] }, { duration: 1, ease: [0.2, 0.8, 0.2, 1] }); });

/* cta */
gsap.from('.cta-title span', { yPercent: 100, duration: 1.2, stagger: 0.12, ease: 'power4.out', scrollTrigger: { trigger: '.cta', start: 'top 65%' } });
gsap.from('.wordmark', { yPercent: 30, opacity: 0, duration: 1.4, ease: 'power4.out', scrollTrigger: { trigger: '.foot', start: 'top 80%' } });

/* sales stats count */
ScrollTrigger.create({ trigger: '.sales-stats', start: 'top 85%', once: true, onEnter: () => {
  gsap.from('.sales-stats b', { y: 30, opacity: 0, stagger: 0.12, duration: 0.9, ease: 'power3' });
} });

/* ---------- loader + intro ---------- */
function intro() {
  const tl = gsap.timeline();
  if (gl) tl.to(gl.uniforms.uIntro, { value: 1, duration: 2.4, ease: 'expo.out' }, 0);
  tl.from('.hero-title .ch', { yPercent: 115, rotate: 6, duration: 1.3, stagger: 0.035, ease: 'expo.out' }, 0.1)
    .from('.eras-k, #erasRail li, .hero-copy, .hero-side, .nav', { y: 20, opacity: 0, duration: 1, stagger: 0.06, ease: 'power3' }, 0.5)
    .call(() => { $('.hero').classList.add('is-live'); state.introDone = true; }, null, 1.9);
}
function boot() {
  document.body.classList.remove('loading');
  ScrollTrigger.refresh();
}
if (reduce) {
  $('#loader').remove(); if (gl) gl.uniforms.uIntro.value = 1; $('.hero').classList.add('is-live'); state.introDone = true; boot();
} else {
  document.body.classList.add('loading'); lenis?.stop();
  const c = { v: 0 }; const lPaths = $$('#loaderMark g path');
  gsap.timeline()
    .to(c, { v: 100, duration: 1.3, ease: 'power2.inOut', onUpdate: () => { $('#count').textContent = String(Math.round(c.v)).padStart(3, '0'); $('#bar').style.width = c.v + '%'; lPaths.forEach((pth, k) => { pth.style.strokeDashoffset = 80 * (1 - Math.min(1, Math.max(0, c.v / 100 * 1.3 - k * 0.12))); }); } })
    .to('#loaderMark .kk', { scale: 1, duration: 0.6, ease: 'back.out(3)' }, '-=0.1')
    .to('#loader', { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut', onStart: () => { boot(); lenis?.start(); intro(); } }, '+=0.15')
    .set('#loader', { display: 'none' });
}

/* ---------- v3 polish ---------- */
/* rotating hero word */
if (!reduce) {
  const rt = gsap.timeline({ repeat: -1, delay: 4 });
  [1, 2, 3, 4].forEach(k => rt.to('.rot-in', { yPercent: -20 * k, duration: 0.9, ease: 'expo.inOut' }, '+=1.6'));
  rt.set('.rot-in', { yPercent: 0 });
}

/* scroll progress ring */
{
  const fg = $('#ringFg');
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: st => { fg.style.strokeDashoffset = 138.2 * (1 - st.progress); } });
}

/* velocity skew on big type */
if (lenis && !reduce) {
  $$('h2, .dcard h3, .marquee-inner').forEach(el => el.classList.add('skew'));
  const skews = $$('.skew'); let cur = 0, target = 0;
  lenis.on('scroll', e => { target = Math.max(-7, Math.min(7, e.velocity * 0.25)); });
  gsap.ticker.add(() => { cur += (target - cur) * 0.12; target *= 0.9; if (Math.abs(cur) < 0.01) cur = 0; skews.forEach(el => { el.style.transform = `skewY(${cur * -0.4}deg)`; }); });
}

/* text scramble on nav hover */
{
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ01#%&*+<>';
  $$('[data-scramble]').forEach(el => {
    const orig = el.textContent; let raf = 0;
    el.addEventListener('pointerenter', () => {
      if (reduce) return; let f = 0; cancelAnimationFrame(raf);
      const run = () => { el.textContent = orig.split('').map((ch, i) => ch === ' ' ? ' ' : (i < f / 2 ? ch : glyphs[Math.floor(Math.random() * glyphs.length)])).join(''); if (f++ < orig.length * 2) raf = requestAnimationFrame(run); else el.textContent = orig; };
      run();
    });
  });
}

/* spotlight + panel tilt */
$$('.spot, .panel, .ind, .cmp-card').forEach(el => {
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect(); el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    if (el.classList.contains('panel') && !reduce) gsap.to(el, { rotateY: ((e.clientX - r.left) / r.width - 0.5) * 8, rotateX: -((e.clientY - r.top) / r.height - 0.5) * 8, transformPerspective: 900, duration: 0.5, ease: 'power3' });
  });
  if (el.classList.contains('panel')) el.addEventListener('pointerleave', () => gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'elastic.out(1,0.5)' }));
});

/* ---------- dark / light mode ---------- */
{
  const root = document.documentElement, btn = $('#themeBtn');
  let saved = null; try { saved = localStorage.getItem('yug-theme3'); } catch (e) {}   // new key: earlier saved choices are ignored, so everyone starts in dark
  const apply = id => {
    root.dataset.yt = id;
    btn.setAttribute('aria-label', id === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
    if (gl) {
      gl.uniforms.uBase.value.set(cssVar('--p-base', '#16181D')); gl.uniforms.uHot.value.set(cssVar('--p-hot', '#0B9AA1'));
    }
  };
  apply(saved === 'light' ? 'light' : 'dark');   // dark is the default
  btn.addEventListener('click', () => {
    const next = root.dataset.yt === 'light' ? 'dark' : 'light';
    const r = btn.getBoundingClientRect(); root.style.setProperty('--vx', r.left + r.width / 2 + 'px'); root.style.setProperty('--vy', r.top + r.height / 2 + 'px');
    if (document.startViewTransition && !reduce) document.startViewTransition(() => apply(next)); else apply(next);
    try { localStorage.setItem('yug-theme3', next); } catch (e) {}
  });
}

/* ---------- v5: visual explainers (motion) ---------- */
{
  /* how it works: wires + a live message travelling through the system */
  const flow = $('#flow'), svg = $('#flowWires'), ring = $('#flowCore .core-ring');
  const ins = $$('#flowIn .fnode'), outs = $$('#flowOut .fnode'), steps = $$('#flowSteps li');
  const logIn = $('#logIn'), logOut = $('#logOut');
  const NS = 'http://www.w3.org/2000/svg';
  let wIn = [], wOut = [], pkt = null;
  const rel = el => { const r = el.getBoundingClientRect(), f = flow.getBoundingClientRect(); return { l: r.left - f.left, t: r.top - f.top, r: r.right - f.left, b: r.bottom - f.top, cx: r.left - f.left + r.width / 2, cy: r.top - f.top + r.height / 2 }; };
  const curve = (a, b, v) => v
    ? `M${a.x} ${a.y} C${a.x} ${a.y + (b.y - a.y) / 2} ${b.x} ${b.y - (b.y - a.y) / 2} ${b.x} ${b.y}`
    : `M${a.x} ${a.y} C${a.x + (b.x - a.x) / 2} ${a.y} ${b.x - (b.x - a.x) / 2} ${b.y} ${b.x} ${b.y}`;
  function layout() {
    const f = flow.getBoundingClientRect(), c = rel(ring), v = innerWidth < 900;
    svg.setAttribute('viewBox', `0 0 ${f.width} ${f.height}`);
    svg.innerHTML = '';
    const mk = d => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('class', 'wire'); svg.appendChild(p); return p; };
    wIn = ins.map(n => { const r = rel(n.querySelector('.ic')); return mk(v ? curve({ x: r.cx, y: r.b + 4 }, { x: c.cx, y: c.t }, 1) : curve({ x: rel(n).r, y: r.cy }, { x: c.l, y: c.cy })); });
    wOut = outs.map(n => { const r = rel(n.querySelector('.ic')); return mk(v ? curve({ x: c.cx, y: rel($('#flowCore')).b + 6 }, { x: r.cx, y: r.t - 4 }, 1) : curve({ x: c.r, y: c.cy }, { x: rel(n).l, y: r.cy })); });
    pkt = document.createElementNS(NS, 'circle'); pkt.setAttribute('r', 6); pkt.setAttribute('class', 'pkt'); pkt.style.opacity = 0; svg.appendChild(pkt);
  }
  const events = [
    { i: 0, o: 1, m: '“Is the 3BHK still available?”', r: 'Site visit booked for Saturday, 11 AM' },
    { i: 1, o: 0, m: '“Do you deliver on Sundays?”', r: 'Answered in 3 seconds with delivery slots' },
    { i: 2, o: 3, m: '“I need a quote for 200 units”', r: 'Quote sent as a PDF' },
    { i: 3, o: 2, m: '“Price please?”', r: 'Lead saved to your sheet, with the product they asked about' },
    { i: 4, o: 4, m: '“My order hasn’t arrived”', r: 'Passed to your support team with the full chat', team: true }
  ];
  const chan = ['WhatsApp', 'Phone call', 'Website chat', 'Instagram', 'Email'];
  const travel = (path, tl, at) => {
    const o = { t: 0 };
    tl.set(pkt, { opacity: 1 }, at).to(o, { t: 1, duration: 0.9, ease: 'power2.inOut', onStart: () => path.classList.add('hot'), onUpdate: () => { const L = path.getTotalLength(), p = path.getPointAtLength(o.t * L); pkt.setAttribute('cx', p.x); pkt.setAttribute('cy', p.y); } }, at).set(pkt, { opacity: 0 }, at + 0.9);
  };
  const stepOn = n => steps.forEach((s, m) => s.classList.toggle('on', m === n));
  let tl = null, k = 0;
  function run() {
    const e = events[k]; k = (k + 1) % events.length;
    tl = gsap.timeline({ onComplete: run });
    tl.call(() => { [...ins, ...outs].forEach(n => n.classList.remove('on')); svg.querySelectorAll('.wire').forEach(w => w.classList.remove('hot')); ins[e.i].classList.add('on'); stepOn(0); logIn.textContent = chan[e.i] + ': ' + e.m; logOut.textContent = ' '; logOut.className = 'cl-out'; }, null, 0);
    travel(wIn[e.i], tl, 0.3);
    tl.call(() => { ring.classList.add('busy'); stepOn(1); logOut.textContent = 'Understanding…'; logOut.className = 'cl-out think'; }, null, 1.2);
    tl.call(() => { stepOn(2); }, null, 2.1);
    travel(wOut[e.o], tl, 2.1);
    tl.call(() => { ring.classList.remove('busy'); outs[e.o].classList.add('on'); logOut.textContent = '✓ ' + e.r; logOut.className = 'cl-out done'; if (e.team) stepOn(3); }, null, 3.0);
    tl.to({}, { duration: 2.2 }, 3.0);
  }
  let inView = false;
  const start = () => {
    layout();
    if (reduce) { const e = events[0]; ins[0].classList.add('on'); outs[1].classList.add('on'); logIn.textContent = chan[0] + ': ' + e.m; logOut.textContent = '✓ ' + e.r; return; }
    run(); if (!inView) tl.pause();
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(start));
  let rz;
  addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (tl) tl.kill(); layout(); if (!reduce) { run(); if (!inView) tl.pause(); } }, 200); });
  ScrollTrigger.create({ trigger: flow, start: 'top 85%', end: 'bottom 15%', onToggle: s => { inView = s.isActive; if (!tl) return; inView ? tl.resume() : tl.pause(); } });

  gsap.from('.fnode', { opacity: 0, y: 24, stagger: 0.06, duration: 0.8, ease: 'power3', scrollTrigger: { trigger: flow, start: 'top 75%' } });
  gsap.from('.flow-core', { opacity: 0, scale: 0.85, duration: 1, ease: 'power3', scrollTrigger: { trigger: flow, start: 'top 75%' } });
  gsap.from('#flowSteps li', { opacity: 0, y: 30, stagger: 0.1, duration: 0.9, ease: 'power3', scrollTrigger: { trigger: '#flowSteps', start: 'top 85%' } });

  /* before / after switch */
  const grid = $('#cmpGrid'), tg = $('#cmpToggle');
  let touched = false;
  const setCmp = v => { grid.dataset.on = v; tg.dataset.on = v; tg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === String(v)))); };
  tg.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; touched = true; setCmp(+b.dataset.v); });
  ScrollTrigger.create({ trigger: grid, start: 'top 60%', once: true, onEnter: () => setTimeout(() => { if (!touched) setCmp(1); }, 1400) });
  gsap.from('.cmp-card', { opacity: 0, y: 40, stagger: 0.1, duration: 0.9, ease: 'power3', scrollTrigger: { trigger: grid, start: 'top 80%' } });

  /* industries + tools */
  gsap.from('.ind', { opacity: 0, y: 50, stagger: 0.08, duration: 0.9, ease: 'power3', scrollTrigger: { trigger: '#whoGrid', start: 'top 80%' } });

  /* keep the particle field quiet behind the explainer sections */
  ['.how', '.compare', '.who'].forEach(sel => ScrollTrigger.create({ trigger: sel, start: 'top 50%', end: 'bottom 50%',
    onToggle: s => gsap.to(state, { alpha: s.isActive ? 0.1 : (isMobile ? 0.45 : 1), duration: 0.6, overwrite: 'auto' }) }));
}

/* ---------- v6: floating section navigator ---------- */
{
  const nav = $('#secnav'), links = $$('a', nav);
  let hideT;
  const setActive = id => {
    links.forEach(a => a.classList.toggle('on', a.dataset.s === id));
    nav.classList.add('peek'); clearTimeout(hideT); hideT = setTimeout(() => nav.classList.remove('peek'), 1600);
  };
  links.forEach(a => {
    const sec = document.getElementById(a.dataset.s);
    if (!sec) return;
    ScrollTrigger.create({ trigger: sec, start: 'top 50%', end: 'bottom 50%', onToggle: s => { if (s.isActive) setActive(a.dataset.s); } });
  });
  links[0].classList.add('on');
  // the alt (dark-on-light) sections flip the navigator's colours
  ScrollTrigger.create({ trigger: '.services', start: 'top 50%', endTrigger: '.work', end: 'bottom 50%', onToggle: s => nav.classList.toggle('alt', s.isActive) });
}

/* ---------- v9: particles <-> jelly transition, one shape per card ---------- */
ScrollTrigger.create({ trigger: '.intel', start: 'top 85%', end: 'top 10%', scrub: 0.8, onUpdate: s => { state.tIn = s.progress; } });
ScrollTrigger.create({ trigger: '.intel', start: 'bottom 85%', end: 'bottom 15%', scrub: 0.8, onUpdate: s => { state.tOut = s.progress; } });
if (isMobile) ScrollTrigger.create({ trigger: '#intelTrack', start: 'top 55%', end: 'bottom 55%', onUpdate: s => { state.card = s.progress * 7; } });
