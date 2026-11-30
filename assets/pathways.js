/* ═══════════════════════════════════════════════════════════════════════
   PATHWAYS — an explorable 3D map of routes through the guides.

   Loaded on demand by index.html (the footer link, the "Find your path"
   link, or a #pathways URL) and drawn over the page as a full-screen
   dialog. All content comes from window.KB, which index.html fills from
   its `repos`, `stops` and `tracks` arrays; nothing here needs editing
   when a guide is added.

   The picture
     · Each track is a coloured line. The seven start near a shared core
       and spiral outward and upward like the arms of a galaxy, so every
       track owns its own direction — its own dimension.
     · Height is depth: a stop's height is how far along its tracks it sits,
       so foundations are low and the deep end is high.
     · Stops are dots sized by how many chapters they hold. A stop on more
       than one track is an interchange, ringed in every colour that passes
       through it: the place to change from one track to another. Guides
       still being written are dashed.
     · Every track casts a faint shadow on a ground plate, which is what
       makes the depth readable while it turns.

   It is a small hand-written renderer on a 2D canvas (perspective
   projection, depth sorting, additive glow) rather than a WebGL library,
   so the page pulls nothing from a CDN and works offline. The List view
   shows the same routes as plain, keyboard-friendly columns.

   URL: #pathways, #pathways/<track>, #pathways/<track>/<stop>.
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const KB = window.KB;
  if (!KB || !KB.tracks || !KB.stops) return;

  const TAU = Math.PI * 2;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const GH = 'https://github.com/divine-benevolence/';

  /* ───────────────────────────────────────────────────────── model ── */

  const repoById = {};
  KB.repos.forEach(r => { repoById[r.id] = r; });

  const tracks = KB.tracks.map((t, k) => Object.assign({}, t, { k }));
  const trackById = {};
  tracks.forEach(t => { trackById[t.id] = t; });

  const stops = {};
  Object.keys(KB.stops).forEach(id => {
    const s = KB.stops[id];
    const repo = repoById[s.repo];
    let items = [], unit = 'chapters';
    if (repo && !s.wip) {
      if (repo.pillGroups) {
        unit = 'metrics';
        (s.groups || []).forEach(name => {
          const g = repo.pillGroups.find(x => x.name === name);
          if (!g) console.warn('Pathways: no group "' + name + '" in ' + s.repo);
          else g.pills.forEach(p => items.push({ n: '', t: p, u: null }));
        });
      } else if (s.chs) {
        repo.groups.forEach(g => g.chs.forEach(c => { if (s.chs.indexOf(c.n) > -1) items.push(c); }));
      } else {
        (s.groups || []).forEach(name => {
          const g = repo.groups.find(x => x.name === name);
          if (!g) console.warn('Pathways: no group "' + name + '" in ' + s.repo);
          else g.chs.forEach(c => items.push(c));
        });
      }
    }
    stops[id] = {
      id, name: s.name, can: s.can, wip: !!s.wip, repo, repoId: s.repo,
      guide: repo ? repo.label : s.repo, items, unit,
      memberships: [], pos: [0, 0, 0], target: [0, 0, 0],
    };
  });
  tracks.forEach(t => {
    t.stops = t.stops.filter(id => {
      if (!stops[id]) { console.warn('Pathways: unknown stop "' + id + '" on ' + t.id); return false; }
      return true;
    });
    t.stops.forEach((id, i) => stops[id].memberships.push({ track: t, i, n: t.stops.length }));
    t.chapters = t.stops.reduce((n, id) => n + stops[id].items.length, 0);
  });
  const stopList = Object.values(stops).filter(s => s.memberships.length);

  const chapterRange = s => {
    const nums = s.items.map(c => c.n).filter(n => /^\d+$/.test(n));
    if (!nums.length) return '';
    return nums.length > 1 ? 'Ch ' + nums[0] + '–' + nums[nums.length - 1] : 'Ch ' + nums[0];
  };
  const countOf = s => s.wip ? 'In progress' : s.items.length + ' ' + (s.items.length === 1 ? s.unit.replace(/s$/, '') : s.unit);

  /* ───────────────────────────────────────────────────────── layout ── */

  const LAYOUT = { twist: 1.15, height: 4.6, r0: .75, r1: 3.4, floor: -2.75, gap: .7 };

  (function layout() {
    const K = tracks.length;
    tracks.forEach(t => { t.theta = t.k / K * TAU + .35; });
    stopList.forEach(s => {
      let sx = 0, sz = 0, su = 0;
      s.memberships.forEach(m => {
        const u = m.n > 1 ? m.i / (m.n - 1) : 0;
        const a = m.track.theta + LAYOUT.twist * u;
        sx += Math.cos(a); sz += Math.sin(a); su += u;
      });
      const n = s.memberships.length;
      const u = su / n;
      const ang = Math.atan2(sz, sx);
      const agree = Math.hypot(sx, sz) / n;          /* 1 when its tracks point the same way */
      let r = LAYOUT.r0 + LAYOUT.r1 * u;
      if (n > 1) r *= .42 + .45 * agree;               /* interchanges sit nearer the core */
      s.u = u;
      s.target = [r * Math.cos(ang), (u - .5) * LAYOUT.height, r * Math.sin(ang)];
      s.pos = s.target.slice();
    });
    /* push apart anything closer than LAYOUT.gap, while each stop leans back
       toward where it wants to be */
    for (let it = 0; it < 180; it++) {
      for (let a = 0; a < stopList.length; a++) {
        const p = stopList[a].pos;
        for (let b = a + 1; b < stopList.length; b++) {
          const q = stopList[b].pos;
          const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2];
          const d = Math.hypot(dx, dy, dz) || 1e-3;
          if (d < LAYOUT.gap) {
            const f = (LAYOUT.gap - d) / d * .25;
            p[0] -= dx * f; p[1] -= dy * f; p[2] -= dz * f;
            q[0] += dx * f; q[1] += dy * f; q[2] += dz * f;
          }
        }
      }
      stopList.forEach(s => { for (let c = 0; c < 3; c++) s.pos[c] += (s.target[c] - s.pos[c]) * .04; });
    }

    /* Each track is a Catmull-Rom curve through its stops. Through an
       interchange the lines are nudged apart, so they pass the station
       side by side instead of fusing into one. */
    tracks.forEach(t => {
      const pts = t.stops.map(id => {
        const s = stops[id], p = s.pos;
        if (s.memberships.length < 2) return p.slice();
        const o = .085;
        return [p[0] + Math.cos(t.theta) * o, p[1], p[2] + Math.sin(t.theta) * o];
      });
      const samples = [];
      const SEG = 14;
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
        for (let j = 0; j < SEG; j++) {
          const u = j / SEG, u2 = u * u, u3 = u2 * u;
          samples.push([0, 1, 2].map(c => .5 * (2 * p1[c] + (-p0[c] + p2[c]) * u +
            (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * u2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * u3)));
        }
      }
      samples.push(pts[pts.length - 1].slice());
      t.samples = samples;
      t.rgb = hexRgb(t.color);
    });
  }());

  function hexRgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  const rgba = (rgb, a) => 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a.toFixed(3) + ')';

  /* a fixed starfield and a few coloured nebulae, seeded so it never jumps */
  let seed = 7;
  const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const stars = Array.from({ length: 520 }, () => {
    const u = rand() * 2 - 1, th = rand() * TAU, r = Math.sqrt(1 - u * u);
    return { d: [r * Math.cos(th) * 60, u * 60, r * Math.sin(th) * 60], m: .25 + rand() * .75, b: rand() < .12 };
  });
  const nebulae = tracks.map(t => {
    const a = t.theta + LAYOUT.twist * .8;
    return { p: [Math.cos(a) * 7.5, 1.2 + rand() * 1.5, Math.sin(a) * 7.5], rgb: t.rgb };
  });

  /* ───────────────────────────────────────────────────────── styles ── */

  const CSS = `
.pw{position:fixed;inset:0;z-index:200;background:#05060B;color:#ECEEF4;font-family:var(--font-sans,'Space Grotesk',sans-serif);
  display:none;overscroll-behavior:contain;-webkit-font-smoothing:antialiased}
.pw.is-open{display:block}
.pw *{box-sizing:border-box}
.pw button{font:inherit}
:where(.pw) button{color:inherit}
.pw :focus-visible{outline:2px solid #fff;outline-offset:2px;border-radius:6px}
.pw:before{content:'';position:absolute;left:0;right:0;top:0;height:170px;z-index:1;pointer-events:none;
  background:linear-gradient(180deg,rgba(5,6,11,.92) 0%,rgba(5,6,11,.6) 55%,rgba(5,6,11,0) 100%)}
.pw-top,.pw-tracks,.pw-card,.pw-step,.pw-hint{z-index:2}
.pw-stage{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:grab}
.pw-stage.is-dragging{cursor:grabbing}.pw-stage.is-pointing{cursor:pointer}
.pw-stage:focus-visible{outline-offset:-4px}
.pw-glass{background:rgba(14,16,26,.72);-webkit-backdrop-filter:blur(18px) saturate(140%);backdrop-filter:blur(18px) saturate(140%);
  border:1px solid rgba(255,255,255,.09);border-radius:18px;box-shadow:0 20px 60px -20px rgba(0,0,0,.7)}
.pw-top{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:16px;
  padding:18px max(22px,env(safe-area-inset-right)) 0 max(22px,env(safe-area-inset-left));pointer-events:none}
.pw-top>*{pointer-events:auto}
.pw-title{font-family:var(--font-script,'Dancing Script',cursive);font-weight:700;font-size:clamp(40px,5vw,60px);line-height:1;margin:0;letter-spacing:0}
.pw-sub{margin:6px 0 0;font-size:14px;color:#A3A8B8;max-width:46ch;line-height:1.45}
.pw-tools{display:flex;gap:8px;align-items:center;flex-shrink:0}
.pw-seg{display:inline-flex;padding:3px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(14,16,26,.6)}
.pw-seg button{border:0;background:none;padding:6px 14px;border-radius:999px;font-size:13px;cursor:pointer;color:#A3A8B8}
.pw-seg button[aria-pressed="true"]{background:#ECEEF4;color:#05060B}
.pw-icon{width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.14);background:rgba(14,16,26,.6);
  display:grid;place-items:center;cursor:pointer;font-size:18px;line-height:1;color:#ECEEF4}
.pw-icon:hover,.pw-seg button[aria-pressed="false"]:hover{color:#fff}
.pw-icon svg{width:16px;height:16px}
.pw-tracks{position:absolute;left:max(22px,env(safe-area-inset-left));top:150px;width:262px;padding:14px;max-height:calc(100% - 230px);overflow:auto}
.pw-q{margin:2px 6px 10px;font:500 11px var(--font-mono,'JetBrains Mono',monospace);letter-spacing:.14em;text-transform:uppercase;color:#A3A8B8}
.pw-track{display:grid;grid-template-columns:14px 1fr;column-gap:10px;width:100%;text-align:left;border:0;background:none;
  padding:9px 8px;border-radius:12px;cursor:pointer;transition:background .2s}
.pw-track:hover{background:rgba(255,255,255,.06)}
.pw-track[aria-pressed="true"]{background:rgba(255,255,255,.1)}
.pw-swatch{grid-row:span 2;width:12px;height:12px;border-radius:50%;margin-top:4px;background:var(--c);box-shadow:0 0 12px var(--c)}
.pw-track-name{font-size:15px;font-weight:600;line-height:1.3}
.pw-track-goal{font-size:13px;color:#A3A8B8;line-height:1.35}
.pw-card{position:absolute;right:max(22px,env(safe-area-inset-right));top:150px;width:min(380px,calc(100% - 44px));
  max-height:calc(100% - 230px);overflow:auto;padding:22px 22px 20px}
.pw-card[hidden],.pw-step[hidden],.pw-list[hidden]{display:none}
.pw-kicker{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;font:500 11px var(--font-mono,'JetBrains Mono',monospace);
  letter-spacing:.1em;text-transform:uppercase;color:#A3A8B8;margin-bottom:10px}
.pw-card h3{margin:0 0 4px;font-size:24px;line-height:1.15;font-weight:600;letter-spacing:-.01em}
.pw-guide{font-size:14px;color:#A3A8B8;margin:0 0 14px}
.pw-can{font-size:15px;line-height:1.5;margin:0 0 16px;color:#D6D9E3}
.pw-can b{color:#fff;font-weight:600}
.pw-dot{display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--c);flex-shrink:0}
.pw-mem{border:1px solid rgba(255,255,255,.09);border-left:3px solid var(--c);border-radius:12px;padding:10px 12px;margin:0 0 10px}
.pw-mem-head{display:flex;justify-content:space-between;gap:10px;font-size:13px;margin-bottom:8px}
.pw-mem-head b{font-weight:600}
.pw-mem-head span{color:#A3A8B8;font-family:var(--font-mono,monospace);font-size:12px;white-space:nowrap}
.pw-mem-nav{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.pw-go{border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.03);border-radius:10px;padding:7px 9px;text-align:left;
  cursor:pointer;font-size:13px;line-height:1.3;min-height:44px}
.pw-go small{display:block;font:500 10px var(--font-mono,monospace);letter-spacing:.08em;text-transform:uppercase;color:#A3A8B8;margin-bottom:2px}
.pw-go:hover{border-color:var(--c);background:rgba(255,255,255,.06)}
.pw-go[disabled]{opacity:.45;cursor:default;border-style:dashed}
.pw-go.next{text-align:right}
.pw-skip{font-size:13px;color:#A3A8B8;line-height:1.5;margin:4px 0 14px}
.pw-link{border:0;background:none;padding:0;color:#fff;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.pw-chs{list-style:none;margin:6px 0 0;padding:0;border-top:1px solid rgba(255,255,255,.08)}
.pw-chs li{display:flex;gap:10px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:14px;line-height:1.35}
.pw-chs .n{font-family:var(--font-mono,monospace);font-size:12px;color:#8E93A6;min-width:24px;padding-top:1px}
.pw-chs a{color:#ECEEF4;text-decoration:none}.pw-chs a:hover{text-decoration:underline}
.pw-chs .planned{color:#8E93A6}
.pw-h4{font:500 11px var(--font-mono,monospace);letter-spacing:.14em;text-transform:uppercase;color:#A3A8B8;margin:16px 0 4px}
.pw-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.pw-btn{display:inline-flex;align-items:center;gap:8px;border-radius:999px;padding:10px 16px;font-size:14px;font-weight:500;
  text-decoration:none;cursor:pointer;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#ECEEF4;min-height:44px}
.pw-btn.primary{background:#ECEEF4;color:#05060B;border-color:#ECEEF4}
.pw-btn:hover{border-color:#fff}
.pw-route{list-style:none;margin:8px 0 0;padding:0;position:relative}
.pw-route:before{content:'';position:absolute;left:11px;top:14px;bottom:14px;width:2px;background:var(--c);opacity:.6}
.pw-route button{position:relative;display:grid;grid-template-columns:24px 1fr auto;gap:10px;align-items:center;width:100%;border:0;
  background:none;padding:6px 6px 6px 0;text-align:left;cursor:pointer;border-radius:10px}
.pw-route button:hover{background:rgba(255,255,255,.05)}
.pw-route .ix{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font:500 11px var(--font-mono,monospace);
  background:#0B0D16;border:2px solid var(--c);color:#ECEEF4}
.pw-route .wip .ix{border-style:dashed;opacity:.7}
.pw-route .t{font-size:14px;line-height:1.3}
.pw-route .t small{display:block;color:#A3A8B8;font-size:12px}
.pw-xs{display:flex;gap:3px}
.pw-xs i{width:7px;height:7px;border-radius:50%;background:var(--x)}
.pw-legend{list-style:none;margin:4px 0 0;padding:0}
.pw-legend li{display:grid;grid-template-columns:34px 1fr;gap:12px;align-items:center;padding:8px 0;font-size:14px;line-height:1.45;color:#D6D9E3}
.pw-legend svg{width:34px;height:24px}
.pw-step{position:absolute;left:50%;bottom:max(20px,env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;align-items:center;
  gap:6px;padding:6px;border-radius:999px}
.pw-step .pw-icon{width:40px;height:40px}
.pw-step-label{font:500 13px var(--font-mono,monospace);padding:0 10px;white-space:nowrap;color:#D6D9E3}
.pw-step-label i{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--c);margin-right:8px;vertical-align:1px}
.pw-play{white-space:nowrap;border-radius:999px;border:0;background:#ECEEF4;color:#05060B;padding:0 16px;height:40px;cursor:pointer;font-size:13px;font-weight:600}
.pw-hint{position:absolute;left:max(22px,env(safe-area-inset-left));bottom:max(18px,env(safe-area-inset-bottom));margin:0;
  font:500 12px var(--font-mono,monospace);color:#7F8497;letter-spacing:.02em}
.pw-list{position:absolute;inset:0;overflow:auto;padding:150px max(22px,env(safe-area-inset-right)) 40px 310px}
.pw-list-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px;max-width:1500px}
.pw-list.has-card{padding-right:430px}
.pw-col{padding:16px 14px 10px}
.pw-col h3{margin:0 0 2px;font-size:17px;display:flex;align-items:center;gap:10px}
.pw-col p{margin:0 0 6px 19px;font-size:13px;color:#A3A8B8}
.pw-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (max-width:860px){
  .pw-top{padding-top:12px}
  .pw-sub{display:none}
  .pw-tracks{top:76px;left:0;right:0;width:auto;max-height:none;display:flex;gap:6px;overflow-x:auto;padding:8px 14px;
    background:none;border:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;scrollbar-width:none}
  .pw-tracks::-webkit-scrollbar{display:none}
  .pw-q{display:none}
  .pw-track{display:flex;align-items:center;gap:8px;width:auto;flex-shrink:0;padding:8px 14px;border-radius:999px;
    background:rgba(14,16,26,.8);border:1px solid rgba(255,255,255,.12)}
  .pw-track-goal{display:none}
  .pw-track-name{font-size:13px;white-space:nowrap}
  .pw-swatch{margin:0;width:10px;height:10px}
  .pw-card{left:10px;right:10px;width:auto;top:auto;bottom:max(10px,env(safe-area-inset-bottom));max-height:52%;padding:18px 18px 16px}
  .pw-card h3{font-size:20px}
  .pw-step{bottom:auto;top:126px}
  .pw-step-name{display:none}
  .pw-hint{display:none}
  .pw-list{padding:136px 12px 40px}
  .pw-list.has-card{padding-right:12px;padding-bottom:56vh}
}
@media (prefers-reduced-motion:reduce){.pw *{transition:none!important}}
`;

  /* ───────────────────────────────────────────────────────── DOM ── */

  const h = (tag, attrs, kids) => {
    const n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(k => {
      if (k === 'class') n.className = attrs[k];
      else if (k === 'text') n.textContent = attrs[k];
      else if (k === 'style') n.setAttribute('style', attrs[k]);
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) n.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
    });
    (kids || []).forEach(c => { if (c != null) n.append(c); });
    return n;
  };
  const svgIcon = d => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = d; return s; };

  let root, stage, ctx, tracksNav, card, stepper, listEl, hint, viewBtns = {};

  function build() {
    document.head.append(h('style', { text: CSS }));
    root = h('div', { class: 'pw', id: 'pathways', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'pw-title' });

    stage = h('canvas', { class: 'pw-stage', tabindex: '0', role: 'img',
      'aria-label': 'A 3D map of seven learning tracks through the guides. Drag or use the arrow keys to turn it, plus and minus to zoom. The List view shows the same routes as text.' });
    ctx = stage.getContext('2d');

    const top = h('div', { class: 'pw-top' }, [
      h('div', null, [
        h('h2', { class: 'pw-title', id: 'pw-title', text: 'Pathways' }),
        h('p', { class: 'pw-sub', text: 'Seven routes through ' + KB.live.length + ' guides. Pick where you want to go, then follow the line — or drag to look around.' }),
      ]),
      h('div', { class: 'pw-tools' }, [
        h('div', { class: 'pw-seg', role: 'group', 'aria-label': 'View' }, [
          viewBtns.map = h('button', { type: 'button', 'aria-pressed': 'true', text: '3D', onclick: () => setView('map') }),
          viewBtns.list = h('button', { type: 'button', 'aria-pressed': 'false', text: 'List', onclick: () => setView('list') }),
        ]),
        h('button', { type: 'button', class: 'pw-icon', 'aria-label': 'Reset the view', title: 'Reset the view', onclick: () => reset(true) },
          [svgIcon('<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>')]),
        h('button', { type: 'button', class: 'pw-icon', 'aria-label': 'Close Pathways', title: 'Close (Esc)', onclick: () => close() },
          [svgIcon('<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>')]),
      ]),
    ]);

    tracksNav = h('nav', { class: 'pw-tracks pw-glass', 'aria-label': 'Tracks' }, [h('p', { class: 'pw-q', text: 'Where do you want to go?' })]);
    tracks.forEach(t => tracksNav.append(h('button', {
      type: 'button', class: 'pw-track', 'data-track': t.id, 'aria-pressed': 'false', style: '--c:' + t.color,
      onclick: () => state.track === t.id && !state.stop ? focusTrack(null) : focusTrack(t.id, true),
    }, [h('span', { class: 'pw-swatch' }), h('span', { class: 'pw-track-name', text: t.name }), h('span', { class: 'pw-track-goal', text: t.goal })])));

    card = h('aside', { class: 'pw-card pw-glass', 'aria-live': 'polite', hidden: true });
    stepper = h('div', { class: 'pw-step pw-glass', hidden: true });
    listEl = h('div', { class: 'pw-list', hidden: true });
    hint = h('p', { class: 'pw-hint', text: 'Drag to turn · scroll or pinch to zoom · right-drag to pan · click a stop' });

    root.append(stage, listEl, top, tracksNav, card, stepper, hint);
    document.body.append(root);
    buildList();
    bindStage();
    root.addEventListener('keydown', onKey);
    window.addEventListener('resize', resize);
  }

  /* ───────────────────────────────────────────────────────── state ── */

  const state = { open: false, view: 'map', track: null, stop: null, hover: null, tour: null, auto: true };
  const cam = { yaw: .55, pitch: .38, dist: 13, target: [0, .1, 0], fov: 46 * Math.PI / 180 };
  const HOME = { yaw: .55, pitch: .38, dist: 13, target: [0, .1, 0] };
  let W = 0, H = 0, DPR = 1, F = 1, shiftX = 0, shiftTarget = 0, shiftY = 0, shiftYTarget = 0;
  let fly = null, raf = 0, last = 0, spin = 0, lastInput = 0, returnFocus = null, onCloseCb = null;

  function resize() {
    if (!state.open) return;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = root.clientWidth; H = root.clientHeight;
    stage.width = Math.round(W * DPR); stage.height = Math.round(H * DPR);
    F = (H / 2) / Math.tan(cam.fov / 2);
    if (W < 860) F *= Math.min(1, W / 760);   /* narrow screens: pull back */
  }

  /* world → screen: [x, y, depth, scale] */
  function project(p) {
    const x = p[0] - cam.target[0], y = p[1] - cam.target[1], z = p[2] - cam.target[2];
    const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
    const x1 = x * cy - z * sy, z1 = x * sy + z * cy;
    const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
    const y1 = y * cp + z1 * sp, z2 = -y * sp + z1 * cp;
    const depth = z2 + cam.dist;
    const s = F / Math.max(depth, .1);
    return [W / 2 + shiftX + x1 * s, H / 2 + shiftY - y1 * s + (W < 860 ? 30 : 10), depth, s];
  }
  const fog = depth => Math.max(.28, Math.min(1, 1.35 - (depth - cam.dist) / 9));

  /* ───────────────────────────────────────────────────────── render ── */

  function frame(now) {
    raf = 0;
    if (!state.open) return;
    const dt = Math.min(.05, (now - last) / 1000 || 0);
    last = now;
    let moving = false;
    if (fly) {
      const k = Math.min(1, (now - fly.t0) / fly.dur);
      const e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      ['yaw', 'pitch', 'dist'].forEach(f => { if (fly.to[f] != null) cam[f] = fly.from[f] + (fly.to[f] - fly.from[f]) * e; });
      if (fly.to.target) for (let c = 0; c < 3; c++) cam.target[c] = fly.from.target[c] + (fly.to.target[c] - fly.from.target[c]) * e;
      if (k >= 1) fly = null;
      moving = true;
    }
    if (Math.abs(spin) > .0001) { cam.yaw += spin; spin *= .92; moving = true; }
    if (state.auto && !reduceMotion.matches && now - lastInput > 4000 && !state.stop) { cam.yaw += dt * .06; moving = true; }
    if (Math.abs(shiftTarget - shiftX) > .5) { shiftX += (shiftTarget - shiftX) * Math.min(1, dt * 8); moving = true; } else shiftX = shiftTarget;
    if (Math.abs(shiftYTarget - shiftY) > .5) { shiftY += (shiftYTarget - shiftY) * Math.min(1, dt * 8); moving = true; } else shiftY = shiftYTarget;
    if (state.view === 'map') draw(now);
    if (state.tour && now >= state.tour.next) tourStep();
    if (moving || state.stop || state.hover || state.tour || state.auto) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf && state.open) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  function draw(now) {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    /* sky */
    const g = ctx.createRadialGradient(W * .5 + shiftX, H * .42, 0, W * .5, H * .5, Math.max(W, H) * .8);
    g.addColorStop(0, '#121730'); g.addColorStop(.55, '#080A14'); g.addColorStop(1, '#04050A');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    /* stars sit at infinity: rotate with the camera, never translate */
    const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw), cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
    ctx.globalCompositeOperation = 'lighter';
    stars.forEach(st => {
      const x1 = st.d[0] * cy - st.d[2] * sy, z1 = st.d[0] * sy + st.d[2] * cy;
      const y1 = st.d[1] * cp + z1 * sp, z2 = -st.d[1] * sp + z1 * cp;
      if (z2 < -10) return;
      const s = F / (z2 + 62);
      const x = W / 2 + shiftX * .3 + x1 * s, y = H / 2 - y1 * s;
      if (x < 0 || y < 0 || x > W || y > H) return;
      ctx.fillStyle = st.b ? 'rgba(190,210,255,' + (.5 * st.m) + ')' : 'rgba(255,255,255,' + (.35 * st.m) + ')';
      ctx.fillRect(x, y, st.b ? 1.6 : 1, st.b ? 1.6 : 1);
    });
    nebulae.forEach(nb => {
      const q = project(nb.p);
      if (q[2] < .5) return;
      const r = 4.2 * q[3];
      const ng = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r);
      ng.addColorStop(0, rgba(nb.rgb, .08)); ng.addColorStop(1, rgba(nb.rgb, 0));
      ctx.fillStyle = ng;
      ctx.fillRect(q[0] - r, q[1] - r, r * 2, r * 2);
    });
    ctx.globalCompositeOperation = 'source-over';

    /* ground plate: rings, the axis, each track's shadow */
    const y0 = LAYOUT.floor;
    ctx.lineWidth = 1;
    [1, 2, 3, 4, 5].forEach(r => {
      ctx.beginPath();
      for (let i = 0; i <= 96; i++) {
        const a = i / 96 * TAU, q = project([Math.cos(a) * r, y0, Math.sin(a) * r]);
        i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]);
      }
      ctx.strokeStyle = 'rgba(160,175,220,' + (r === 5 ? .16 : .08) + ')';
      ctx.stroke();
    });
    const a0 = project([0, y0, 0]), a1 = project([0, LAYOUT.height / 2 + .6, 0]);
    ctx.strokeStyle = 'rgba(160,175,220,.14)';
    ctx.setLineDash([2, 5]);
    ctx.beginPath(); ctx.moveTo(a0[0], a0[1]); ctx.lineTo(a1[0], a1[1]); ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(160,175,220,.55)';
    ctx.textAlign = 'center';
    ctx.fillText('DEEPER', a1[0], a1[1] - 8);
    ctx.fillText('FOUNDATIONS', a0[0], a0[1] + 16);

    const focus = state.track ? trackById[state.track] : null;
    const trackAlpha = t => !focus || focus === t ? 1 : .13;

    /* project everything once */
    const proj = new Map();
    stopList.forEach(s => proj.set(s, project(s.pos)));
    tracks.forEach(t => { t.proj = t.samples.map(project); });

    /* glow pass, additive, order-free */
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    tracks.forEach(t => {
      const a = trackAlpha(t);
      ctx.beginPath();
      t.proj.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]));
      ctx.strokeStyle = rgba(t.rgb, .10 * a);
      ctx.lineWidth = focus === t ? 14 : 10;
      ctx.stroke();
      ctx.strokeStyle = rgba(t.rgb, .16 * a);
      ctx.lineWidth = 4;
      ctx.stroke();
    });
    ctx.globalCompositeOperation = 'source-over';

    /* depth-sorted line chunks and stops */
    const items = [];
    tracks.forEach(t => {
      const P = t.proj, a = trackAlpha(t);
      for (let i = 0; i < P.length - 1; i += 3) {
        const j = Math.min(P.length - 1, i + 3);
        let d = 0, s = 0;
        for (let k = i; k <= j; k++) { d += P[k][2]; s += P[k][3]; }
        const n = j - i + 1;
        items.push({ kind: 0, t, i, j, depth: d / n, s: s / n, a });
      }
    });
    stopList.forEach(s => items.push({ kind: 1, s, q: proj.get(s), depth: proj.get(s)[2] - .05 }));
    items.sort((a, b) => b.depth - a.depth);

    const pulse = .5 + .5 * Math.sin(now / 420);
    items.forEach(it => {
      if (it.kind === 0) {
        const P = it.t.proj;
        ctx.beginPath();
        for (let k = it.i; k <= it.j; k++) k === it.i ? ctx.moveTo(P[k][0], P[k][1]) : ctx.lineTo(P[k][0], P[k][1]);
        ctx.strokeStyle = rgba(it.t.rgb, it.a * fog(it.depth));
        ctx.lineWidth = Math.max(1.2, .034 * it.s) * (focus === it.t ? 1.35 : 1);
        ctx.stroke();
        return;
      }
      drawStop(it.s, it.q, focus, pulse);
    });

    drawLabels(proj, focus);
  }

  function stopRadius(s, q) { return Math.max(3.2, (.055 + .011 * Math.sqrt(s.items.length || 4)) * q[3]); }

  function drawStop(s, q, focus, pulse) {
    if (q[2] < .3) return;
    const onFocus = !focus || s.memberships.some(m => m.track === focus);
    const a = (onFocus ? 1 : .22) * fog(q[2]);
    const sel = state.stop === s.id, hov = state.hover === s.id;
    let r = stopRadius(s, q) * (hov ? 1.25 : 1) * (sel ? 1.2 : 1);
    const mem = s.memberships;
    const main = (focus && mem.find(m => m.track === focus) || mem[0]).track;
    if (!s.wip) {
      ctx.globalCompositeOperation = 'lighter';
      const gg = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r * 3.4);
      gg.addColorStop(0, rgba(main.rgb, .38 * a)); gg.addColorStop(1, rgba(main.rgb, 0));
      ctx.fillStyle = gg;
      ctx.beginPath(); ctx.arc(q[0], q[1], r * 3.4, 0, TAU); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, TAU);
    ctx.fillStyle = 'rgba(9,11,20,' + (.92 * Math.max(a, .5)) + ')';
    ctx.fill();
    ctx.lineWidth = Math.max(1.6, r * .32);
    if (s.wip) {
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = 'rgba(200,205,220,' + (.75 * a) + ')';
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (mem.length > 1) {
      /* interchange: one arc per track through it */
      const seg = TAU / mem.length;
      mem.forEach((m, i) => {
        ctx.beginPath();
        ctx.arc(q[0], q[1], r, -Math.PI / 2 + i * seg + .08, -Math.PI / 2 + (i + 1) * seg - .08);
        ctx.strokeStyle = rgba(m.track.rgb, a);
        ctx.stroke();
      });
      ctx.beginPath(); ctx.arc(q[0], q[1], r * .38, 0, TAU);
      ctx.fillStyle = 'rgba(255,255,255,' + (.9 * a) + ')';
      ctx.fill();
    } else {
      ctx.strokeStyle = rgba(main.rgb, a);
      ctx.stroke();
    }
    if (sel) {
      ctx.beginPath(); ctx.arc(q[0], q[1], r + 6 + pulse * 4, 0, TAU);
      ctx.strokeStyle = 'rgba(255,255,255,' + (.35 + .4 * (1 - pulse)) + ')';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    q.r = r;
  }

  /* Labels are placed most-important first and skipped where they would
     collide, so the map stays readable at any angle. */
  function drawLabels(proj, focus) {
    const placed = [];
    const cands = [];
    stopList.forEach(s => {
      const q = proj.get(s);
      if (q[2] < .3 || q[0] < -40 || q[0] > W + 40 || q[1] < 0 || q[1] > H) return;
      const onFocus = focus && s.memberships.some(m => m.track === focus);
      const start = s.memberships.some(m => m.i === 0);
      let pri = 100 + q[3] * .5;
      if (s.memberships.length > 1) pri += 120;
      if (start) pri += 200;
      if (onFocus) pri += 500;
      if (focus && !onFocus) pri -= 300;
      if (state.stop === s.id) pri = 10000;
      if (state.hover === s.id) pri = 9000;
      cands.push({ s, q, pri, onFocus, start });
    });
    cands.sort((a, b) => b.pri - a.pri);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    cands.forEach(c => {
      if (c.pri < 0) return;
      const strong = c.pri >= 9000;
      const name = c.s.name;
      const sub = strong || (c.onFocus && focus) ? c.s.guide : (c.start && !focus ? 'start' : '');
      ctx.font = (strong ? '600 14px' : '500 12px') + ' "Space Grotesk", sans-serif';
      const w1 = ctx.measureText(name).width;
      ctx.font = '500 10px "JetBrains Mono", monospace';
      const w2 = sub ? ctx.measureText(sub.toUpperCase()).width : 0;
      const r = (c.q.r || 6) + 7;
      const x = c.q[0] + r, y = c.q[1];
      const box = { x: x - 4, y: y - (sub ? 14 : 9), w: Math.max(w1, w2) + 8, h: sub ? 30 : 18 };
      if (!strong && placed.some(b => box.x < b.x + b.w && box.x + box.w > b.x && box.y < b.y + b.h && box.y + box.h > b.y)) return;
      if (!strong && placed.length > (focus ? 40 : 26)) return;
      placed.push(box);
      const a = strong ? 1 : (c.onFocus || !focus ? 1 : .5) * fog(c.q[2]);
      ctx.lineJoin = 'round';
      ctx.font = (strong ? '600 14px' : '500 12px') + ' "Space Grotesk", sans-serif';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(5,6,11,.88)';
      ctx.strokeText(name, x, sub ? y - 6 : y);
      ctx.fillStyle = 'rgba(236,238,244,' + a + ')';
      ctx.fillText(name, x, sub ? y - 6 : y);
      if (sub) {
        ctx.font = '500 10px "JetBrains Mono", monospace';
        ctx.strokeText(sub.toUpperCase(), x, y + 9);
        const tr = (focus && c.s.memberships.find(m => m.track === focus) || c.s.memberships[0]).track;
        ctx.fillStyle = sub === 'start' ? rgba(tr.rgb, a) : 'rgba(163,168,184,' + a + ')';
        ctx.fillText(sub.toUpperCase(), x, y + 9);
      }
    });
    ctx.textBaseline = 'alphabetic';
  }

  /* ───────────────────────────────────────────────────────── input ── */

  const pointers = new Map();
  let drag = null, pinch = null;

  function pick(x, y) {
    let best = null, bd = 1e9;
    stopList.forEach(s => {
      const q = project(s.pos);
      if (q[2] < .3) return;
      const r = stopRadius(s, q) + 10;
      const d = Math.hypot(q[0] - x, q[1] - y);
      if (d < r && q[2] + d * .01 < bd) { bd = q[2] + d * .01; best = s; }
    });
    return best;
  }

  function userInput() { lastInput = performance.now(); state.auto = false; if (state.tour) stopTour(); }

  function bindStage() {
    stage.addEventListener('contextmenu', e => e.preventDefault());
    stage.addEventListener('pointerdown', e => {
      stage.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, [e.clientX, e.clientY]);
      userInput();
      fly = null;
      if (pointers.size === 2) {
        const [a, b] = Array.from(pointers.values());
        pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), dist: cam.dist, mx: (a[0] + b[0]) / 2, my: (a[1] + b[1]) / 2 };
        drag = null;
        return;
      }
      drag = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, moved: 0, pan: e.button === 2 || e.shiftKey };
      spin = 0;
    });
    stage.addEventListener('pointermove', e => {
      if (pointers.has(e.pointerId)) pointers.set(e.pointerId, [e.clientX, e.clientY]);
      if (pinch && pointers.size === 2) {
        const [a, b] = Array.from(pointers.values());
        const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        cam.dist = clampDist(pinch.dist * pinch.d / Math.max(d, 1));
        const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
        pan(mx - pinch.mx, my - pinch.my);
        pinch.mx = mx; pinch.my = my;
        kick();
        return;
      }
      if (drag) {
        const dx = e.clientX - drag.lx, dy = e.clientY - drag.ly;
        drag.lx = e.clientX; drag.ly = e.clientY;
        drag.moved += Math.abs(dx) + Math.abs(dy);
        if (drag.moved > 4) stage.classList.add('is-dragging');
        if (drag.pan) pan(dx, dy);
        else {
          cam.yaw -= dx * .0065;
          cam.pitch = Math.max(-.15, Math.min(1.35, cam.pitch + dy * .005));
          spin = -dx * .0065;
        }
        kick();
        return;
      }
      if (e.pointerType === 'mouse') {
        const s = pick(e.clientX, e.clientY);
        const id = s ? s.id : null;
        if (id !== state.hover) { state.hover = id; stage.classList.toggle('is-pointing', !!s); kick(); }
      }
    });
    const end = e => {
      pointers.delete(e.pointerId);
      if (pointers.size < 2) pinch = null;
      stage.classList.remove('is-dragging');
      if (drag && drag.moved < 6 && e.type === 'pointerup') {
        const s = pick(e.clientX, e.clientY);
        if (s) selectStop(s.id, null, true); else if (state.stop) clearStop();
      }
      if (drag && drag.moved < 6) spin = 0;
      drag = null;
      kick();
    };
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);
    stage.addEventListener('pointerleave', () => { if (state.hover) { state.hover = null; kick(); } });
    stage.addEventListener('wheel', e => {
      e.preventDefault();
      userInput();
      fly = null;
      cam.dist = clampDist(cam.dist * Math.exp(e.deltaY * (e.ctrlKey ? .01 : .0014)));
      kick();
    }, { passive: false });
  }

  const clampDist = d => Math.max(3.5, Math.min(22, d));
  function pan(dx, dy) {
    const k = cam.dist / F;
    const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
    cam.target[0] -= cy * dx * k;
    cam.target[2] += sy * dx * k;
    cam.target[1] += dy * k;
  }

  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (e.key === 'Tab') return trapTab(e);
    if (e.target !== stage) return;
    const step = e.shiftKey ? .3 : .1;
    const k = { ArrowLeft: () => { cam.yaw += step; }, ArrowRight: () => { cam.yaw -= step; },
      ArrowUp: () => { cam.pitch = Math.min(1.35, cam.pitch + step * .6); }, ArrowDown: () => { cam.pitch = Math.max(-.15, cam.pitch - step * .6); },
      '+': () => { cam.dist = clampDist(cam.dist * .88); }, '=': () => { cam.dist = clampDist(cam.dist * .88); },
      '-': () => { cam.dist = clampDist(cam.dist / .88); } }[e.key];
    if (k) { e.preventDefault(); userInput(); fly = null; k(); kick(); }
  }

  function trapTab(e) {
    const f = Array.from(root.querySelectorAll('button, a[href], canvas[tabindex], [tabindex="0"]'))
      .filter(n => !n.closest('[hidden]') && n.offsetParent !== null && !n.disabled);
    if (!f.length) return;
    const i = f.indexOf(document.activeElement);
    if (e.shiftKey && (i <= 0)) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  }

  /* ───────────────────────────────────────────────────────── camera ── */

  function flyTo(to, dur) {
    if (reduceMotion.matches || !dur) {
      ['yaw', 'pitch', 'dist'].forEach(f => { if (to[f] != null) cam[f] = to[f]; });
      if (to.target) cam.target = to.target.slice();
      fly = null;
    } else {
      /* turn the short way round */
      if (to.yaw != null) { while (to.yaw - cam.yaw > Math.PI) to.yaw -= TAU; while (cam.yaw - to.yaw > Math.PI) to.yaw += TAU; }
      fly = { from: { yaw: cam.yaw, pitch: cam.pitch, dist: cam.dist, target: cam.target.slice() }, to, t0: performance.now(), dur };
    }
    kick();
  }

  /* the yaw that brings a point round to face the camera */
  const facingYaw = p => Math.atan2(-p[0], -p[2]) + Math.PI;

  function frameTrack(t) {
    const pts = t.stops.map(id => stops[id].pos);
    const c = [0, 1, 2].map(i => pts.reduce((a, p) => a + p[i], 0) / pts.length);
    const rad = Math.max(...pts.map(p => Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2])));
    flyTo({ target: c, dist: clampDist(rad * 2.9 + 2), yaw: facingYaw(c) + .5, pitch: .38 }, 1100);
  }

  function reset(animate) {
    stopTour();
    state.track = null; state.stop = null;
    syncTracks();
    showIntro();
    setHash();
    flyTo({ yaw: HOME.yaw, pitch: HOME.pitch, dist: HOME.dist, target: HOME.target.slice() }, animate ? 900 : 0);
  }

  /* ───────────────────────────────────────────────────────── actions ── */

  function focusTrack(id, frame) {
    stopTour();
    state.track = id;
    state.stop = null;
    syncTracks();
    if (id) {
      const t = trackById[id];
      showTrackCard(t);
      if (frame && state.view === 'map') frameTrack(t);
      if (state.view === 'list') { const col = listEl.querySelector('[data-col="' + id + '"]'); if (col) col.scrollIntoView({ block: 'nearest', behavior: reduceMotion.matches ? 'auto' : 'smooth' }); }
    } else showIntro();
    setHash();
  }

  function selectStop(id, trackId, fromMap) {
    const s = stops[id];
    if (!s) return;
    if (trackId) state.track = trackId;
    else if (state.track && !s.memberships.some(m => m.track.id === state.track)) state.track = null;
    if (!state.track && s.memberships.length === 1) state.track = s.memberships[0].track.id;
    state.stop = id;
    syncTracks();
    showStopCard(s);
    if (state.view === 'map') {
      const p = s.pos;
      flyTo({ target: p.slice(), dist: clampDist(Math.min(cam.dist, 7.2)), yaw: fromMap ? cam.yaw : facingYaw(p) + .35 }, 1000);
    }
    setHash();
  }

  function clearStop() {
    state.stop = null;
    if (state.track) showTrackCard(trackById[state.track]); else showIntro();
    syncTracks();
    setHash();
    kick();
  }

  function startTour(id) {
    const t = trackById[id];
    if (!t) return;
    state.track = id;
    const at = state.stop ? t.stops.indexOf(state.stop) : -1;
    state.tour = { track: t, i: at >= 0 && at < t.stops.length - 1 ? at : -1, next: 0 };
    state.auto = false;
    tourStep();
  }
  function tourStep() {
    const tr = state.tour;
    if (!tr) return;
    tr.i++;
    if (tr.i >= tr.track.stops.length) { stopTour(); return; }
    const keep = state.tour;
    selectStop(tr.track.stops[tr.i], tr.track.id);
    state.tour = keep;
    tr.next = performance.now() + (reduceMotion.matches ? 4200 : 3000);
    renderStepper();
    kick();
  }
  function stopTour() { if (state.tour) { state.tour = null; renderStepper(); } }

  /* ───────────────────────────────────────────────────────── panels ── */

  function syncTracks() {
    tracksNav.querySelectorAll('.pw-track').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.track === state.track)));
    /* centre the map in the space the side panels leave */
    if (W >= 860) {
      const left = tracksNav.getBoundingClientRect().right + 16;
      const right = card.hidden ? W - 16 : card.getBoundingClientRect().left - 16;
      shiftTarget = (left + right) / 2 - W / 2;
      shiftYTarget = 0;
    } else {
      /* phones: the card is a bottom sheet, so lift the map above it */
      shiftTarget = 0;
      shiftYTarget = card.hidden ? 0 : -Math.min(H * .24, card.getBoundingClientRect().height * .5);
    }
    renderStepper();
    kick();
  }

  function setCard(nodes) {
    card.replaceChildren(...nodes);
    card.hidden = false;
    card.scrollTop = 0;
    listEl.classList.add('has-card');
    syncTracks();
  }

  const legendSvg = kind => {
    const s = svgIcon({
      line: '<path d="M2 16 C10 4, 22 20, 32 8" fill="none" stroke="#5AB1FF" stroke-width="3" stroke-linecap="round"/>',
      stop: '<circle cx="17" cy="12" r="6" fill="#0B0D16" stroke="#FFC14D" stroke-width="2.4"/>',
      inter: '<circle cx="17" cy="12" r="7" fill="#0B0D16" stroke="#FF6FB3" stroke-width="2.6" stroke-dasharray="10 1.5"/><path d="M17 5 a7 7 0 0 1 6.06 10.5" fill="none" stroke="#7CE27B" stroke-width="2.6"/><circle cx="17" cy="12" r="2.6" fill="#fff"/>',
      wip: '<circle cx="17" cy="12" r="6" fill="none" stroke="#C8CDDC" stroke-width="2" stroke-dasharray="3 3"/>',
      height: '<path d="M17 21V4M12 9l5-5 5 5" fill="none" stroke="#A3A8B8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    }[kind]);
    s.setAttribute('viewBox', '0 0 34 24');
    return s;
  };

  function showIntro() {
    if (W && W < 860) { card.hidden = true; listEl.classList.remove('has-card'); syncTracks(); return; }
    const first = trackById.swe ? trackById.swe : tracks[0];
    setCard([
      h('div', { class: 'pw-kicker', text: 'How to read the map' }),
      h('h3', { text: 'Every line is a way through the guides' }),
      h('ul', { class: 'pw-legend' }, [
        h('li', null, [legendSvg('line'), h('span', { text: 'A track: one route from start to finish. Pick one on the left.' })]),
        h('li', null, [legendSvg('stop'), h('span', { text: 'A stop: a few chapters of one guide. Bigger dots hold more.' })]),
        h('li', null, [legendSvg('inter'), h('span', { text: 'An interchange: tracks meet here. Change lines to switch direction.' })]),
        h('li', null, [legendSvg('height'), h('span', { text: 'Height is depth: foundations at the bottom, the deep end at the top.' })]),
        h('li', null, [legendSvg('wip'), h('span', { text: 'Dashed: a guide still being written.' })]),
      ]),
      h('p', { class: 'pw-skip' }, [
        'New to all of it? Start with ',
        h('button', { type: 'button', class: 'pw-link', text: first.name, onclick: () => focusTrack(first.id, true) }),
        ' — every other track is a turn off it.',
      ]),
    ]);
  }

  function showTrackCard(t) {
    const route = h('ol', { class: 'pw-route', style: '--c:' + t.color });
    t.stops.forEach((id, i) => {
      const s = stops[id];
      const others = s.memberships.filter(m => m.track !== t);
      route.append(h('li', { class: s.wip ? 'wip' : '' }, [h('button', { type: 'button', onclick: () => selectStop(id, t.id) }, [
        h('span', { class: 'ix', text: String(i + 1) }),
        h('span', { class: 't' }, [s.name, h('small', { text: s.guide + (s.wip ? ' · in progress' : '') })]),
        others.length ? h('span', { class: 'pw-xs', title: 'Change here for ' + others.map(m => m.track.name).join(', ') },
          others.map(m => h('i', { style: '--x:' + m.track.color }))) : null,
      ])]));
    });
    setCard([
      h('div', { class: 'pw-kicker' }, [h('span', { class: 'pw-dot', style: '--c:' + t.color }), 'Track · ' + t.stops.length + ' stops · ' + t.chapters + ' chapters']),
      h('h3', { text: t.name }),
      h('p', { class: 'pw-guide', text: t.goal + '.' }),
      h('div', { class: 'pw-actions' }, [
        h('button', { type: 'button', class: 'pw-btn primary', text: 'Start at stop 1 →', onclick: () => selectStop(t.stops[0], t.id) }),
        reduceMotion.matches ? null : h('button', { type: 'button', class: 'pw-btn', text: '▶ Fly the route', onclick: () => startTour(t.id) }),
      ]),
      h('div', { class: 'pw-h4', text: 'The route' }),
      route,
    ]);
  }

  function showStopCard(s) {
    const focus = state.track ? trackById[state.track] : null;
    const kids = [];
    const range = chapterRange(s);
    kids.push(h('div', { class: 'pw-kicker', text:
      (s.memberships.length > 1 ? 'Interchange · ' + s.memberships.length + ' tracks' : 'Stop') +
      ' · ' + countOf(s) + (range ? ' · ' + range : '') }));
    kids.push(h('h3', { text: s.name }));
    kids.push(h('p', { class: 'pw-guide', text: 'in ' + s.guide }));
    kids.push(h('p', { class: 'pw-can' }, [h('b', { text: s.wip ? 'Once it ships you will ' : 'After this you can ' }), s.can + '.']));

    /* where this stop sits on each track through it, with the way on */
    const mems = s.memberships.slice().sort((a, b) => (b.track === focus) - (a.track === focus));
    mems.forEach(m => {
      const t = m.track;
      const prev = t.stops[m.i - 1], next = t.stops[m.i + 1];
      kids.push(h('div', { class: 'pw-mem', style: '--c:' + t.color }, [
        h('div', { class: 'pw-mem-head' }, [h('b', { text: t.name }), h('span', { text: 'stop ' + (m.i + 1) + ' of ' + m.n })]),
        h('div', { class: 'pw-mem-nav' }, [
          h('button', { type: 'button', class: 'pw-go', disabled: !prev, onclick: () => selectStop(prev, t.id) },
            [h('small', { text: prev ? '← Before' : 'Start here' }), prev ? stops[prev].name : 'Nothing before this']),
          h('button', { type: 'button', class: 'pw-go next', disabled: !next, onclick: () => selectStop(next, t.id) },
            [h('small', { text: next ? 'Next →' : 'End of track' }), next ? stops[next].name : 'You made it']),
        ]),
      ]));
    });
    const fm = focus && s.memberships.find(m => m.track === focus);
    if (fm && fm.i < fm.n - 2) {
      const jump = focus.stops[fm.i + 2];
      kids.push(h('p', { class: 'pw-skip' }, ['Can you already ' + s.can + '? Skip ahead to ',
        h('button', { type: 'button', class: 'pw-link', text: stops[jump].name, onclick: () => selectStop(jump, focus.id) }), '.']));
    }

    const actions = h('div', { class: 'pw-actions' });
    if (s.wip) {
      actions.append(h('a', { class: 'pw-btn', href: GH + s.repoId, target: '_blank', rel: 'noopener', text: 'Follow it on GitHub ↗' }));
    } else {
      const firstCh = s.items.find(c => c.u);
      const href = firstCh ? s.repo.base + firstCh.u : s.repo.url;
      actions.append(h('a', { class: 'pw-btn primary', href, target: '_blank', rel: 'noopener', text: (firstCh ? 'Start reading' : 'Open ' + s.guide) + ' ↗' }));
    }
    if (focus && !state.tour && !reduceMotion.matches && fm && fm.i < fm.n - 1)
      actions.append(h('button', { type: 'button', class: 'pw-btn', text: '▶ Fly on from here', onclick: () => startTour(focus.id) }));
    kids.push(actions);

    if (s.items.length) {
      kids.push(h('div', { class: 'pw-h4', text: s.unit === 'metrics' ? 'Metrics' : 'Chapters' }));
      const ol = h('ol', { class: 'pw-chs' });
      s.items.forEach(c => {
        ol.append(h('li', null, [
          h('span', { class: 'n', text: c.n }),
          c.u ? h('a', { href: s.repo.base + c.u, target: '_blank', rel: 'noopener', text: c.t })
              : h('span', { class: s.unit === 'metrics' ? '' : 'planned', text: c.t + (s.unit === 'metrics' ? '' : ' (planned)') }),
        ]));
      });
      kids.push(ol);
    }
    setCard(kids);
  }

  function renderStepper() {
    const t = state.track ? trackById[state.track] : null;
    const i = t && state.stop ? t.stops.indexOf(state.stop) : -1;
    if (!t || state.view !== 'map') { stepper.hidden = true; return; }
    stepper.hidden = false;
    stepper.style.setProperty('--c', t.color);
    const go = d => () => { stopTour(); const j = i < 0 ? 0 : i + d; if (j >= 0 && j < t.stops.length) selectStop(t.stops[j], t.id); };
    stepper.replaceChildren(
      h('button', { type: 'button', class: 'pw-icon', 'aria-label': 'Previous stop', disabled: i <= 0, onclick: go(-1) },
        [svgIcon('<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>')]),
      h('span', { class: 'pw-step-label', 'aria-live': 'polite' }, [h('i'), h('span', { class: 'pw-step-name', text: t.name + ' · ' }), i < 0 ? t.stops.length + ' stops' : (i + 1) + ' / ' + t.stops.length]),
      h('button', { type: 'button', class: 'pw-icon', 'aria-label': 'Next stop', disabled: i >= t.stops.length - 1, onclick: go(1) },
        [svgIcon('<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>')]),
      reduceMotion.matches ? null : h('button', { type: 'button', class: 'pw-play', onclick: () => state.tour ? stopTour() : startTour(t.id) },
        [state.tour ? 'Pause' : '▶ Fly']),
    );
  }

  function buildList() {
    const grid = h('div', { class: 'pw-list-grid' });
    tracks.forEach(t => {
      const route = h('ol', { class: 'pw-route', style: '--c:' + t.color });
      t.stops.forEach((id, i) => {
        const s = stops[id];
        const others = s.memberships.filter(m => m.track !== t);
        route.append(h('li', { class: s.wip ? 'wip' : '' }, [h('button', { type: 'button', onclick: () => selectStop(id, t.id) }, [
          h('span', { class: 'ix', text: String(i + 1) }),
          h('span', { class: 't' }, [s.name, h('small', { text: s.guide + ' · ' + countOf(s) })]),
          others.length ? h('span', { class: 'pw-xs', title: 'Change here for ' + others.map(m => m.track.name).join(', ') },
            others.map(m => h('i', { style: '--x:' + m.track.color }))) : null,
        ])]));
      });
      grid.append(h('section', { class: 'pw-col pw-glass', 'data-col': t.id, 'aria-label': t.name }, [
        h('h3', null, [h('span', { class: 'pw-dot', style: '--c:' + t.color }), t.name]),
        h('p', { text: t.goal }),
        route,
      ]));
    });
    listEl.append(grid);
  }

  function setView(v) {
    state.view = v;
    viewBtns.map.setAttribute('aria-pressed', String(v === 'map'));
    viewBtns.list.setAttribute('aria-pressed', String(v === 'list'));
    listEl.hidden = v !== 'list';
    stage.style.visibility = v === 'map' ? '' : 'hidden';
    hint.hidden = v !== 'map';
    if (v === 'list') {
      stopTour();
      const col = state.track && listEl.querySelector('[data-col="' + state.track + '"]');
      if (col) col.scrollIntoView({ block: 'nearest' });
    }
    renderStepper();
    kick();
  }

  /* ───────────────────────────────────────────────────────── URL ── */

  function setHash() {
    if (!state.open || !history.replaceState) return;
    const parts = ['pathways'];
    if (state.track) parts.push(state.track);
    if (state.stop) parts.push(state.stop);
    const h2 = '#' + parts.join('/');
    if (location.hash !== h2) history.replaceState(null, '', location.pathname + location.search + h2);
  }

  function applyHash(hash) {
    const parts = (hash || '').replace(/^#/, '').split('/').slice(1).map(decodeURIComponent);
    const t = parts.find(p => trackById[p]);
    const s = parts.find(p => stops[p] && stops[p].memberships.length);
    if (s) selectStop(s, t || null);
    else if (t) focusTrack(t, true);
  }

  /* ───────────────────────────────────────────────────────── open / close ── */

  function open(opts) {
    opts = opts || {};
    if (!root) build();
    onCloseCb = opts.onClose || null;
    if (!state.open) {
      returnFocus = document.activeElement;
      state.open = true;
      root.classList.add('is-open');
      document.documentElement.classList.add('pw-open');
      document.documentElement.style.overflow = 'hidden';
      resize();
      state.auto = true;
      lastInput = 0;
      cam.yaw = HOME.yaw - .9; cam.pitch = HOME.pitch; cam.dist = HOME.dist * 1.6; cam.target = HOME.target.slice();
      state.track = null; state.stop = null;
      syncTracks();
      showIntro();
      flyTo({ yaw: HOME.yaw, dist: HOME.dist }, 1600);
      stage.focus({ preventScroll: true });
    }
    if (opts.hash) applyHash(opts.hash);
    setHash();
    kick();
  }

  function close() {
    if (!state.open) return;
    state.open = false;
    stopTour();
    root.classList.remove('is-open');
    document.documentElement.classList.remove('pw-open');
    document.documentElement.style.overflow = '';
    if (history.replaceState && /^#pathways/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
    if (returnFocus && returnFocus.focus) returnFocus.focus({ preventScroll: true });
    if (onCloseCb) onCloseCb();
  }

  window.Pathways = {
    open, close,
    isOpen: () => state.open,
    /* used by the home page's chapter panels: which tracks pass through a guide */
    stopsFor: repoId => stopList.filter(s => s.repoId === repoId),
  };
}());
