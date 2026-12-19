import * as THREE from '../lib/three.min.js';
import { icon, brand, brandHex } from './icons.js';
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

/* ---------- clock ---------- */
{
  const f = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' });
  const tick = () => { const t = f.format(new Date()) + ' IST'; $('#clock').textContent = t; $('#clock2').textContent = t; };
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
const shapeNames = ['YugONE mark', 'Neuron', 'AI agent', 'Network', 'YugONE mark'];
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
  const canvas = $('#gl');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  const pr = Math.min(devicePixelRatio, 2);
  renderer.setPixelRatio(pr); renderer.setSize(innerWidth, innerHeight);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 50); camera.position.z = 6.4;
  const N = isMobile ? 9000 : 20000;
  const [a0, a1, a2, a3, aK] = makeShapes(N);
  const rnd = new Float32Array(N); const R = rng(3); for (let i = 0; i < N; i++) rnd[i] = R();
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(a0, 3));
  geo.setAttribute('p1', new THREE.BufferAttribute(a1, 3));
  geo.setAttribute('p2', new THREE.BufferAttribute(a2, 3));
  geo.setAttribute('p3', new THREE.BufferAttribute(a3, 3));
  geo.setAttribute('aR', new THREE.BufferAttribute(rnd, 1));
  geo.setAttribute('aK', new THREE.BufferAttribute(aK, 1));
  const uniforms = { uTime: { value: 0 }, uMorph: { value: 0 }, uSize: { value: isMobile ? 34 : 30 }, uPR: { value: pr }, uMouse: { value: state.mouse }, uAlpha: { value: 1 }, uIntro: { value: 0 }, uGather: { value: 0 }, uJR: { value: 1 }, uJC: { value: new THREE.Vector3(2.25, 0.15, 0) }, uBase: { value: new THREE.Color(cssVar('--p-base', '#EDE8DE')) }, uHot: { value: new THREE.Color(cssVar('--p-hot', '#FF6B2C')) } };
  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute vec3 p1; attribute vec3 p2; attribute vec3 p3; attribute float aR; attribute float aK;
      uniform float uTime, uMorph, uSize, uPR, uIntro, uGather, uJR; uniform vec3 uMouse, uBase, uHot, uJC;
      varying float vA; varying vec3 vC;
      vec3 pick(float i){ if(i<.5) return position; if(i<1.5) return p1; if(i<2.5) return p2; return p3; }
      void main(){
        float i = floor(uMorph); float f = uMorph - i;
        float dl = aR * .45; float t = smoothstep(dl, dl + .55, f);
        vec3 a = pick(mod(i, 4.)); vec3 b = pick(mod(i + 1., 4.));
        vec3 p = mix(a, b, t);
        float mid = sin(t * 3.14159);
        vec3 n = vec3(sin(p.y * 2.1 + uTime * .7 + aR * 6.28), sin(p.z * 1.9 + uTime * .55 + aR * 3.), sin(p.x * 2.3 + uTime * .62));
        p += n * (.018 + mid * .42);
        p *= mix(3.2, 1., uIntro);
        vec4 wp = modelMatrix * vec4(p, 1.);
        float gt = smoothstep(aR * .45, aR * .45 + .55, uGather);
        vec3 gdir = normalize(p + vec3(1e-3, 2e-3, 3e-3));
        gdir.xy = mat2(cos(gt * 2.5), -sin(gt * 2.5), sin(gt * 2.5), cos(gt * 2.5)) * gdir.xy;
        wp.xyz = mix(wp.xyz, uJC + gdir * uJR * (.25 + .75 * fract(aR * 7.13)) * (1. - gt * .6), gt);
        vec3 d = wp.xyz - uMouse; float dist = length(d);
        wp.xyz += normalize(d + 1e-4) * smoothstep(1.1, 0., dist) * .55;
        vec4 mv = viewMatrix * wp;
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * uPR * (.45 + aR * .9) / -mv.z;
        float depth = smoothstep(9., 4.5, -mv.z);
        vA = (.28 + .72 * depth) * uIntro;
        float ia = mod(i, 4.), ib = mod(i + 1., 4.);
        float logoW = (ia < .5 ? 1. - t : 0.) + (ib < .5 ? t : 0.);
        float hot = clamp(step(.88, aR) * (1. - logoW) + aK * logoW + mid * .35, 0., 1.);
        vC = mix(uBase, uHot, hot);
        vA *= 1. + aK * logoW * .6;
        vA *= 1. - smoothstep(.72, 1., uGather);
      }`,
    fragmentShader: `
      uniform float uAlpha; varying float vA; varying vec3 vC;
      void main(){
        float d = length(gl_PointCoord - .5);
        float s = smoothstep(.5, .0, d);
        gl_FragColor = vec4(vC, s * s * vA * uAlpha * .85);
      }`
  });
  const pts = new THREE.Points(geo, mat);
  const group = new THREE.Group(); group.add(pts); scene.add(group);
  /* v9: liquid-metal jelly for the automation section (raymarched SDF). One shape per card, morphing as the cards scroll. */
  const jU = { uTime: { value: 0 }, uJelly: { value: 0 }, uPoke: { value: new THREE.Vector2() }, uSquash: { value: 0 }, uRot: { value: 0 }, uPitch: { value: 0 }, uDark: { value: 1 },
    uSA: { value: 0 }, uSB: { value: 0 }, uMix: { value: 0 }, uWob: { value: 0 },
    uA: { value: new THREE.Color('#5CE1E6') }, uB: { value: new THREE.Color('#8B7CFF') }, uC: { value: new THREE.Color('#FF7AC6') } };
  const jMat = new THREE.ShaderMaterial({
    uniforms: jU, transparent: true, depthWrite: false, depthTest: false,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `
      precision highp float;
      varying vec2 vUv;
      uniform float uTime, uJelly, uSquash, uRot, uPitch, uDark, uSA, uSB, uMix, uWob; uniform vec2 uPoke; uniform vec3 uA, uB, uC;
      mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
      float smin(float a, float b, float k){ float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
      float smax(float a, float b, float k){ return -smin(-a, -b, k); }
      float sdRBox(vec3 p, vec3 b, float r){ vec3 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.) - r; }
      float sdCap(vec3 p, vec3 a, vec3 b, float r){ vec3 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.); return length(pa - ba * h) - r; }
      float sdRCyl(vec3 p, float r, float h, float rr){ vec2 d = vec2(length(p.xz) - r + rr, abs(p.y) - h + rr); return min(max(d.x, d.y), 0.) + length(max(d, 0.)) - rr; }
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
        } else { // gear (workflow)
          vec3 q = p; q.xy = rot(uTime * .35) * q.xy;
          float a = atan(q.y, q.x), r = length(q.xy);
          float ro = .38 + .08 * smoothstep(-.25, .25, cos(a * 8.));
          float d2 = max(r - ro, .13 - r);
          d = (max(d2, abs(q.z) - .09) - .02) * .8;
        }
        return d;
      }
      float map(vec3 p){
        float w = smoothstep(-.8, .8, p.y);
        p.xy -= uPoke * w * w;
        p.y /= (1. - uSquash); p.xz /= (1. + uSquash * .6);
        p.yz = rot(uPitch) * p.yz;
        p.xz = rot(uRot) * p.xz;
        float wob = .012 + uWob * .05 + (1. - uJelly) * .06;
        p += wob * sin(p.yzx * 7. + uTime * vec3(1.9, 1.4, 2.1));
        float d = mix(shape(uSA, p), shape(uSB, p), uMix);
        d += (1. - uJelly) * (.28 + .16 * sin(p.x * 9. + uTime) * sin(p.y * 8. - uTime * 1.3) * sin(p.z * 7. + uTime * .7));
        return d;
      }
      vec3 nrm(vec3 p){ vec2 e = vec2(.002, 0.); return normalize(vec3(map(p + e.xyy) - map(p - e.xyy), map(p + e.yxy) - map(p - e.yxy), map(p + e.yyx) - map(p - e.yyx))); }
      vec3 env(vec3 r){
        float y = r.y * .5 + .5;
        vec3 sky = mix(mix(vec3(.62, .66, .74), uA, .3), vec3(.92, .95, 1.), smoothstep(.6, 1., y));
        vec3 ground = mix(vec3(.05, .055, .07), mix(uB, uC, .5) * .45, smoothstep(.1, .5, y));
        vec3 c = mix(ground, sky, smoothstep(.44, .56, y));
        c += vec3(1.) * smoothstep(.97, 1., 1. - abs(r.y - .3)) * .35; // soft studio strip
        c += uC * smoothstep(.9, 1., 1. - abs(r.x + .6)) * .15;
        return c;
      }
      void main(){
        vec2 uv = vUv * 2. - 1.;
        vec3 ro = vec3(0., 0., 2.6), rd = normalize(vec3(uv, -2.6));
        float t = 1.4, d = 1., glow = 0.; bool hit = false;
        for (int i = 0; i < 80; i++){
          vec3 p = ro + rd * t; d = map(p);
          glow += exp(-max(d, 0.) * 12.) * .012;
          if (d < .0015){ hit = true; break; }
          t += d * .85; if (t > 4.) break;
        }
        vec3 col; float a;
        if (hit){
          vec3 p = ro + rd * t, n = nrm(p), v = -rd;
          float fres = pow(1. - max(dot(n, v), 0.), 3.);
          float irid = dot(n, vec3(.35, .6, .25)) * 1.6 + uTime * .12 + p.y * 1.2;
          vec3 tint = mix(mix(uA, uB, .5 + .5 * sin(irid)), uC, .35 + .35 * sin(irid * .7 + 2.));
          vec3 r = reflect(rd, n);
          vec3 metal = env(r) * mix(vec3(1.), tint, .5);
          float dif = .5 + .5 * dot(n, normalize(vec3(.4, .7, .6)));
          float spec = pow(max(dot(r, normalize(vec3(.4, .7, .6))), 0.), 22.) * .22;
          float th = 0.; for (int k = 1; k < 4; k++){ th += clamp(-map(p + rd * float(k) * .08), 0., .2); }
          vec3 inner = tint * clamp(th * 1.6, 0., 1.) * .22;
          col = metal * (.72 + .28 * dif) + tint * fres * .3 + inner + vec3(spec);
          col = mix(col, col * 1.15 + .04, 1. - uDark);
          a = .86 + fres * .14;
        } else {
          vec3 g = mix(uA, uB, .5 + .5 * uv.y);
          col = g * (1. + uDark * .3);
          a = clamp(glow * (.35 + uDark * .45), 0., .6);
        }
        gl_FragColor = vec4(col, a * clamp(uJelly * 1.2, 0., 1.));
      }`
  });
  const jelly = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), jMat);
  jelly.renderOrder = 2; jelly.visible = false; scene.add(jelly);
  const jPos = () => isMobile ? [0.55, 1.55, 2.1] : [2.35, 1.18, 2.7];
  const jS = { px: 0, py: 0, vx: 0, vy: 0, sq: 0, sv: 0, lx: null, ly: null, card: 0 };
  /* drag to rotate, within limits (mouse only, so touch still scrolls) */
  const orbit = { yaw: 0, pitch: 0, drag: null };
  addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || state.jelly < 0.5 || e.target.closest('a,button')) return; orbit.drag = { x: e.clientX, y: e.clientY, yaw: orbit.yaw, pitch: orbit.pitch }; document.documentElement.classList.add('grabbing'); });
  addEventListener('pointermove', e => { const g = orbit.drag; if (!g) return; orbit.yaw = Math.max(-0.9, Math.min(0.9, g.yaw + (e.clientX - g.x) * 0.006)); orbit.pitch = Math.max(-0.35, Math.min(0.35, g.pitch + (e.clientY - g.y) * 0.004)); });
  addEventListener('pointerup', () => { orbit.drag = null; document.documentElement.classList.remove('grabbing'); });
  const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), ndc = new THREE.Vector2(), hit = new THREE.Vector3();
  addEventListener('pointermove', e => {
    ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera);
    if (ray.ray.intersectPlane(plane, hit)) gsap.to(state.mouse, { x: hit.x, y: hit.y, duration: 0.6, ease: 'power3' });
  });
  addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
  const ptr = { x: 0, y: 0 }; let rotY = 0, lastS = 0;
  addEventListener('pointermove', e => { gsap.to(ptr, { x: e.clientX / innerWidth * 2 - 1, y: e.clientY / innerHeight * 2 - 1, duration: 1.2, ease: 'power3' }); });
  let scrollY = 0; addEventListener('scroll', () => { scrollY = window.scrollY; }, { passive: true });
  let visible = true;
  const t0 = performance.now();
  gsap.ticker.add(() => {
    if (!visible) return;
    const t = (performance.now() - t0) / 1000;
    uniforms.uTime.value = reduce ? 0 : t; uniforms.uMorph.value = state.morph; uniforms.uAlpha.value = state.alpha;
    group.position.set(state.x, state.y, 0); group.scale.setScalar(state.scale);
    const mm4 = ((state.morph % 4) + 4) % 4, logoW = Math.max(0, 1 - Math.min(mm4, 4 - mm4));
    const sway = (reduce ? 0 : Math.sin(t * 0.5) * 0.28) + ptr.x * 0.45;
    const dS = scrollY - lastS; lastS = scrollY;
    if (logoW > 0.02) { const base = Math.round(rotY / (Math.PI * 2)) * Math.PI * 2; rotY += (base + sway - rotY) * 0.06 * logoW; }
    rotY += (1 - logoW) * ((reduce ? 0 : 0.0014) + dS * 0.0009);
    group.rotation.y = rotY;
    group.rotation.x = (Math.sin(t * 0.2) * 0.08) * (1 - logoW) + (-ptr.y * 0.3) * logoW;
    // transition: particles gather into the jelly, jelly materialises; reverse on the way out
    const tr = Math.max(0, Math.min(1, state.tIn * (1 - state.tOut)));
    const [jx, jy, js] = jPos();
    uniforms.uGather.value = Math.min(1, tr / 0.75); uniforms.uJC.value.set(jx, jy, 0.3); uniforms.uJR.value = js * 0.28;
    state.jelly = Math.max(0, Math.min(1, (tr - 0.4) / 0.6));
    jelly.visible = state.jelly > 0.002;
    if (jelly.visible) {
      const sc = js * (0.75 + 0.25 * state.jelly);
      jelly.position.set(jx, jy, 0.4); jelly.scale.set(sc, sc, 1);
      const mx = state.mouse.x, my = state.mouse.y;
      if (jS.lx !== null && Math.hypot(mx - jx, my - jy) < js * 0.45) { jS.vx += (mx - jS.lx) * 1.8 / sc; jS.vy += (my - jS.ly) * 1.8 / sc; }
      jS.lx = mx; jS.ly = my;
      jS.vx += -jS.px * 0.09; jS.vy += -jS.py * 0.09; jS.vx *= 0.86; jS.vy *= 0.86; jS.px += jS.vx; jS.py += jS.vy;
      jS.px = Math.max(-0.3, Math.min(0.3, jS.px)); jS.py = Math.max(-0.3, Math.min(0.3, jS.py));
      jS.sv += Math.max(-0.02, Math.min(0.02, dS * 0.0005)) - jS.sq * 0.08; jS.sv *= 0.85; jS.sq += jS.sv;
      jS.sq = Math.max(-0.2, Math.min(0.2, jS.sq));
      jS.card += (state.card - jS.card) * 0.08;
      const ci = Math.min(7, Math.max(0, jS.card)), ca = Math.floor(ci), cf = ci - ca;
      const m = cf < 0.3 ? 0 : cf > 0.7 ? 1 : (cf - 0.3) / 0.4, ms = m * m * (3 - 2 * m);
      jU.uSA.value = ca; jU.uSB.value = Math.min(7, ca + 1); jU.uMix.value = ms; jU.uWob.value = Math.sin(ms * Math.PI);
      jU.uTime.value = reduce ? 0 : t; jU.uJelly.value = state.jelly * (isMobile ? 0.8 : 1); jU.uPoke.value.set(jS.px, jS.py);
      jU.uSquash.value = jS.sq + (reduce ? 0 : Math.sin(t * 2.1) * 0.015);
      jU.uRot.value = orbit.yaw + (reduce ? 0 : Math.sin(t * 0.45) * 0.3) + ptr.x * 0.25;
      jU.uPitch.value = orbit.pitch + (reduce ? 0 : Math.sin(t * 0.3) * 0.06) + ptr.y * 0.08;
      jU.uDark.value = document.documentElement.dataset.yt === 'light' ? 0 : 1;
    }
    renderer.render(scene, camera);
  });
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; });
  return { uniforms, mat };
}

/* ---------- scenes ---------- */
function toShape(morph, x, y = 0, scale = 1) {
  if (!gl) return;
  gsap.to(state, { morph, x: isMobile ? 0 : x, y: isMobile ? 1.25 : y, scale: isMobile ? scale * 0.55 : scale, alpha: isMobile ? (morph % 4 ? 0.45 : 1) : state.alpha, duration: reduce ? 0 : 1.8, ease: 'power3.inOut', overwrite: 'auto' });
  $('#shapeName').textContent = shapeNames[Math.round(morph)] || 'YugONE mark';
}
const scenes = [
  ['.hero', 0, 2.15, 0.05, 0.92],
  ['.manifesto', 1, 1.2, -0.2, 1.05],
  ['.divisions', 1, -1.8, 0, 0.8],
  ['.intel', 2, 2.4, 1.0, 0.5],
  ['.sales', 3, 1.7, 0, 1.05],
  ['.cta', 4, 1.6, 0, 1.1]
];
scenes.forEach(([sel, m, x, y, s], i) => ScrollTrigger.create({
  trigger: sel, start: 'top 55%', end: 'bottom 45%',
  onEnter: () => toShape(m, x, y, s), onEnterBack: () => toShape(m, x, y, s)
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
  $$('.svc li').forEach(li => {
    li.addEventListener('pointerenter', () => { pvT.textContent = li.dataset.p; gsap.to(pv, { scale: 1, duration: 0.5, ease: 'back.out(1.6)' }); });
    li.addEventListener('pointerleave', () => gsap.to(pv, { scale: 0, duration: 0.35 }));
    li.addEventListener('pointermove', e => { px(e.clientX + 140); py(e.clientY); });
  });
}

/* process line + steps */
{
  const path = $('#stepPath'), len = 1000;
  gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
  gsap.to(path, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 75%', end: 'bottom 55%', scrub: true } });
  gsap.from('.step', { y: 40, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3', scrollTrigger: { trigger: '.steps', start: 'top 75%' } });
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
    .from('.hero-meta span, .hero-copy, .hero-side, .nav', { y: 20, opacity: 0, duration: 1, stagger: 0.08, ease: 'power3' }, 0.5);
}
function boot() {
  document.body.classList.remove('loading');
  ScrollTrigger.refresh();
}
if (reduce) {
  $('#loader').remove(); if (gl) gl.uniforms.uIntro.value = 1; boot();
} else {
  document.body.classList.add('loading'); lenis?.stop();
  const c = { v: 0 }; const lPaths = $$('#loaderMark g path');
  gsap.timeline()
    .to(c, { v: 100, duration: 2.2, ease: 'power2.inOut', onUpdate: () => { $('#count').textContent = String(Math.round(c.v)).padStart(3, '0'); $('#bar').style.width = c.v + '%'; lPaths.forEach((pth, k) => { pth.style.strokeDashoffset = 80 * (1 - Math.min(1, Math.max(0, c.v / 100 * 1.3 - k * 0.12))); }); } })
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
  let saved = null; try { saved = localStorage.getItem('yug-mode2'); } catch (e) {}
  const apply = id => {
    root.dataset.yt = id;
    btn.setAttribute('aria-label', id === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
    if (gl) {
      gl.uniforms.uBase.value.set(cssVar('--p-base', '#16181D')); gl.uniforms.uHot.value.set(cssVar('--p-hot', '#0B9AA1'));
      gl.mat.blending = cssVar('--p-blend', 'add') === 'normal' ? THREE.NormalBlending : THREE.AdditiveBlending; gl.mat.needsUpdate = true;
    }
  };
  apply(saved === 'dark' ? 'dark' : 'light');
  btn.addEventListener('click', () => {
    const next = root.dataset.yt === 'light' ? 'dark' : 'light';
    const r = btn.getBoundingClientRect(); root.style.setProperty('--vx', r.left + r.width / 2 + 'px'); root.style.setProperty('--vy', r.top + r.height / 2 + 'px');
    if (document.startViewTransition && !reduce) document.startViewTransition(() => apply(next)); else apply(next);
    try { localStorage.setItem('yug-mode2', next); } catch (e) {}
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
