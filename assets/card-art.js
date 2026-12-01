/* ═══════════════════════════════════════════════════════════════════════
   CARD ART — generative artwork for the Knowledge Base cards.

   Every live card gets its own piece, drawn by one fragment shader that
   knows twenty-one motifs. Each motif is a picture of its guide's subject:
   attention as warped silk, Vision as an iris, Chips as an iridescent
   wafer, Quantization as a smooth field crushed into steps, Hardware as a die
   floorplan on blueprint paper, and so on.

   How it runs
     · One WebGL context, never attached to the page. Each card is rendered
       into it once, at the card's real pixel size, and the result is
       copied into a plain 2D canvas inside the card — the "poster". Twenty
       cards cost one GL context, not twenty (browsers cap them near 16).
     · Posters are baked lazily, as cards approach the viewport.
     · Motion artwork, Apple Music style: while the pointer is over a card
       (or, on touch screens, while the card sits mid-screen) the shader
       runs live and the piece plays. When it stops, the poster fades back
       in over the last frame, so the card always settles on the same
       image it was checked against for contrast.
     · Text stays legible on any art. After a bake, the pixels behind the
       title, description, badge and arrow are sampled. The script picks a
       dark or light ink per zone (top text and footer separately), and if
       neither clears WCAG AA it adds the faintest scrim that does: 4.5:1
       for body text, 3:1 for the large title and the arrow.
     · No WebGL, or a shader that will not compile: the cards keep their
       flat palette colours and nothing else changes.

   Adding a guide: give it a GALLERY entry (motif + five colours, ordered
   as each motif's comment describes). A guide without one still gets art —
   a motif picked from its id and the palette of a guide that shares its
   colour token.
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const grid = document.getElementById('grid-live');
  if (!grid) return;

  const MOTIFS = ['silk', 'lens', 'chrome', 'trails', 'orbits', 'wafer', 'contour', 'stained',
                  'lattice', 'slabs', 'code', 'roc', 'dial', 'boxes', 'lanes', 'spiral',
                  'steps', 'halftone', 'terrain', 'stream', 'floorplan'];

  /* id → [motif, c0, c1, c2, c3, c4] */
  const GALLERY = {
    'lm':                 ['silk',     '#0B4F4A', '#1FAE8E', '#7EE0C0', '#E6F8EF', '#B9AEFF'],
    'vision':             ['lens',     '#071B4D', '#1747C9', '#4FA3FF', '#BFE3FF', '#F4FAFF'],
    'nvidia':             ['chrome',   '#040506', '#11161A', '#2A6B2F', '#86D42F', '#F1FFD9'],
    'inference':          ['trails',   '#2A0B2E', '#FF4D7E', '#F0806A', '#FFD9BC', '#FFF5E6'],
    'agents':             ['orbits',   '#F7B7A8', '#FF8C7A', '#FFD27A', '#5B1F3A', '#FFF1EA'],
    'chips':              ['wafer',    '#0D0B08', '#3A2C17', '#D9B979', '#F4DFAE', '#FFFFFF'],
    'software':           ['contour',  '#0B4A43', '#1C7F72', '#5CC9B5', '#BDEDE3', '#ECFBF7'],
    'design-patterns':    ['stained',  '#3B0E3A', '#C9469A', '#F28CC4', '#9F8CFF', '#FDE4F2'],
    'pytorch-essentials': ['lattice',  '#0B0A24', '#2B2477', '#7E78FF', '#FF7A2F', '#FFE0B8'],
    'models':             ['slabs',    '#CFF1DC', '#7FD9AE', '#2FAF85', '#0E4F3C', '#F4FFF8'],
    'code':               ['code',     '#100D06', '#2A210C', '#9C7A22', '#FFD35A', '#FFF6D6'],
    'metrics':            ['roc',      '#EAF7FF', '#B3E1F7', '#3E8FD6', '#183E86', '#FFFFFF'],
    'evals':              ['dial',     '#FFEBDA', '#FFC9A3', '#FF8A57', '#9C3320', '#FFFFFF'],
    'object-detection':   ['boxes',    '#1E0820', '#5A1450', '#FF5FAE', '#FFB8DF', '#7DF9FF'],
    'vectorization':      ['lanes',    '#C9C7FF', '#8E8AF5', '#4B45D6', '#FF7AC6', '#F3F2FF'],
    'programming':        ['spiral',   '#140E06', '#3B2A10', '#B8862E', '#FFCF73', '#FFF4DC'],
    'quantization':       ['steps',    '#03201A', '#0B4A3B', '#1E8F6C', '#62D6A8', '#D9FFF0'],
    'model-optimization': ['halftone', '#FFE5DD', '#F7A08E', '#E2533F', '#6E1E17', '#FFF6F2'],
    'hardware':           ['floorplan', '#06182E', '#0E3563', '#4C9AF0', '#CFE6FF', '#FFB27A'],
    'machine-learning':   ['terrain',  '#F6E39A', '#E8C24A', '#A27A12', '#3D2A05', '#FFF9E3'],
    'math':               ['stream',   '#BFEDE6', '#0F6F72', '#1E9C9A', '#7FE0D3', '#F1FFFC'],
  };

  /* ───────────────────────────────────────────────────────── shaders ── */

  const VERT = 'attribute vec2 a;varying vec2 v_uv;void main(){v_uv=a*.5+.5;gl_Position=vec4(a,0.,1.);}';

  const FRAG = `
#extension GL_OES_standard_derivatives : enable
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v_uv;
uniform vec2 u_res;
uniform float u_t, u_seed, u_hover, u_dpr;
uniform vec2 u_mouse;
uniform int u_motif;
uniform vec3 u_c0, u_c1, u_c2, u_c3, u_c4;

#define PI 3.14159265
#define TAU 6.28318531

float zone;   /* 0 in the top-left text corner, 1 in the bottom-right */

float sat(float x){ return clamp(x, 0., 1.); }
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
vec3 screen(vec3 a, vec3 b){ return 1. - (1. - a)*(1. - clamp(b, 0., 1.)); }

float hash(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y)*p3.z); }
float hash1(float n){ return hash(vec2(n, n*1.618 + 4.7)); }
vec2 hash2(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*vec3(.1031, .1030, .0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz)*p3.zy); }

vec3 permute(vec3 x){ return mod(((x*34.) + 1.)*x, 289.); }
float snoise(vec2 v){
  const vec4 C = vec4(.211324865405187, .366025403784439, -.577350269189626, .024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1., 0.) : vec2(0., 1.);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.);
  vec3 p = permute(permute(i.y + vec3(0., i1.y, 1.)) + i.x + vec3(0., i1.x, 1.));
  vec3 m = max(.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.);
  m = m*m; m = m*m;
  vec3 x = 2.*fract(p*C.www) - 1.;
  vec3 h = abs(x) - .5;
  vec3 ox = floor(x + .5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - .85373472095314*(a0*a0 + h*h);
  vec3 g;
  g.x = a0.x*x0.x + h.x*x0.y;
  g.yz = a0.yz*x12.xz + h.yz*x12.yw;
  return 130.*dot(m, g);
}
float fbm(vec2 p){
  float v = 0., a = .5;
  for (int i = 0; i < 5; i++){ v += a*snoise(p); p = mat2(1.6, 1.2, -1.2, 1.6)*p + 3.1; a *= .5; }
  return .5 + .5*v;
}
float fbm3(vec2 p){
  float v = 0., a = .5;
  for (int i = 0; i < 3; i++){ v += a*snoise(p); p = mat2(1.6, 1.2, -1.2, 1.6)*p + 3.1; a *= .5; }
  return .5 + .5*v/.875;
}
vec3 pal(float t){
  t = sat(t)*4.;
  vec3 c = mix(u_c0, u_c1, sat(t));
  c = mix(c, u_c2, sat(t - 1.));
  c = mix(c, u_c3, sat(t - 2.));
  return mix(c, u_c4, sat(t - 3.));
}
float sdBox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float sdSeg(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = sat(dot(pa, ba)/max(dot(ba, ba), 1e-6)); return length(pa - ba*h); }
/* anti-aliased iso-line of v at every integer, about px pixels wide */
float isoLine(float v, float px){ float w = fwidth(v); return 1. - smoothstep(w*px*.5, w*(px*.5 + 1.), abs(fract(v + .5) - .5)); }
float fill(float d){ float w = fwidth(d); return 1. - smoothstep(-w, w, d); }
float stroke(float d, float px){ float w = fwidth(d); return 1. - smoothstep(w*px*.5, w*(px*.5 + 1.), abs(d)); }
float bayer2(vec2 a){ a = floor(a); return fract(a.x/2. + a.y*a.y*.75); }
float bayer4(vec2 a){ return bayer2(.5*a)*.25 + bayer2(a); }

/* ── 0 silk · Language Modelling ── attention as warped silk
   c0 shadow · c1 body · c2 main · c3 ground · c4 highlight */
vec3 m_silk(vec2 p, vec2 uv, float t){
  vec2 s = p*.8 + u_seed*vec2(7.1, 3.3);
  vec2 q = vec2(fbm3(s + vec2(0., t*.12)), fbm3(s + vec2(5.2, 1.3) - t*.09));
  vec2 r = vec2(fbm3(s + 2.4*q + vec2(1.7, 9.2) + t*.18), fbm3(s + 2.4*q + vec2(8.3, 2.8) - t*.14));
  float f = fbm3(s + 2.6*r);
  vec3 col = mix(u_c3, u_c2, smoothstep(.28, .78, f));
  col = mix(col, u_c1, smoothstep(.5, .9, q.x)*.75*mix(.5, 1., zone));
  col = mix(col, u_c4, smoothstep(.45, .8, r.x)*.7);
  col = mix(col, u_c0, smoothstep(.58, .9, r.y)*.5*zone);
  float fold = pow(1. - abs(fract(f*1.6 + r.x*.8) - .5)*2., 5.);
  return screen(col, vec3(fold*.14));
}

/* ── 1 lens · Vision ── an iris, refraction rings, bokeh
   c0 pupil · c1 iris deep · c2 iris bright · c3 field · c4 light */
vec3 m_lens(vec2 p, vec2 uv, float t){
  vec3 col = mix(u_c4, u_c3, sat(uv.x*.5 + (1. - uv.y)*.75 - .1));
  vec2 c = vec2(.25, -.31);
  vec2 d = p - c; float r = length(d); float a = atan(d.y, d.x);
  col = mix(col, u_c2, exp(-r*r*8.)*.5);
  float pr = .075 + .025*sin(t*1.4);
  float R = .26;
  float fib = .5 + .5*sin(a*46. + 7.*fbm(d*5. + u_seed*9.) + t*.5);
  vec3 ic = mix(u_c1, u_c2, fib*.65 + .35*smoothstep(pr, R, r));
  ic = mix(ic, u_c0, smoothstep(R*.6, R, r)*.5);
  col = mix(col, ic, smoothstep(R + .004, R - .004, r));
  col = mix(col, u_c0, smoothstep(pr + .006, pr - .006, r));
  col = mix(col, vec3(1.), smoothstep(.03, .018, length((d - vec2(-.045, .05))*vec2(1., 1.25)))*.9);
  for (int k = 0; k < 3; k++){
    float rr = R + .06 + float(k)*.07;
    vec3 ring = exp(-pow((vec3(r) - vec3(rr - .006, rr, rr + .006))*120., vec3(2.)));
    col = screen(col, ring*vec3(.9, .95, 1.)*(.4 - float(k)*.1));
  }
  for (int i = 0; i < 8; i++){
    float fi = float(i);
    vec2 h = hash2(vec2(fi, u_seed*13.));
    vec2 bc = vec2(mix(-.48, .48, h.x), mix(-.5, .2, h.y)) + .03*vec2(sin(t*.6 + fi), cos(t*.5 + fi*2.));
    float br = .03 + .07*hash1(fi + u_seed*5.);
    col = screen(col, u_c4*smoothstep(br, br - .012, length(p - bc))*.2*(.4 + .6*h.y)*zone);
  }
  return col;
}

/* ── 2 chrome · NVIDIA ── brushed metal under a moving light
   c0 base · c1 base lift · c2 low sheen · c3 sheen · c4 specular */
vec3 m_chrome(vec2 p, vec2 uv, float t){
  vec2 q = rot(.55)*p;
  float brush = .5 + .5*(snoise(vec2(q.x*3., q.y*140.) + u_seed)*.5 + snoise(vec2(q.x*9., q.y*420.))*.3 + snoise(vec2(q.x*1.2, q.y*30.))*.2);
  float band = q.x - .40 + .12*sin(q.y*3. + 1.2) - .3*sin(t*.55);
  float lift = mix(.18, 1., zone);
  float sheen = exp(-band*band*16.)*lift;
  float sheen2 = exp(-pow(band + .5, 2.)*30.)*.4*lift;
  vec3 col = mix(u_c0, u_c1, sat(uv.y*.7 + .1));
  col += (u_c3*sheen + u_c2*sheen2)*(.45 + .75*brush);
  col += u_c4*pow(sheen, 5.)*.5*brush;
  return col*(.92 + .16*brush);
}

/* ── 3 trails · Inference ── long-exposure light trails at dusk
   c0 night · c1 trail · c2 dusk · c3 sky · c4 white-hot */
vec3 m_trails(vec2 p, vec2 uv, float t){
  vec3 col = mix(u_c3, u_c2, smoothstep(.85, .3, uv.y));
  col = mix(col, u_c0, smoothstep(.5, .0, uv.y)*.9);
  col = screen(col, u_c4*exp(-pow((uv.y - .46)*7., 2.))*.3);
  for (int i = 0; i < 16; i++){
    float fi = float(i);
    float h1 = hash1(fi*1.31 + u_seed), h2 = hash1(fi*2.77 + u_seed), h3 = hash1(fi*4.19 + u_seed);
    float y = mix(-.47, -.04, h1);
    float dy = p.y - y - .05*sin(p.x*2.2 + h2*6.);
    float w = mix(.0025, .008, h3)*(1. + (-.04 - y)*2.);
    float prof = exp(-dy*dy/(w*w));
    float head = fract(h3 + t*mix(.12, .3, h2))*2.8 - 1.4;
    float dx = head - p.x;
    float k = step(0., dx)*sat(1. - dx/mix(.5, 1.4, h1));
    vec3 tc = mix(u_c1, u_c4, step(.55, h2));
    col = screen(col, tc*prof*k*1.2);
    col = screen(col, u_c4*exp(-(dx*dx*900. + dy*dy*9000.))*.9);
  }
  return col;
}

/* ── 4 orbits · Agents ── bodies on tilted orbits round a soft sun
   c0 ground B · c1 halo · c2 sun · c3 ink · c4 ground A */
vec3 m_orbits(vec2 p, vec2 uv, float t){
  vec3 col = mix(u_c4, u_c0, sat(uv.x*.45 + (1. - uv.y)*.65 - .1));
  vec2 c = vec2(.22, -.30);
  float sd = length(p - c);
  col = mix(col, u_c1, exp(-sd*sd*6.)*.8);
  col = mix(col, u_c2, exp(-sd*sd*30.)*.9);
  col = screen(col, vec3(exp(-sd*sd*260.)*.8));
  for (int i = 0; i < 4; i++){
    float fi = float(i);
    float A = .16 + fi*.1;
    float tilt = -.45 + fi*.22;
    vec2 q = rot(tilt)*(p - c);
    q.y /= .42;
    col = mix(col, u_c3, stroke(length(q) - A, 1.2)*.45);
    float ang = fi*2.4 + u_seed*6. + t*(.9 - fi*.15);
    vec2 bp = rot(-tilt)*(vec2(cos(ang), sin(ang)*.42)*A) + c;
    float bd = length(p - bp);
    float bs = .014 + .006*fi;
    col = mix(col, u_c3, fill(bd - bs));
    col = screen(col, u_c2*exp(-bd*bd*1200.)*.5);
  }
  return col;
}

/* ── 5 wafer · Chips ── an iridescent wafer, die grid and flat
   c0 dark · c1 glow · c2 tint · c3 rim · c4 white */
vec3 m_wafer(vec2 p, vec2 uv, float t){
  vec3 col = mix(u_c0, u_c1, sat(uv.y*.4 + uv.x*.2)*.6);
  vec2 c = vec2(.40, -.58);
  float R = .62;
  vec2 d = p - c; float r = length(d);
  float edge = max(r - R, (rot(.8)*d).y - (R - .04));
  float disk = fill(edge);
  float th = r*2.2 + .4*fbm(d*2.2 + u_seed*4.) + .15*sin(atan(d.y, d.x)*2. + 1.) + t*.22;
  vec3 irid = mix(.5 + .5*cos(TAU*(th + vec3(0., .33, .67))), u_c2, .3);
  vec2 g = rot(.8)*d*15.;
  vec2 gf = abs(fract(g) - .5);
  float gw = fwidth(g.x)*1.2;
  float lines = smoothstep(.5 - gw, .5, max(gf.x, gf.y));
  vec3 w = irid*(.78 + .22*fbm(floor(g)*.37))*(1. - lines*.35);
  w = screen(w, vec3(exp(-pow(dot(d, normalize(vec2(1., .7))) + .1 - .3*sin(t*.5), 2.)*18.)*.45));
  col = mix(col, w, disk);
  col = screen(col, u_c3*exp(-edge*edge*20000.)*.7);
  return screen(col, u_c1*exp(-r*r*2.)*.25*(1. - disk));
}

/* ── 6 contour · Software Engineering ── a topographic survey
   c0 line · c1 deep · c2 mid · c3 high · c4 paper */
vec3 m_contour(vec2 p, vec2 uv, float t){
  vec2 s = p*1.4 + u_seed*5.;
  float h = fbm(s + vec2(t*.06, 0.)) + .45*fbm(s*2.3 - t*.05) + .35*zone;
  vec3 col = mix(u_c4, u_c3, smoothstep(.45, 1.05, h));
  col = mix(col, u_c2, smoothstep(.95, 1.25, h)*.6);
  float v = h*14.;
  float major = step(abs(mod(floor(v + .5), 5.)), .5);
  float k = mix(.3, 1., zone);
  col = mix(col, u_c1, isoLine(v, 1.)*.45*k);
  return mix(col, u_c0, isoLine(v, 2.2)*major*.55*k);
}

/* ── 7 stained · Design Patterns ── a stained-glass tessellation
   c0 lead · c1-c3 glass · c4 pale glass */
vec3 voronoi(vec2 x, float t){
  vec2 n = floor(x), f = fract(x);
  vec2 mg = vec2(0.), mr = vec2(0.); float md = 8.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++){
    vec2 g = vec2(float(i), float(j));
    vec2 o = .5 + .42*sin(t*.6 + TAU*hash2(n + g));
    vec2 r = g + o - f;
    float d = dot(r, r);
    if (d < md){ md = d; mr = r; mg = g; }
  }
  float ed = 8.;
  for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++){
    vec2 g = mg + vec2(float(i), float(j));
    vec2 o = .5 + .42*sin(t*.6 + TAU*hash2(n + g));
    vec2 r = g + o - f;
    if (dot(mr - r, mr - r) > .00001) ed = min(ed, dot(.5*(mr + r), normalize(r - mr)));
  }
  return vec3(ed, hash(n + mg), sqrt(md));
}
vec3 m_stained(vec2 p, vec2 uv, float t){
  vec2 x = p*4.2 + u_seed*3.;
  vec3 v = voronoi(x, t);
  vec3 gc = v.y < .3 ? u_c1 : v.y < .55 ? u_c2 : v.y < .75 ? u_c3 : u_c4;
  gc = mix(gc, vec3(1.), (1. - smoothstep(0., .55, v.z))*.18);
  gc *= .9 + .2*fbm(x*2. + v.y*10.);
  gc = mix(gc, u_c4, (1. - zone)*.5);
  return mix(gc, u_c0, (1. - smoothstep(.03, .03 + fwidth(v.x)*1.5, v.x))*mix(.3, .9, zone));
}

/* ── 8 lattice · PyTorch Essentials ── flying over a tensor lattice
   c0 sky · c1 horizon · c2 grid · c3 ember · c4 ember core */
vec3 m_lattice(vec2 p, vec2 uv, float t){
  float hz = -.2;
  vec3 col = mix(u_c1, u_c0, smoothstep(hz, .5, p.y));
  vec2 sc = vec2(.26, hz + .01);
  vec2 sd = (p - sc)*vec2(1., 1.5);
  float s2 = dot(sd, sd);
  col = screen(col, u_c3*exp(-s2*10.)*.85);
  col = screen(col, u_c4*exp(-s2*140.)*.9);
  if (p.y < hz){
    float depth = .32/(hz - p.y);
    vec2 g = vec2((p.x - sc.x)*depth*1.6, depth + t*.8);
    vec2 gf = abs(fract(g) - .5);
    vec2 w = fwidth(g);
    float grid = max(smoothstep(.5 - w.x*1.6, .5 - w.x*.2, gf.x), smoothstep(.5 - w.y*1.6, .5 - w.y*.2, gf.y));
    float fade = exp(-depth*.09)*smoothstep(0., .04, hz - p.y);
    vec2 nd = .5 - gf;
    col = mix(col, u_c2, grid*fade*.75);
    col = screen(col, u_c3*exp(-dot(nd, nd)*120.)*fade*.6);
    col = screen(col, u_c3*exp(-pow((p.x - sc.x)*5., 2.))*exp(-(hz - p.y)*6.)*.35);
  }
  return col;
}

/* ── 9 slabs · Models ── a stack of glass layers
   c0 ground top · c1 glass A · c2 glass B · c3 edge · c4 ground */
vec3 m_slabs(vec2 p, vec2 uv, float t){
  vec3 col = mix(u_c4, u_c0, sat(uv.y*.9));
  for (int i = 0; i < 5; i++){
    float fi = float(i);
    vec2 q = p - vec2(.24, -.44 + fi*.085 + .014*sin(t*1.1 + fi*.9));
    q.y *= 1.9;
    q = rot(PI*.25)*q;
    float d = sdBox(q, vec2(.21), .05);
    float sh = 1. - smoothstep(-.03, .07, sdBox(q + vec2(.05, .05), vec2(.21), .05));
    col = mix(col, col*.86, sh*.35);
    float body = fill(d);
    vec3 glass = mix(u_c1, u_c2, fi/4.);
    glass = mix(glass, vec3(1.), smoothstep(-.1, .25, q.x + q.y)*.25);
    col = mix(col, mix(col, glass, .62), body);
    col = mix(col, u_c3, stroke(d, 1.2)*.55);
    col = screen(col, vec3(stroke(d + .012, 1.)*.35*step(0., q.y - q.x)));
  }
  return col;
}

/* ── 10 code · Code ── a phosphor minimap of source
   c0 screen · c1 screen lift · c2 token · c3 keyword · c4 cursor */
vec3 m_code(vec2 p, vec2 uv, float t){
  vec3 col = mix(u_c0, u_c1, sat(uv.x*.5 + (1. - uv.y)*.4 - .1));
  float a = u_res.x/u_res.y;
  float rows = 23.;
  float ry = uv.y*rows + t*1.6;
  float row = floor(ry);
  float fy = (fract(ry) - .5)/rows;
  float rh = hash(vec2(row, u_seed*7.));
  float x = uv.x*a - (.42*a + floor(hash(vec2(row*1.7, u_seed*3. + 1.))*4.)*.05);
  float lineLen = mix(.12, .5, rh)*a;
  float tok = 0., hot = 0., glow = 0., cx = 0.;
  for (int i = 0; i < 6; i++){
    float fi = float(i);
    float w = mix(.03, .12, hash(vec2(row*6. + fi, u_seed)))*a;
    if (cx + w > lineLen) break;
    float d = sdBox(vec2(x - cx - w*.5, fy), vec2(w*.5, .3/rows), .3/rows);
    float f = fill(d);
    float k = step(.72, hash(vec2(row*9. + fi, u_seed + 2.)));
    tok = max(tok, f*(1. - k)); hot = max(hot, f*k);
    glow = max(glow, exp(-max(d, 0.)*70.));
    cx += w + .022*a;
  }
  float on = step(.14, rh)*mix(.45, 1., zone);
  col = mix(col, u_c2, tok*on*.8);
  col = mix(col, u_c3, hot*on);
  col = screen(col, u_c2*glow*on*.12);
  float cur = fill(sdBox(vec2(uv.x*a - .52*a, uv.y - .215), vec2(.012*a, .45/rows), .002))*step(.5, fract(t*.9 + .25));
  col = mix(col, u_c4, cur);
  return col*(.94 + .06*sin(uv.y*u_res.y*1.3));
}

/* ── 11 roc · Metrics ── ROC curves, the area under one, an operating point
   c0 ground · c1 ground deep · c2 curve · c3 ink · c4 light */
float rocY(float x, float k){ return 1. - pow(1. - sat(x), k); }
vec3 m_roc(vec2 p, vec2 uv, float t){
  vec3 col = mix(u_c0, u_c1, sat((1. - uv.y)*.8 + uv.x*.3 - .25));
  vec2 o = vec2(-.06, -.44);
  float S = .52;
  vec2 l = (p - o)/S;
  float inside = step(0., l.x)*step(l.x, 1.)*step(0., l.y)*step(l.y, 1.);
  vec2 gl = abs(fract(l*5. + .5) - .5);
  float grid = max(1. - smoothstep(0., fwidth(l.x*5.)*1.2, gl.x), 1. - smoothstep(0., fwidth(l.y*5.)*1.2, gl.y));
  col = mix(col, u_c2, grid*inside*.14);
  float kMain = 4.2 + .8*sin(t*1.1);
  float fMain = rocY(l.x, kMain);
  float under = inside*step(l.y, fMain);
  col = mix(col, mix(u_c2, u_c4, l.y*.6), under*(.18 + .22*l.y));
  float diag = stroke(l.y - l.x, 1.2)*step(.5, fract((l.x + l.y)*9.))*inside;
  col = mix(col, u_c3, diag*.35);
  for (int i = 0; i < 3; i++){
    float fi = float(i);
    float k = i == 0 ? kMain : i == 1 ? 2.4 + .4*sin(t*.8 + 1.) : 1.55;
    float d = l.y - rocY(l.x, k);
    float on = step(0., l.x)*step(l.x, 1.);
    col = mix(col, i == 0 ? u_c3 : u_c2, stroke(d, i == 0 ? 2.4 : 1.4)*on*(i == 0 ? .9 : .55));
  }
  float ox = .22 + .12*sin(t*.9);
  vec2 op = o + S*vec2(ox, rocY(ox, kMain));
  float od = length(p - op);
  col = screen(col, u_c4*exp(-od*od*900.)*.9);
  col = mix(col, u_c3, stroke(od - .016, 1.6));
  col = mix(col, u_c3, stroke(sdBox(l - .5, vec2(.5), 0.)*S, 1.)*.5);
  return col;
}

/* ── 12 dial · Evals ── a gauge mid-sweep
   c0 ground · c1 rays · c2 arc start · c3 ink · c4 light */
vec3 m_dial(vec2 p, vec2 uv, float t){
  vec3 col = mix(u_c0, u_c1, sat(uv.x*.5 + (1. - uv.y)*.6 - .25));
  vec2 c = vec2(.29, -.46);
  vec2 d = p - c; float r = length(d); float a = atan(d.y, d.x);
  col = mix(col, u_c1, (.5 + .5*cos(a*28.))*.3*smoothstep(1.1, .15, r));
  float g = mod(3.49 - mod(a + TAU, TAU) + TAU, TAU);
  float span = 3.84;
  float fr = g/span;
  float inG = step(g, span);
  float score = .74 + .14*sin(t*1.1);
  float tp = fr*20.;
  float tk = 1. - smoothstep(.05, .05 + fwidth(tp)*1.5, abs(fract(tp + .5) - .5));
  float majr = step(abs(mod(floor(tp + .5), 5.)), .5);
  col = mix(col, u_c3, tk*inG*step(mix(.40, .36, majr), r)*step(r, .43)*.8);
  float band = step(.27, r)*step(r, .32)*inG;
  col = mix(col, mix(col, u_c1, .6), band*step(score, fr));
  col = mix(col, mix(u_c2, u_c3, fr/score), band*step(fr, score));
  float na = 3.49 - score*span;
  float nd = sdSeg(p, c, c + .36*vec2(cos(na), sin(na)));
  col = mix(col, u_c3, fill(nd - .006));
  col = mix(col, u_c3, fill(r - .035));
  return screen(col, u_c4*fill(r - .014)*.9);
}

/* ── 13 boxes · Object Detection ── bokeh, and the boxes found in it
   c0 dark · c1 dark lift · c2 bokeh · c3 bokeh light · c4 box */
vec3 m_boxes(vec2 p, vec2 uv, float t){
  vec3 col = mix(u_c0, u_c1, sat(uv.x*.5 + (1. - uv.y)*.4));
  for (int i = 0; i < 14; i++){
    float fi = float(i);
    vec2 h = hash2(vec2(fi, u_seed));
    vec2 bc = vec2((h.x - .35)*1.3, (h.y - .7)*1.1) + .02*vec2(sin(t + fi), cos(t*.8 + fi));
    float br = .04 + .11*hash1(fi*3.3 + u_seed);
    float bd = length(p - bc);
    float disc = smoothstep(br, br - .012, bd);
    float ring = disc - smoothstep(br - .006, br - .03, bd);
    col = screen(col, mix(u_c2, u_c3, hash1(fi*7.1))*(disc*.18 + ring*.12)*(.4 + .6*hash1(fi*1.9)));
  }
  for (int i = 0; i < 3; i++){
    vec2 c = i == 0 ? vec2(.19, -.26) : i == 1 ? vec2(-.14, -.27) : vec2(.38, .16);
    vec2 b = i == 0 ? vec2(.16, .14) : i == 1 ? vec2(.07, .055) : vec2(.045, .06);
    c += .012*vec2(sin(t*1.3 + float(i)*2.), cos(t + float(i)));
    vec2 q = p - c;
    float d = sdBox(q, b, .012);
    float L = .055;
    float keep = abs(q.x) < b.x - .02 ? step(b.x - L, abs(q.x)) : step(b.y - L, abs(q.y));
    col = mix(col, u_c4, stroke(d, 2.)*keep);
    col = screen(col, u_c4*exp(-abs(d)*50.)*.16);
    col = mix(col, u_c4, fill(sdBox(q - vec2(-b.x + .04, b.y + .022), vec2(.04, .016), .005))*.9);
  }
  return col;
}

/* ── 14 lanes · Vectorization ── one instruction, many lanes
   c0 ground deep · c1 lane · c2 packet · c3 hot packet · c4 ground */
vec3 m_lanes(vec2 p, vec2 uv, float t){
  vec3 col = mix(u_c4, u_c0, sat((1. - uv.y)*.7 + uv.x*.2));
  vec2 q = rot(-.38)*p;
  float ly = q.y*15.;
  float lane = floor(ly), fy = fract(ly);
  float wy = fwidth(ly);
  float body = smoothstep(.12, .12 + wy*1.5, fy)*(1. - smoothstep(.58 - wy*1.5, .58, fy));
  float px = q.x*4.5 - t*1.2;
  float cell = floor(px), fx = fract(px);
  float wx = fwidth(px);
  float on = step(.3, hash(vec2(cell, lane + u_seed)));
  float packet = smoothstep(.06, .06 + wx*1.5, fx)*(1. - smoothstep(.62 - wx*1.5, .62, fx))*on;
  float z = smoothstep(-.1, .75, uv.x*.7 + (1. - uv.y)*.6);
  col = mix(col, u_c1, body*.3*z);
  col = mix(col, u_c2, body*packet*z*.85);
  return mix(col, u_c3, body*packet*z*step(.86, hash(vec2(cell*3.1, lane))));
}

/* ── 15 spiral · Programming ── recursion as a golden spiral
   c0 dark · c1 glow · c2 squares · c3 spiral · c4 core */
vec3 m_spiral(vec2 p, vec2 uv, float t){
  vec3 col = mix(u_c0, u_c1, sat(uv.x*.4 + (1. - uv.y)*.5 - .2)*.7);
  vec2 d = rot(t*.25)*(p - vec2(.24, -.26));
  float r = length(d) + 1e-4;
  float sq = 0.;
  for (int k = 0; k < 10; k++){
    float fk = float(k);
    float s = .5*pow(.618, fk*.5);
    float dd = sdBox(rot(fk*.32)*d, vec2(s), s*.08);
    sq = max(sq, stroke(dd, 1.2)*(1. - fk*.07));
  }
  float sp = (log(r)/.3063 - atan(d.y, d.x))/TAU;
  col = mix(col, u_c2, sq*.5);
  col = mix(col, u_c3, isoLine(sp, 1.6)*.9*smoothstep(.0, .05, r));
  col = screen(col, u_c4*exp(-r*r*120.)*.8);
  return screen(col, u_c2*exp(-r*r*5.)*.25);
}

/* ── 16 steps · Quantization ── a smooth field, quantized
   c0 → c4 a dark-to-light ramp */
vec3 m_steps(vec2 p, vec2 uv, float t){
  float f = .7*fbm(p*1.1 + u_seed*3. + vec2(t*.12, -t*.05)) + .62*zone - .12;
  float levels = floor(mix(14., 4., smoothstep(.1, .9, zone)));
  float bay = bayer4(floor(gl_FragCoord.xy/(3.*u_dpr))) - .5;
  float qf = floor(f*levels + .5 + bay*smoothstep(.2, .7, zone))/levels;
  return pal(sat(qf)) + (f - qf)*.25*smoothstep(.4, .9, zone);
}

/* ── 17 halftone · Model Optimization ── dots pruned and shrunk
   c0 ground · c1 dot light · c2 dot · c3 dot dark · c4 ground light */
vec3 m_halftone(vec2 p, vec2 uv, float t){
  vec3 col = mix(u_c0, u_c4, sat(uv.y*.8 + .1));
  float a = u_res.x/u_res.y;
  vec2 q = rot(.785)*p*24.;
  vec2 cell = floor(q);
  vec2 f = fract(q) - .5;
  vec2 cp = rot(-.785)*(cell + .5)/24.;
  vec2 cuv = vec2(cp.x/a, cp.y) + .5;
  float dens = sat(cuv.x*.6 + (1. - cuv.y)*.75 - .2 + .1*sin(t*1.4 + cell.x*.3 + cell.y*.2));
  float keep = step(hash(cell + u_seed*17.), .25 + .9*dens);
  float rad = .5*sqrt(dens)*keep;
  float dm = fill(length(f) - rad);
  vec3 dc = mix(u_c1, u_c2, smoothstep(.2, .7, dens));
  dc = mix(dc, u_c3, smoothstep(.75, 1., dens)*.6);
  return mix(col, dc, dm);
}

/* ── 18 terrain · Machine Learning ── a loss surface and a descent
   c0 ground · c1 basin · c2 contour · c3 path · c4 light */
float lossAt(vec2 q){ vec2 d = rot(.5)*(q - vec2(.24, -.30)); return d.x*d.x*1.4 + d.y*d.y*6. + .012*sin(q.x*9.)*cos(q.y*7.); }
vec3 m_terrain(vec2 p, vec2 uv, float t){
  vec3 col = mix(u_c0, u_c4, sat(uv.y*.6 + .25));
  float v = sqrt(lossAt(p))*9.;
  col = mix(col, u_c1, sat(1. - floor(v)*.12)*.5);
  col = mix(col, u_c2, isoLine(v, 1.)*.5*mix(.25, 1., zone));
  vec2 x = vec2(.43, .10);
  float path = 0., dots = 0.;
  float s = mod(t*3.5, 20.);
  vec2 ball = x;
  for (int k = 0; k < 18; k++){
    vec2 e = vec2(.002, 0.);
    vec2 g = vec2(lossAt(x + e.xy) - lossAt(x - e.xy), lossAt(x + e.yx) - lossAt(x - e.yx))/.004;
    vec2 nx = x - .15*g;
    path = max(path, fill(sdSeg(p, x, nx) - .0035));
    dots = max(dots, fill(length(p - nx) - .009));
    if (abs(float(k) - floor(s)) < .5) ball = mix(x, nx, fract(s));
    x = nx;
  }
  col = mix(col, u_c3, path*.8);
  col = mix(col, u_c3, dots);
  col = screen(col, u_c4*exp(-dot(p - x, p - x)*500.)*.9);
  float bd = length(p - ball);
  col = mix(col, u_c4, fill(bd - .013));
  return mix(col, u_c3, stroke(bd - .013, 1.5));
}

/* ── 19 stream · Mathematics ── potential flow past a spinning cylinder
   c0 ground deep · c1 cylinder dark · c2 streamline · c3 cylinder light · c4 paper */
vec3 m_stream(vec2 p, vec2 uv, float t){
  vec2 d = (p - vec2(.22, -.27))*3.2;
  float r2 = max(dot(d, d), 1e-3);
  float R2 = .55;
  float psi = d.y*(1. - R2/r2) + .42*log(r2);
  float phi = d.x*(1. + R2/r2);
  float inside = 1. - smoothstep(R2 - .02, R2 + .02, r2);
  vec3 col = mix(u_c4, u_c0, sat((1. - uv.y)*.6 + uv.x*.3 - .2));
  float k = mix(.3, 1., zone)*(1. - inside);
  float dash = .6 + .4*sin(phi*9. - t*3.);
  col = mix(col, u_c2, isoLine(psi*3.2, 1.3)*.65*k*dash);
  vec3 cyl = mix(u_c1, u_c3, sat(.55 + dot(normalize(d), vec2(-.6, .8))*.45));
  col = mix(col, cyl, inside);
  return mix(col, u_c1, stroke(r2 - R2, 2.)*.6);
}

/* ── 20 floorplan · Hardware Engineering ── a die floorplan on blueprint paper
   c0 paper deep · c1 paper lift · c2 grid & wires · c3 block lines · c4 signal */
vec3 m_floorplan(vec2 p, vec2 uv, float t){
  vec3 col = mix(u_c0, u_c1, sat(uv.x*.55 + (1. - uv.y)*.3)*.6);
  /* drafting grid: fine every 1/18, bold every 1/3.6 */
  float fine = max(isoLine(p.x*18., 1.), isoLine(p.y*18., 1.));
  float bold = max(isoLine(p.x*3.6, 1.4), isoLine(p.y*3.6, 1.4));
  col = mix(col, u_c2, (fine*.10 + bold*.17)*mix(.55, 1., zone));
  /* the die, low and to the right so the text corner stays quiet */
  vec2 dc = vec2(.15, -.14), db = vec2(.35, .27);
  vec2 q = p - dc;
  col = mix(col, u_c1, fill(sdBox(q, db, .012))*.7);
  /* pins around the edge */
  vec2 pq = abs(q) - db;
  float px = fract(q.x*20.), py = fract(q.y*20.);
  float pinT = step(0., pq.y)*step(pq.y, .03)*step(abs(q.x), db.x - .02)*step(.3, px)*step(px, .7);
  float pinS = step(0., pq.x)*step(pq.x, .03)*step(abs(q.y), db.y - .02)*step(.3, py)*step(py, .7);
  col = mix(col, u_c3, max(pinT, pinS)*.8);
  /* a 4 x 3 floorplan: hatched memories, MAC-grid compute, plain logic */
  vec2 cs = (db*2. - .05)/vec2(4., 3.);
  for (int i = 0; i < 4; i++){
    for (int j = 0; j < 3; j++){
      vec2 id = vec2(float(i), float(j));
      vec2 h = hash2(id + u_seed*17.);
      vec2 cc = dc - db + .025 + cs*(id + .5);
      vec2 hs = cs*.5 - .006 - .008*h;
      vec2 r = p - cc;
      float d = sdBox(r, hs, .005);
      float kind = hash(id*3.7 + u_seed*5.);
      float breathe = .5 + .5*sin(t*1.6 + h.x*6.3 + h.y*3.1);
      vec3 base = mix(u_c1, u_c2, .22 + .25*breathe*step(.55, kind));
      col = mix(col, base, fill(d + .004)*.9);
      float region = step(d, -.012);
      float hatch = isoLine((r.x + r.y)*55., 1.);
      float macs = fill(sdBox(fract(r*34.) - .5, vec2(.30), .08));
      col = mix(col, u_c3, hatch*region*step(kind, .3)*.35);
      col = mix(col, u_c3, macs*region*step(.7, kind)*.55);
      col = mix(col, u_c3, stroke(d, 1.4)*.9);
    }
  }
  /* a bus across the die, with a signal travelling along it */
  vec2 P0 = vec2(-.10, .02), P1 = vec2(.05, .02), P2 = vec2(.05, -.20), P3 = vec2(.30, -.20);
  float w = min(sdSeg(p, P0, P1), min(sdSeg(p, P1, P2), sdSeg(p, P2, P3)));
  col = mix(col, u_c2, stroke(w, 1.6)*.85);
  float s = fract(t*.17)*.62;
  vec2 dp = s < .15 ? mix(P0, P1, s/.15) : s < .37 ? mix(P1, P2, (s - .15)/.22) : mix(P2, P3, (s - .37)/.25);
  col = screen(col, u_c4*exp(-dot(p - dp, p - dp)*1200.)*.9);
  col = mix(col, u_c4, fill(length(p - dp) - .011));
  /* an engineer's dimension line over the die */
  float dy = dc.y + db.y + .075;
  float dim = sdSeg(p, vec2(dc.x - db.x, dy), vec2(dc.x + db.x, dy));
  float ticks = min(sdSeg(p, vec2(dc.x - db.x, dy - .02), vec2(dc.x - db.x, dy + .02)),
                    sdSeg(p, vec2(dc.x + db.x, dy - .02), vec2(dc.x + db.x, dy + .02)));
  col = mix(col, u_c3, stroke(min(dim, ticks), 1.1)*.45*mix(.4, 1., zone));
  return col;
}

void main(){
  vec2 uv = v_uv;
  float a = u_res.x/u_res.y;
  vec2 p = vec2((uv.x - .5)*a, uv.y - .5);
  float t = u_t;
  zone = smoothstep(0., 1., uv.x*.55 + (1. - uv.y)*.75 - .25);
  vec3 col;
  if      (u_motif ==  0) col = m_silk(p, uv, t);
  else if (u_motif ==  1) col = m_lens(p, uv, t);
  else if (u_motif ==  2) col = m_chrome(p, uv, t);
  else if (u_motif ==  3) col = m_trails(p, uv, t);
  else if (u_motif ==  4) col = m_orbits(p, uv, t);
  else if (u_motif ==  5) col = m_wafer(p, uv, t);
  else if (u_motif ==  6) col = m_contour(p, uv, t);
  else if (u_motif ==  7) col = m_stained(p, uv, t);
  else if (u_motif ==  8) col = m_lattice(p, uv, t);
  else if (u_motif ==  9) col = m_slabs(p, uv, t);
  else if (u_motif == 10) col = m_code(p, uv, t);
  else if (u_motif == 11) col = m_roc(p, uv, t);
  else if (u_motif == 12) col = m_dial(p, uv, t);
  else if (u_motif == 13) col = m_boxes(p, uv, t);
  else if (u_motif == 14) col = m_lanes(p, uv, t);
  else if (u_motif == 15) col = m_spiral(p, uv, t);
  else if (u_motif == 16) col = m_steps(p, uv, t);
  else if (u_motif == 17) col = m_halftone(p, uv, t);
  else if (u_motif == 18) col = m_terrain(p, uv, t);
  else if (u_motif == 19) col = m_stream(p, uv, t);
  else                    col = m_floorplan(p, uv, t);
  /* a soft light that follows the pointer while the piece plays */
  vec2 md = vec2((uv.x - u_mouse.x)*a, uv.y - u_mouse.y);
  col = screen(col, u_c4*exp(-dot(md, md)*7.)*.18*u_hover);
  col *= 1. - .10*pow(length(uv - .5)*1.25, 2.4);
  col += (hash(gl_FragCoord.xy*1.37 + 7.) - .5)*.03;
  gl_FragColor = vec4(clamp(col, 0., 1.), 1.);
}`;

  /* ───────────────────────────────────────────────────────── GL setup ── */

  let gl = null, glCanvas = null, U = {};

  function setupGL() {
    try {
      glCanvas = document.createElement('canvas');
      gl = glCanvas.getContext('webgl', { alpha: false, antialias: false, depth: false,
                                          stencil: false, premultipliedAlpha: false,
                                          preserveDrawingBuffer: false,
                                          powerPreference: 'low-power' });
      if (!gl || !gl.getExtension('OES_standard_derivatives')) return false;
      const sh = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
        return s;
      };
      const prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
      gl.bindAttribLocation(prog, 0, 'a');
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      ['res', 't', 'seed', 'hover', 'dpr', 'mouse', 'motif', 'c0', 'c1', 'c2', 'c3', 'c4']
        .forEach(n => { U[n] = gl.getUniformLocation(prog, 'u_' + n); });
      glCanvas.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; stopAll(); });
      return true;
    } catch (err) {
      if (window.console) console.warn('Card art disabled:', err && err.message);
      gl = null;
      return false;
    }
  }

  /* ───────────────────────────────────────────────────────── helpers ── */

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

  const hexRgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const seedOf = id => { let h = 2166136261; for (let i = 0; i < id.length; i++) { h ^= id.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) % 997 / 997; };
  const lin = c => { c /= 255; return c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); };
  const lum = rgb => .2126 * lin(rgb[0]) + .7152 * lin(rgb[1]) + .0722 * lin(rgb[2]);
  const ratio = (a, b) => (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
  const mixRgb = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const css = (rgb, alpha) => alpha == null
    ? 'rgb(' + rgb.map(Math.round).join(',') + ')'
    : 'rgba(' + rgb.map(Math.round).join(',') + ',' + alpha.toFixed(3) + ')';

  /* A guide with no GALLERY entry borrows the palette of a guide that
     shares its colour token, and a motif picked from its id. */
  function specFor(id, token) {
    if (GALLERY[id]) return GALLERY[id];
    const kb = window.KB && window.KB.live || [];
    const twin = kb.find(r => r.color === token && GALLERY[r.id]);
    const pal = (twin ? GALLERY[twin.id] : GALLERY.lm).slice(1);
    return [MOTIFS[Math.floor(seedOf(id) * MOTIFS.length)]].concat(pal);
  }

  /* The appearance panel can switch the art off (data-cards="basic" on
     <html>) and blur it (--art-blur-px, --art-zoom, read from CSS). */
  const artOn = () => document.documentElement.dataset.cards !== 'basic';
  const blurNow = () => {
    const cs = getComputedStyle(document.documentElement);
    return { px: parseFloat(cs.getPropertyValue('--art-blur-px')) || 0,
             zoom: parseFloat(cs.getPropertyValue('--art-zoom')) || 1 };
  };

  /* ───────────────────────────────────────────────────────── entries ── */

  const entries = [];

  function mount(card) {
    const id = card.dataset.id;
    const kbRepo = (window.KB && window.KB.live || []).find(r => r.id === id);
    const spec = specFor(id, kbRepo && kbRepo.color);
    const pal = spec.slice(1).map(hexRgb);
    const media = document.createElement('div');
    media.className = 'card-media';
    media.setAttribute('aria-hidden', 'true');
    const poster = document.createElement('canvas');
    poster.className = 'card-art';
    const veil = document.createElement('div');
    veil.className = 'card-veil';
    media.append(poster, veil);
    card.prepend(media);

    const byLum = pal.slice().sort((a, b) => lum(a) - lum(b));
    const e = {
      card, media, poster, veil, live: null, liveCtx: null,
      ctx: poster.getContext('2d', { willReadFrequently: true }),
      motif: Math.max(0, MOTIFS.indexOf(spec[0])),
      pal, seed: seedOf(id),
      /* the two candidate inks, tinted from the palette's extremes */
      inkDark: mixRgb(byLum[0], [0, 0, 0], .55),
      inkLight: mixRgb(byLum[4], [255, 255, 255], .78),
      w: 0, h: 0, cssW: 0, cssH: 0, dpr: 1,
      baked: false, queued: false, visible: false,
      playing: false, t: 0, hover: 0, mouse: [.7, .3],
    };
    entries.push(e);
    return e;
  }

  function draw(e, t, hover, target) {
    if (!gl) return false;
    if (glCanvas.width !== e.w || glCanvas.height !== e.h) { glCanvas.width = e.w; glCanvas.height = e.h; }
    gl.viewport(0, 0, e.w, e.h);
    gl.uniform2f(U.res, e.w, e.h);
    gl.uniform1f(U.t, t);
    gl.uniform1f(U.seed, e.seed);
    gl.uniform1f(U.hover, hover);
    gl.uniform1f(U.dpr, e.dpr);
    gl.uniform2f(U.mouse, e.mouse[0], e.mouse[1]);
    gl.uniform1i(U.motif, e.motif);
    for (let i = 0; i < 5; i++) gl.uniform3f(U['c' + i], e.pal[i][0] / 255, e.pal[i][1] / 255, e.pal[i][2] / 255);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    /* Copy out in the same task, before the buffer is discarded. */
    target.drawImage(glCanvas, 0, 0);
    return true;
  }

  function bake(e) {
    e.queued = false;
    const cw = e.card.clientWidth, ch = e.card.clientHeight;
    if (!cw || !ch) return;
    e.dpr = Math.min(window.devicePixelRatio || 1, 2);
    e.cssW = cw; e.cssH = ch;
    e.w = Math.round(cw * e.dpr); e.h = Math.round(ch * e.dpr);
    e.poster.width = e.w; e.poster.height = e.h;
    if (e.live) { e.live.width = e.w; e.live.height = e.h; }
    if (!draw(e, 0, 0, e.ctx)) return;
    e.baked = true;
    if (artOn()) e.card.classList.add('has-art');
    ink(e);
  }

  /* ── lazy, frame-budgeted baking ── */
  let queue = [], pumping = false;
  function enqueue(e) {
    if (e.queued) return;
    e.queued = true;
    queue.push(e);
    if (!pumping) { pumping = true; requestAnimationFrame(pump); }
  }
  function pump() {
    const start = performance.now();
    /* nearest-to-viewport first */
    queue.sort((a, b) => Math.abs(a.card.getBoundingClientRect().top) - Math.abs(b.card.getBoundingClientRect().top));
    while (queue.length && performance.now() - start < 14) bake(queue.shift());
    if (queue.length) requestAnimationFrame(pump); else pumping = false;
  }

  /* ───────────────────────────────────────────────────────── ink ── */

  /* The poster as it appears on screen: blurred and zoomed by the same
     amounts as the CSS. Browsers without canvas filters get the sharp
     poster, which is the stricter test anyway. */
  let shownCanvas = null;
  function shown(e) {
    const b = blurNow();
    if (!b.px && b.zoom === 1) return e.ctx;
    shownCanvas = shownCanvas || document.createElement('canvas');
    if (shownCanvas.width !== e.w || shownCanvas.height !== e.h) { shownCanvas.width = e.w; shownCanvas.height = e.h; }
    const c = shownCanvas.getContext('2d', { willReadFrequently: true });
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.filter = 'none';
    c.clearRect(0, 0, e.w, e.h);
    c.setTransform(b.zoom, 0, 0, b.zoom, e.w * (1 - b.zoom) / 2, e.h * (1 - b.zoom) / 2);
    if ('filter' in c && b.px) c.filter = 'blur(' + (b.px * e.dpr).toFixed(1) + 'px)';
    c.drawImage(e.poster, 0, 0);
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.filter = 'none';
    return c;
  }

  /* Pixels behind a DOM box, as [r,g,b] samples (about 500 per box). */
  function sampleBox(e, src, el, pad) {
    if (!el) return null;
    const cr = e.card.getBoundingClientRect(), r = el.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    const s = e.w / cr.width;
    const x = Math.max(0, Math.floor((r.left - cr.left - pad) * s));
    const y = Math.max(0, Math.floor((r.top - cr.top - pad) * s));
    const w = Math.min(e.w - x, Math.ceil((r.width + pad * 2) * s));
    const h = Math.min(e.h - y, Math.ceil((r.height + pad * 2) * s));
    if (w < 1 || h < 1) return null;
    const data = src.getImageData(x, y, w, h).data;
    const step = Math.max(1, Math.floor(Math.sqrt(w * h / 500)));
    const out = [];
    for (let yy = 0; yy < h; yy += step) for (let xx = 0; xx < w; xx += step) {
      const i = (yy * w + xx) * 4;
      out.push([data[i], data[i + 1], data[i + 2]]);
    }
    return { top: (r.top - cr.top) / cr.height, bottom: (r.bottom - cr.top) / cr.height, px: out };
  }

  /* The 5th-percentile contrast of `ink` over a sample set, under a veil. */
  function worstContrast(px, ink, veil, alpha) {
    const li = lum(ink);
    const cs = px.map(c => ratio(li, lum(alpha ? mixRgb(c, veil, alpha) : c))).sort((a, b) => a - b);
    return cs[Math.floor(cs.length * .05)];
  }

  /* For a zone (a list of [samples, required ratio]), choose the ink and the
     lightest veil that meet every requirement. */
  function solveZone(e, boxes) {
    boxes = boxes.filter(b => b[0] && b[0].px.length);
    if (!boxes.length) return { ink: e.inkDark, veil: e.inkLight, alpha: 0 };
    const score = (ink, veil, a) => Math.min(...boxes.map(([b, need]) => worstContrast(b.px, ink, veil, a) / need));
    /* the lightest veil that lets `ink` pass, with 6% headroom for the
       frames that play on hover */
    const need = (ink, veil) => { let a = 0; while (score(ink, veil, a) < 1.06 && a < .86) a += .04; return a; };
    const darkVeil = mixRgb(e.inkDark, [0, 0, 0], .2), lightVeil = mixRgb(e.inkLight, [255, 255, 255], .3);
    const aDark = need(e.inkDark, lightVeil), aLight = need(e.inkLight, darkVeil);
    const useLight = aLight < aDark || (aLight === aDark && score(e.inkLight, null, 0) > score(e.inkDark, null, 0));
    return useLight ? { ink: e.inkLight, veil: darkVeil, alpha: aLight }
                    : { ink: e.inkDark, veil: lightVeil, alpha: aDark };
  }

  function ink(e) {
    if (!e.baked) return;
    const q = s => e.card.querySelector(s);
    const src = shown(e);
    const title = sampleBox(e, src, q('.card-title'), 2);
    const desc = sampleBox(e, src, q('.card-desc'), 2);
    const sign = sampleBox(e, src, q('.card-sign'), 2);
    const badge = sampleBox(e, src, q('.card-badge'), 2);
    const arrow = sampleBox(e, src, q('.card-arrow'), -8);
    const top = solveZone(e, [[title, 3], [desc, 4.5], [sign, 3]]);
    const foot = solveZone(e, [[badge, 4.5], [arrow, 3]]);
    const st = e.card.style;
    st.setProperty('--art-fg', css(top.ink));
    st.setProperty('--art-fg-foot', css(foot.ink));
    /* the veil: one vertical gradient, solid behind each zone, clear between */
    const textEnd = Math.min(1, Math.max(title ? title.bottom : 0, desc ? desc.bottom : 0) + .04);
    const footStart = Math.max(0, Math.min(badge ? badge.top : 1, arrow ? arrow.top : 1) - .05);
    const vt = css(top.veil, top.alpha), vtc = css(top.veil, 0);
    const vf = css(foot.veil, foot.alpha), vfc = css(foot.veil, 0);
    const pc = v => (v * 100).toFixed(1) + '%';
    e.veil.style.background = (top.alpha || foot.alpha)
      ? 'linear-gradient(180deg,' + vt + ' 0%,' + vt + ' ' + pc(textEnd) + ',' + vtc + ' ' +
        pc(Math.min(textEnd + .12, (textEnd + footStart) / 2)) + ',' + vfc + ' ' +
        pc(Math.max(footStart - .12, (textEnd + footStart) / 2)) + ',' + vf + ' ' + pc(footStart) + ',' + vf + ' 100%)'
      : 'none';
    e.card.classList.toggle('ink-light', top.ink === e.inkLight);
  }

  /* ───────────────────────────────────────────────────────── motion ── */

  let raf = 0, last = 0;

  function ensureLive(e) {
    if (e.live) return;
    e.live = document.createElement('canvas');
    e.live.className = 'card-art card-art-live';
    e.live.width = e.w; e.live.height = e.h;
    e.liveCtx = e.live.getContext('2d');
    e.media.insertBefore(e.live, e.veil);
  }

  function play(e) {
    if (!gl || !e.baked || e.playing || reduceMotion.matches || !artOn()) return;
    ensureLive(e);
    if (e.live.width !== e.w || e.live.height !== e.h) { e.live.width = e.w; e.live.height = e.h; }
    e.playing = true;
    e.t = 0;
    e.hover = 0;
    /* frame 0 is the poster, so showing the live canvas is seamless */
    draw(e, 0, 0, e.liveCtx);
    e.card.classList.add('is-playing');
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
  }

  function stop(e) {
    if (!e.playing) return;
    e.playing = false;
    /* The live canvas holds the last frame; CSS fades it out over the poster. */
    e.card.classList.remove('is-playing');
  }

  function stopAll() { entries.forEach(stop); }

  function tick(now) {
    const dt = Math.min(.05, (now - last) / 1000);
    last = now;
    let any = false;
    for (const e of entries) {
      if (!e.playing) continue;
      any = true;
      e.t += dt;
      e.hover += (1 - e.hover) * (1 - Math.exp(-dt * 5));
      draw(e, e.t, e.hover, e.liveCtx);
    }
    raf = any && !document.hidden ? requestAnimationFrame(tick) : 0;
  }

  /* ── pointer: play on hover, a light and a slight tilt follow the cursor ── */
  function bindPointer(e) {
    const c = e.card;
    c.addEventListener('pointerenter', ev => { if (ev.pointerType === 'mouse') play(e); });
    c.addEventListener('pointerleave', ev => {
      if (ev.pointerType !== 'mouse') return;
      stop(e);
      c.style.removeProperty('--rx');
      c.style.removeProperty('--ry');
    });
    c.addEventListener('pointermove', ev => {
      if (ev.pointerType !== 'mouse') return;
      const r = c.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
      e.mouse = [x, 1 - y];
      if (!reduceMotion.matches) {
        c.style.setProperty('--rx', ((.5 - y) * 5).toFixed(2) + 'deg');
        c.style.setProperty('--ry', ((x - .5) * 6).toFixed(2) + 'deg');
      }
    }, { passive: true });
    /* keyboard users get the same motion while a card's toggle has focus */
    c.addEventListener('focusin', () => { if (c.matches(':focus-within')) play(e); });
    c.addEventListener('focusout', ev => { if (!c.contains(ev.relatedTarget)) stop(e); });
  }

  /* ── touch screens: the card crossing the middle of the screen plays ── */
  let centerIO = null;
  function bindCenter() {
    if (finePointer.matches || !('IntersectionObserver' in window)) return;
    centerIO = new IntersectionObserver(list => {
      list.forEach(it => {
        const e = entries.find(x => x.card === it.target);
        if (!e) return;
        if (it.isIntersecting) play(e); else stop(e);
      });
    }, { rootMargin: '-42% 0px -42% 0px' });
    entries.forEach(e => centerIO.observe(e.card));
  }

  /* ───────────────────────────────────────────────────────── boot ── */

  function boot() {
    const cards = Array.from(grid.querySelectorAll('.card[data-id]'));
    if (!cards.length || !setupGL()) return;
    cards.forEach(c => bindPointer(mount(c)));

    /* bake as cards come within a screen of the viewport */
    const near = new IntersectionObserver(list => {
      list.forEach(it => {
        const e = entries.find(x => x.card === it.target);
        if (!e) return;
        e.near = it.isIntersecting;
        if (e.near && !e.baked && artOn()) enqueue(e);
      });
    }, { rootMargin: '100% 0px 100% 0px' });
    entries.forEach(e => near.observe(e.card));

    /* re-bake when a card's size really changes (column count, rotation) */
    const ro = new ResizeObserver(list => {
      list.forEach(it => {
        const e = entries.find(x => x.card === it.target);
        if (!e || !e.baked) return;
        const w = e.card.clientWidth, h = e.card.clientHeight;
        /* art switched off: just re-bake when it comes back */
        if (!artOn()) { if (Math.abs(w - e.cssW) > 1 || Math.abs(h - e.cssH) > 1) e.baked = false; return; }
        if (Math.abs(w - e.cssW) > 1 || Math.abs(h - e.cssH) > 1) { stop(e); enqueue(e); }
      });
    });
    entries.forEach(e => ro.observe(e.card));

    bindCenter();

    /* text moves when titles are refitted or fonts arrive — re-check contrast */
    document.addEventListener('kb:layout', () => entries.forEach(ink));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => entries.forEach(ink));
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && entries.some(e => e.playing) && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    });
    reduceMotion.addEventListener && reduceMotion.addEventListener('change', () => { if (reduceMotion.matches) stopAll(); });
  }

  /* Switching the art on bakes whatever is near the viewport (the rest
     follows as it scrolls in); switching it off stops playback and hands
     the cards back to their flat styles. */
  function setMode(mode) {
    if (mode === 'basic') {
      stopAll();
      entries.forEach(e => e.card.classList.remove('has-art', 'is-playing'));
      return;
    }
    entries.forEach(e => {
      if (e.baked) { e.card.classList.add('has-art'); ink(e); }
      else if (e.near) enqueue(e);
    });
  }

  window.CardArt = { reink: () => entries.forEach(ink), setMode };
  boot();
}());
